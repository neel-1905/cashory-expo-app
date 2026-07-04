import { useEffect } from "react";
import { useThemeColor } from "heroui-native";
import * as SystemUI from "expo-system-ui";

export function useThemeInit() {
  const bgColor = useThemeColor("background");

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(bgColor);
  }, [bgColor]);
}
