import { router } from "expo-router";

import SplashScreen from "@/src/features/auth/screens/SplashScreen";

export default function SplashRoute() {
  return <SplashScreen onFinish={() => router.replace("/(auth)/sign-in")} />;
}
