import "react-native-gesture-handler";

import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ReaderScreen } from "./src/screens/ReaderScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <ReaderScreen />
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
