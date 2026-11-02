/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import path from "node:path";
import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

// Shared scene kit (~/AI/video-kit, plain source, no node_modules). Its bare
// imports (remotion, react, ...) must resolve from this project, hence `modules`.
const KIT = path.resolve(process.cwd(), "../../video-kit/src");

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig((current) => {
  const c = enableTailwind(current);
  return {
    ...c,
    resolve: {
      ...c.resolve,
      alias: { ...(c.resolve?.alias as Record<string, string>), "@kit": KIT },
      modules: [path.join(process.cwd(), "node_modules"), "node_modules"],
    },
  };
});
