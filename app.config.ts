import "tsx/cjs";
import type { ExpoConfig } from "expo/config";

module.exports = ({ config }: { config: ExpoConfig }) => {
  return {
    ...config,
    plugins: [["./src/plugins/withSdkQueries"]],
  };
};
