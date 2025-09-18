import { FONTS } from "@/assets/fonts";
import Container from "@/components/builders/Container";
import Texte from "@/components/builders/Texte";
import { useFonts } from 'expo-font';
import { Stack } from "expo-router";


export default function RootLayout() {
  const [fontsLoaded] = useFonts(FONTS);

  if (!fontsLoaded) {
    return <Container theme alignHorizontal="center" alignVertical="center"><Texte>Chargement...</Texte></Container>;
  }


  return (
    <Container flexGrow={1} theme>
      <Stack screenOptions={{ headerShown: false, animation: "ios_from_right" }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/all-reports" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/auths/login" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/auths/register" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/auths/forgot" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/auths/otp" options={{ headerShown: false, }} />
        <Stack.Screen name="screens/auths/reset-password" options={{ headerShown: false, }} />
      </Stack>
    </Container>
  );
}
