// app/_layout.tsx
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect } from "react";
import "app/global.css"
export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync("hidden");
      const listener = NavigationBar.addVisibilityListener(({ visibility }) => {
        if (visibility === 'visible') {
          NavigationBar.setVisibilityAsync("hidden");
        }
      });
      return () => listener.remove();
    }
  }, []);
  
  return (
    <>
      <StatusBar style="dark" translucent={true} />
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Add your create order screen to the stack */}
        {/* <Stack.Screen 
          name="(tabs)/createorderscreen" 
          options={{ 
            headerShown: false,
            presentation: 'modal' // Optional: makes it slide up from bottom
          }} 
        /> */}
      </Stack>
    </>
  );
}