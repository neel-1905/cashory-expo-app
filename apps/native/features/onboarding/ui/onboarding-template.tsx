import { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, PanResponder } from "react-native";
import OnboardingSplashContainer from "./onboarding-splash-container";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import onboardingSlides from "@/constants/onboarding";
import OnboardingSlideContainer from "./onboarding-slide-container";
import OnboardingFinalContainer from "./onboarding-final-container";

export default function OnboardingTemplate() {
  const insets = useSafeAreaInsets();

  const [isSplashScreenVisible, setIsSplashScreenVisible] = useState(false);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    setIsSplashScreenVisible(true);
    setTimeout(() => {
      setIsSplashScreenVisible(false);
    }, 1500);
  }, []);

  if (isSplashScreenVisible)
    return (
      <OnboardingSplashContainer message="Cashory makes managing finances simple, secure and effortless" />
    );

  const activeSlide = useMemo(() => {
    return onboardingSlides[activeSlideIndex];
  }, [activeSlideIndex]);

  const shiftSlide = useCallback(
    (step: -1 | 1) => {
      setActiveSlideIndex((prev) => {
        const nextIndex = prev + step;
        return Math.min(Math.max(0, nextIndex), onboardingSlides.length - 1);
      });
    },
    [activeSlideIndex, onboardingSlides.length],
  );

  const handleNext = useCallback(() => {
    shiftSlide(1);
  }, [shiftSlide]);

  const panResponder = useMemo(() => {
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > Math.abs(gestureState.dy) &&
        Math.abs(gestureState.dx) > 12,

      onPanResponderRelease(_, gestureState) {
        if (gestureState.dx <= -60) {
          shiftSlide(1);
          return;
        }

        if (gestureState.dx <= 60) {
          shiftSlide(-1);
        }
      },
    });
  }, [shiftSlide]);

  return (
    <View
      className="flex-1 bg-brand-green-500"
      {...(activeSlide.kind === "slide" ? panResponder.panHandlers : {})}
    >
      {activeSlide.kind === "slide" ? (
        <OnboardingSlideContainer
          imageSource={activeSlide.imageSource}
          title={activeSlide.title}
          description={activeSlide.description}
          onNext={handleNext}
          bottomInset={insets.bottom}
        />
      ) : (
        <OnboardingFinalContainer
          imageSource={activeSlide.imageSource}
          bottomInset={insets.bottom}
        />
      )}
    </View>
  );
}
