import { router } from "expo-router";

import { webLinks } from "@/src/constants/web";
import SignInScreen from "@/src/features/auth/screens/SignInScreen";

export default function SignInRoute() {
  return (
    <SignInScreen
      onSignIn={(email, password) => {
        console.log("Sign in:", email, password);
      }}
      onGoSignUp={() => router.push("/(auth)/sign-up")}
      onForgotPassword={() =>
        router.push({
          pathname: "/(auth)/webview",
          params: {
            title: "Forgot Password",
            url: webLinks.forgotPassword,
          },
        })
      }
    />
  );
}
