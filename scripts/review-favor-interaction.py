"""Verify and extract review frames from the five-second feasibility MP4."""
import json
import subprocess
from pathlib import Path

review = Path('out/review')
video = review / 'favor-interaction-test.mp4'
metadata = json.loads(subprocess.check_output([
    'ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(video)
]))
assert len(metadata['streams']) == 1, 'Expected silent video only'
stream = metadata['streams'][0]
assert stream['codec_type'] == 'video' and stream['codec_name'] == 'h264'
assert (stream['width'], stream['height']) == (720, 1280)
assert stream['r_frame_rate'] == '24/1' and stream['avg_frame_rate'] == '24/1'
assert int(stream['nb_frames']) == 120
assert abs(float(metadata['format']['duration']) - 5) < 0.001
subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', str(video), '-f', 'null', '-'], check=True)

def contact(frames, filters, filename):
    selection = '+'.join(f'eq(n,{frame})' for frame in frames)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '1', '-i', str(video),
        '-vf', f"select='{selection}',{filters},tile=3x2", '-frames:v', '1', str(review / filename)], check=True)

frames = [14, 42, 60, 69, 87, 119]
transfer_frames = [60, 66, 68, 69, 75, 90]
contact(frames, 'scale=360:640', 'favor-interaction-contact-sheet.png')
contact(transfer_frames, 'crop=420:380:160:360', 'favor-transfer-detail.png')

# Full-frame border check; the right-edge entrance is intentional until fully staged.
pixels = subprocess.check_output(['ffmpeg', '-v', 'error', '-threads', '1', '-i', str(video),
    '-vf', 'scale=180:320', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'])
width, height, size = 180, 320, 180*320
assert len(pixels) == 120*size
unexpected = []
for frame in range(120):
    border = list(range(width)) + list(range(size-width,size)) + [row*width for row in range(height)]
    if frame >= 35:
        border += [row*width+width-1 for row in range(height)]
    if any(pixels[frame*size+index] < 80 for index in border):
        unexpected.append(frame)
assert not unexpected, f'Unexpected border contact: {unexpected}'
report = {'metadata': metadata, 'full_decode_passed': True, 'border_frames_checked': 120,
    'unexpected_border_contact_frames': unexpected, 'intentional_entry_right_edge_allowed_through_frame': 34,
    'contact_sheet_frames': frames, 'transfer_detail_frames': transfer_frames,
    'full_realtime_playback_visually_inspected': False}
(review / 'favor-media-verification.json').write_text(json.dumps(report, indent=2))
print(json.dumps({'dimensions':[stream['width'],stream['height']], 'fps':stream['avg_frame_rate'],
    'frames':stream['nb_frames'], 'duration':metadata['format']['duration'], 'bytes':video.stat().st_size,
    'full_decode_passed':True, 'unexpected_border_contact_frames':unexpected}, indent=2))
