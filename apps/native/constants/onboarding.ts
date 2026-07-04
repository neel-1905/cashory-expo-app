// constants/onboarding.ts
const onboardingSlides = [
  {
    id: "slide-1",
    kind: "slide",
    imageSource: require("../assets/images/onboarding/onboarding-left.png"),
    title: "Take Control of Your\nMoney",
    description:
      "Track income, expenses, and manage in one simple app. Stay on top of your finances effortlessly.",
  },
  {
    id: "slide-2",
    kind: "slide",
    imageSource: require("../assets/images/onboarding/onboarding-right.png"),
    title: "Your Smart Money\nCompanion",
    description:
      "Easily create new records, track your income, and manage expenses keeping your finances clear and organized",
  },
  {
    id: "slide-3",
    kind: "final",
    imageSource: require("../assets/images/onboarding/onboarding-3.png"),
  },
] as const;

export default onboardingSlides;
