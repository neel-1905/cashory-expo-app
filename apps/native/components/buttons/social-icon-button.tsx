import { View, Text } from "react-native";
import { Button } from "./button";
import { Ionicons } from "@expo/vector-icons";

type SocialIconButtonProps = {
  iconName: string;
  iconColor: string;
  onPress: () => void;
};

export default function SocialIconButton({
  iconName,
  iconColor,
  onPress,
}: SocialIconButtonProps) {
  return (
    <Button
      onPress={onPress}
      variant={`secondary`}
      size={`md`}
      fullWidth={false}
      className="rounded-full flex-1"
    >
      <Ionicons name={iconName as any} size={24} color={iconColor} />
    </Button>
  );
}
