import { View, Text, Pressable } from "react-native";
import React from "react";
import useAuthTheme from "../hooks/use-auth-theme.hook";

interface AuthFooterLinkProps {
  prefix: string;
  actionLabel: string;
  onActionPress: () => void;
}

export function AuthFooterLink({
  prefix,
  actionLabel,
  onActionPress,
}: AuthFooterLinkProps) {
  const { colors } = useAuthTheme();

  return (
    <View className="h-4.5 flex-row items-center justify-center">
      <Text
        className="text-body-sm leading-3.75 font-normal"
        style={{
          color: colors.textPrimary,
        }}
      >
        {prefix}{" "}
      </Text>
      <Pressable onPress={onActionPress}>
        <Text
          className="text-body-sm leading-3.75 font-bold"
          style={{
            color: colors.textPrimary,
          }}
        >
          {actionLabel}
        </Text>
      </Pressable>
    </View>
  );
}
