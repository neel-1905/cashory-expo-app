import { useThemeColor } from "heroui-native";
import { View, Text, ActivityIndicator } from "react-native";
import { Logo } from "./logo";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OnboardingSplashContainer({
  message,
}: {
  message: string;
}) {
  const insets = useSafeAreaInsets();
  const bgColor = useThemeColor("background");
  const fgColor = useThemeColor("foreground");

  return (
    <View
      className="flex-1"
      style={{
        backgroundColor: bgColor,
        paddingHorizontal: 24,
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <View className="flex-1 gap-6 justify-center items-center pb-32">
        <Logo size={1.25} color={fgColor} />
        <ActivityIndicator size="large" color={fgColor} />
      </View>
      <Text
        className="font-medium text-base leading-7 text-center"
        style={{ color: fgColor }}
      >
        {message}
      </Text>
    </View>
  );
}
