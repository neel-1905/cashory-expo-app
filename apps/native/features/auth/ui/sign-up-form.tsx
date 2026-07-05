import { View, Text, Pressable } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpFormSchema, SignUpFormValues } from "../domain/auth.validations";
import AppTextInput from "@/components/inputs/app-text-input";
import { Button } from "@/components/buttons/button";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import useAuthTheme from "../hooks/use-auth-theme.hook";
import AuthSeparator from "./auth-separator";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AuthSocialButtons from "./auth-social-buttons";
import { AuthFooterLink } from "./auth-footer-link";

export default function SignUpForm() {
  const [isVisible, setIsVisible] = useState(false);

  const { colors } = useAuthTheme();

  const insets = useSafeAreaInsets();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: SignUpFormValues) => {
    console.log(data);
  };

  return (
    <View
      className="gap-4 h-full"
      style={{ paddingBottom: insets.bottom + 10 }}
    >
      <Controller
        control={form.control}
        name="name"
        render={({ field: { value, onChange } }) => (
          <AppTextInput
            label="Full Name"
            value={value}
            onChangeText={onChange}
            error={form.formState.errors.name?.message}
          />
        )}
      />

      <Controller
        control={form.control}
        name="email"
        render={({ field: { value, onChange } }) => (
          <AppTextInput
            label="Email"
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
            autoCapitalize="none"
            error={form.formState.errors.email?.message}
          />
        )}
      />

      <Controller
        control={form.control}
        name="password"
        render={({ field: { value, onChange } }) => (
          <AppTextInput
            label="Password"
            value={value}
            onChangeText={onChange}
            secureTextEntry={!isVisible}
            error={form.formState.errors.password?.message}
            rightSlot={
              <Pressable onPress={() => setIsVisible((v) => !v)}>
                <Text>
                  {isVisible ? (
                    <Ionicons
                      name="eye-off"
                      size={24}
                      color={colors.inputText}
                    />
                  ) : (
                    <Ionicons name="eye" size={24} color={colors.inputText} />
                  )}
                </Text>
              </Pressable>
            }
          />
        )}
      />

      <Controller
        control={form.control}
        name="confirmPassword"
        render={({ field: { value, onChange } }) => (
          <AppTextInput
            label="Confirm Password"
            value={value}
            onChangeText={onChange}
            secureTextEntry={!isVisible}
            error={form.formState.errors.confirmPassword?.message}
            rightSlot={
              <Pressable onPress={() => setIsVisible((v) => !v)}>
                <Text>
                  {isVisible ? (
                    <Ionicons
                      name="eye-off"
                      size={24}
                      color={colors.inputText}
                    />
                  ) : (
                    <Ionicons name="eye" size={24} color={colors.inputText} />
                  )}
                </Text>
              </Pressable>
            }
          />
        )}
      />

      <View className="mt-auto gap-5.5">
        <Button
          label="Sign Up"
          variant="primary"
          size="lg"
          onPress={form.handleSubmit(onSubmit)}
          className="mt-2"
        />

        <AuthSeparator />

        <AuthSocialButtons
          onGooglePress={() => {}}
          onApplePress={() => {}}
          onFacebookPress={() => {}}
        />

        <AuthFooterLink
          prefix="Already have an account?"
          actionLabel="Sign In"
          onActionPress={() => {}}
        />
      </View>
    </View>
  );
}
