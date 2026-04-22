import { router } from "expo-router";

import SignUpScreen from "@/src/features/auth/screens/SignUpScreen";

export default function SignUpRoute() {
  return (
    <SignUpScreen
      onSignUp={(data) => {
        console.log("Sign up:", data);
      }}
      onGoSignIn={() => router.back()}
    />
  );
}
