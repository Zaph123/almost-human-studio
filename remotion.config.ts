/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import {existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

// Reuse Windows Chrome on this storage-constrained workstation.
// Elsewhere, use an explicit override or Remotion's normal browser download.
const localChrome = join(homedir(), 'AppData', 'Local', 'Google', 'Chrome', 'Application', 'chrome.exe');
const browserOverride = process.env.REMOTION_BROWSER_EXECUTABLE;
if (browserOverride) {
  Config.setBrowserExecutable(browserOverride);
} else if (process.platform === 'win32' && existsSync(localChrome)) {
  Config.setBrowserExecutable(localChrome);
}

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(1);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
