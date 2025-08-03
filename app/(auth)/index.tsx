import { Redirect } from 'expo-router';

export default function AuthIndex() {
  // Redirect to onboarding by default
  return <Redirect href="/(auth)/onboarding" />;
}