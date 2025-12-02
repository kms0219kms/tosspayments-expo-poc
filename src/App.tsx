import { Alert, StyleSheet } from "react-native";
import WebView from "react-native-webview";

import Constants from "expo-constants";
import { StatusBar } from "expo-status-bar";

import { ConvertUrl } from "@tosspayments/widget-sdk-react-native/src/utils/convertUrl";

export default function App() {
  const urlConverter = (url: string) => {
    const convertUrl = new ConvertUrl(url); // Intent URL을 앱스킴 URL로 변환
    if (convertUrl.isAppLink()) {
      // 앱스킴 URL인지 확인
      convertUrl
        .launchApp()
        .then((isLaunch) => {
          // 앱 설치 상태에 따라 카드사 앱 실행 또는 앱마켓으로 이동
          if (isLaunch === false) {
            // 앱 실행 실패 시 처리 로직
            Alert.alert("앱 실행에 실패했습니다");
          }
        })
        .catch((err: any) => {
          console.error(err);
          Alert.alert("앱 실행에 실패했습니다");
        });

      return false;
    }

    return true;
  };

  return (
    <>
      <WebView
        style={styles.container}
        onShouldStartLoadWithRequest={(e) => urlConverter(e.url)}
        originWhitelist={["*"]}
        source={{
          uri: "https://tosstest.dothome.co.kr/",
        }}
      />
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
});
