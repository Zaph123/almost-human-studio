"""Inspect the rendered motion asset using existing FFmpeg/FFprobe only."""
import json
import subprocess
from pathlib import Path

review = Path('out/review')
video = review / 'character-motion-review.mp4'
metadata = json.loads(subprocess.check_output([
    'ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(video)
]))
streams = metadata['streams']
assert len(streams) == 1 and streams[0]['codec_type'] == 'video', 'Unexpected audio or extra streams'
stream = streams[0]
assert stream['codec_name'] == 'h264'
assert (stream['width'], stream['height']) == (720, 1280)
assert stream['r_frame_rate'] == '24/1' and stream['avg_frame_rate'] == '24/1'
assert int(stream['nb_frames']) == 432
assert abs(float(metadata['format']['duration']) - 18) < 0.001
subprocess.run(['ffmpeg', '-v', 'error', '-i', str(video), '-f', 'null', '-'], check=True)

def sheet(frames, width, height, columns, rows, name):
    selection = '+'.join(f'eq(n,{frame})' for frame in frames)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(video), '-vf',
                    f"select='{selection}',scale={width}:{height},tile={columns}x{rows}",
                    '-frames:v', '1', str(review / name)], check=True)

peaks = [36, 86, 162, 245, 318, 399]
sheet(peaks, 360, 640, 3, 2, 'motion-contact-sheet.png')
transitions = [0,36,71,72,86,119,120,162,215,216,245,287,288,318,359,360,371,431]
sheet(transitions, 180, 320, 6, 3, 'motion-transitions.png')

# Check the complete decoded character area for contact with its safety border.
# Review labels sit outside this area. Small downsampling keeps memory use low.
pixels = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(video), '-vf',
    'crop=560:1090:80:130,scale=140:272', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'])
width, height = 140, 272
size = width * height
assert len(pixels) == size * 432
border = list(range(width)) + list(range(size-width, size))
border += [row*width for row in range(height)] + [row*width+width-1 for row in range(height)]
border_hits = [frame for frame in range(432) if any(pixels[frame*size+i] < 80 for i in border)]
assert not border_hits, f'Character contacted the sampled safety border: {border_hits}'
report = {
    'metadata': metadata, 'full_decode_passed': True, 'decoded_frames_checked': 432,
    'safety_border_contact_frames': border_hits, 'contact_sheet_frames': peaks,
    'transition_sheet_frames': transitions,
    'full_realtime_playback_visually_inspected': False,
}
(review / 'motion-media-verification.json').write_text(json.dumps(report, indent=2))
print(json.dumps({'duration': metadata['format']['duration'], 'frames': stream['nb_frames'],
    'size_bytes': video.stat().st_size, 'fps': stream['avg_frame_rate'],
    'dimensions': [stream['width'], stream['height']], 'codec': stream['codec_name'],
    'full_decode_passed': True, 'border_contact_frames': border_hits,
    'contact_sheet_frames': peaks}, indent=2))
