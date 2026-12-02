import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  // Redirect to the Home tab inside (root)/(tabs)
  if (isSignedIn) return <Redirect href="/homescreen" />;

  return <Redirect href="/sign-up" />;
}