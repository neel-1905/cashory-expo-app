import { ThemeToggle } from "@/components/theme-toggle";
import useAuthTheme from "@/features/auth/hooks/use-auth-theme.hook";
import SignUpForm from "@/features/auth/ui/sign-up-form";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import {
  Platform,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardAwareScrollView,
} from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SignUp() {
  const insets = useSafeAreaInsets();

  const { width } = useWindowDimensions();

  const { colors } = useAuthTheme();

  const contentWidth = useMemo(() => Math.min(346, width - 48), [width]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      className="bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <KeyboardAwareScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          paddingTop: insets.top + 25,
          paddingHorizontal: 24,
        }}
        bottomOffset={15}
      >
        <View style={{ width: contentWidth, flex: 1 }}>
          <Pressable
            accessibilityLabel="Go Back"
            accessibilityRole="button"
            onPress={() => router.back()}
            className="w-14 h-14 rounded-full items-center justify-center bg-surface-secondary"
          >
            <Ionicons name="arrow-back" size={24} color={colors.icon} />
          </Pressable>

          <View className="mt-5.5 gap-2.5">
            <Text className="text-h2 leading-8.75 font-bold text-foreground">
              Welcome Aboard 🚀
            </Text>

            <Text className="text-sm leading-3.75 font-normal text-muted ">
              Create your Cashory account to start tracking your income,
              expenses and everything in between.
            </Text>
          </View>

          <View
            className="mt-8.5 gap-3.5 flex-1"
            style={{ width: contentWidth }}
          >
            <SignUpForm />
          </View>

          {/* <ThemeToggle /> */}
        </View>
      </KeyboardAwareScrollView>
    </KeyboardAvoidingView>
  );
}
