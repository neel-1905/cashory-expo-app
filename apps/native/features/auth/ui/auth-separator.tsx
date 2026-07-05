import { View, Text } from "react-native";
import React from "react";
import useAuthTheme from "../hooks/use-auth-theme.hook";

export default function AuthSeparator({
  label = "Or Use With",
}: {
  label?: string;
}) {
  const { colors } = useAuthTheme();
  return (
    <View className="flex-row items-center gap-4.5">
      <View
        className="h-px flex-1"
        style={{ backgroundColor: colors.separator }}
      />
      <Text
        className="text-body-sm leading-3.75 font-normal"
        style={{
          color: colors.textSecondary,
        }}
      >
        {label}
      </Text>
      <View
        className="h-px flex-1"
        style={{ backgroundColor: colors.separator }}
      />
    </View>
  );
}
