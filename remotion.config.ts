// See all configuration options: https://remotion.dev/docs/config
// Each option also is available as a CLI flag: https://remotion.dev/docs/cli

// Note: When using the Node.JS APIs, the config file doesn't apply. Instead, pass options directly to the APIs

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Optional: use an existing Chrome instead of downloading one
// (e.g. REMOTION_BROWSER_EXECUTABLE=/usr/bin/google-chrome).
Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE ?? null);
