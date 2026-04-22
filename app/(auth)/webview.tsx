import { useLocalSearchParams } from "expo-router";

import InAppWebViewScreen from "@/src/features/webview/screens/InAppWebViewScreen";

export default function WebViewRoute() {
  const { title, url } = useLocalSearchParams<{ title?: string; url?: string }>();

  const safeTitle = typeof title === "string" && title.length > 0 ? title : "Web";
  const safeUrl = typeof url === "string" && url.length > 0 ? url : "https://example.com";

  return <InAppWebViewScreen title={safeTitle} uri={safeUrl} />;
}
