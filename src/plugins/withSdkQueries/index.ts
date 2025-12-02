import {
  type ConfigPlugin,
  withAndroidManifest,
  withInfoPlist,
} from "@expo/config-plugins";
import { appScheme } from "./appScheme";

const packages = [
  ...new Set(Object.values(appScheme).map((scheme) => scheme.android)),
];

const withSdkQueries: ConfigPlugin = (config) => {
  // Apply Android modifications first
  config = withAndroidManifest(config, (androidManifest) => {
    androidManifest.modResults.manifest = {
      ...androidManifest.modResults.manifest,
      queries: [
        ...androidManifest.modResults.manifest.queries,

        {
          package: packages.flatMap((name) =>
            name === undefined ? [] : { $: { "android:name": name } }
          ),

          intent: [
            {
              action: [
                {
                  $: {
                    "android:name": "android.intent.action.VIEW",
                  },
                },
              ],

              category: [
                {
                  $: {
                    "android:name": "android.intent.category.BROWSABLE",
                  },
                },
              ],

              data: [
                {
                  $: {
                    "android:scheme": "https",
                  },
                },
              ],
            },
          ],
        },
      ],
    };

    return androidManifest;
  });

  // Then apply iOS modifications and return
  return withInfoPlist(config, (infoPlist) => {
    infoPlist.modResults.LSApplicationQueriesSchemes = [
      ...(infoPlist.modResults.LSApplicationQueriesSchemes ?? []),
      ...Object.keys(appScheme),
    ];

    return infoPlist;
  });
};

export default withSdkQueries;
