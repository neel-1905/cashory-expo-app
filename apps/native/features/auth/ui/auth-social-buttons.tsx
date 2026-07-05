import { View } from "react-native";
import useAuthTheme from "../hooks/use-auth-theme.hook";
import SocialIconButton from "@/components/buttons/social-icon-button";

export default function AuthSocialButtons({
  onGooglePress,
  onApplePress,
  onFacebookPress,
}: {
  onGooglePress: () => void;
  onApplePress: () => void;
  onFacebookPress: () => void;
}) {
  const { colors } = useAuthTheme();
  return (
    <View className="flex flex-row items-center gap-3.5">
      <SocialIconButton
        iconName="logo-google"
        iconColor={colors.textPrimary}
        onPress={onGooglePress}
      />
      <SocialIconButton
        iconName="logo-apple"
        iconColor={colors.textPrimary}
        onPress={onApplePress}
      />
      <SocialIconButton
        iconName="logo-facebook"
        iconColor={colors.textPrimary}
        onPress={onFacebookPress}
      />
    </View>
  );
}
