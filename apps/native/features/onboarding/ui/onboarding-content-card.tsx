import { PropsWithChildren } from "react";
import { Text, View } from "react-native";

interface OnboardingContentCardProps extends PropsWithChildren {
  title: string;
  description: string;
  headingTop: number;
  headingWidth: number;
  bottomInset: number;
}

const CARD_BOTTOM_PADDING = 20;

export default function OnboardingContentCard({
  title,
  description,
  headingTop,
  headingWidth,
  bottomInset,
  children,
}: OnboardingContentCardProps) {
  return (
    <View
      className="w-full h-full rounded-t-[30px] items-center bg-surface"
      style={{
        paddingTop: headingTop,
        paddingBottom: bottomInset + CARD_BOTTOM_PADDING,
      }}
    >
      <View className="items-center gap-2.5" style={{ width: headingWidth }}>
        <Text className="text-h2 leading-8.75 text-center font-bold text-foreground">
          {title}
        </Text>

        <Text className="text-body-sm leading-3.75 text-center text-muted font-normal">
          {description}
        </Text>
      </View>

      {children}
    </View>
  );
}
