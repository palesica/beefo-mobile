import { useEffect, useState } from "react";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AuthService, PostsService } from "store";
import { AppNavigator } from "navigation";
import { SettingsProvider, BottomSheetProvider, LayoutProvider, ExpoStripeProvider } from "context";
import { SafeAreaView } from "react-native";
import { cssInterop } from "nativewind";
import { AntDesign, Feather, FontAwesome5, Ionicons, MaterialIcons, Octicons } from "@expo/vector-icons";
import { observer } from "mobx-react-lite";
import * as ExpoSplashScreen from 'expo-splash-screen';
import { logger } from "utils";

ExpoSplashScreen.preventAutoHideAsync();

cssInterop(FontAwesome5, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

cssInterop(Octicons, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

cssInterop(Ionicons, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

cssInterop(Feather, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

cssInterop(AntDesign, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

cssInterop(MaterialIcons, {
  className: {
    target: "style",
    nativeStyleToProp: { height: true, width: true, size: true},
  },
});

const App = observer(() => {
  useEffect(() => {
    const loadData = async () => {
      try {
        await AuthService.getCurrentUser();
        await PostsService.getPosts(true);
      } catch (e: unknown) {
        logger.error('Error during app bootstrap', e);
      } finally {
        await ExpoSplashScreen.hideAsync();
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (AuthService.currentUser) {
      PostsService.getReplies();
    } else {
      PostsService.resetReplies();
    }
  }, [AuthService.currentUser]);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-950">
      <GestureHandlerRootView style={{ flex: 1 }}>
        <LayoutProvider>
          <ExpoStripeProvider>
            <SettingsProvider>
              <BottomSheetProvider>
                <AppNavigator />
              </BottomSheetProvider>
            </SettingsProvider>
          </ExpoStripeProvider>
        </LayoutProvider>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
});

export default App;