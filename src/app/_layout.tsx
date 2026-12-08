import { NativeTabs } from "expo-router/unstable-native-tabs";
import { useFonts } from "expo-font";
import { colors } from "../../theme";
import { QueryProvider } from "@/components/query-provider";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { SocketProvider } from "@/components/socket-provider";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Peyda-Thin": require("@/assets/fonts/Peyda/PeydaFaNum-Thin.ttf"),
    "Peyda-ExtraLight": require("@/assets/fonts/Peyda/PeydaFaNum-ExtraLight.ttf"),
    "Peyda-Light": require("@/assets/fonts/Peyda/PeydaFaNum-Light.ttf"),
    "Peyda-Regular": require("@/assets/fonts/Peyda/PeydaFaNum-Regular.ttf"),
    "Peyda-Medium": require("@/assets/fonts/Peyda/PeydaFaNum-Medium.ttf"),
    "Peyda-SemiBold": require("@/assets/fonts/Peyda/PeydaFaNum-SemiBold.ttf"),
    "Peyda-Bold": require("@/assets/fonts/Peyda/PeydaFaNum-Bold.ttf"),
    "Peyda-ExtraBold": require("@/assets/fonts/Peyda/PeydaFaNum-ExtraBold.ttf"),
    "Peyda-Black": require("@/assets/fonts/Peyda/PeydaFaNum-Black.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <SocketProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <QueryProvider>
            <NativeTabs
              backgroundColor={colors.background}
              indicatorColor={colors.activeTab}
              labelStyle={{
                fontFamily: "Peyda-SemiBold",
              }}
            >
              <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>خانه</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                  src={require("@/assets/images/tabIcons/home-2.png")}
                  renderingMode="template"
                />
              </NativeTabs.Trigger>

              <NativeTabs.Trigger name="users">
                <NativeTabs.Trigger.Label>کاربران</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                  src={require("@/assets/images/tabIcons/user.png")}
                  renderingMode="template"
                />
              </NativeTabs.Trigger>
            </NativeTabs>
          </QueryProvider>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </SocketProvider>
  );
}
