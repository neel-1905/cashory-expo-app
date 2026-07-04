import { useAuthSession } from "@/features/auth/hooks/use-auth-session.hook";
import OnboardingSplashContainer from "@/features/onboarding/ui/onboarding-splash-container";
import OnboardingTemplate from "@/features/onboarding/ui/onboarding-template";
import { router } from "expo-router";
import { View, Text } from "react-native";

const Index = () => {
  const { data: session, isPending } = useAuthSession();

  const user = session?.data?.user;

  if (!isPending && user) {
    if (user?.onboardingCompleted) {
      router.replace("/(drawer)/(tabs)");
    } else {
      router.replace("/onboarding");
    }
  }

  if (isPending)
    return (
      <OnboardingSplashContainer message="Cashory makes managing finances simple, secure and effortless" />
    );

  return <OnboardingTemplate />;
};

export default Index;
