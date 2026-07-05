import { cn } from "heroui-native";
import { useState } from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";

type AppTextInputProps = TextInputProps & {
  inputClassName?: string;
  containerClassName?: string;
  label?: string;
  error?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

export default function AppTextInput({
  inputClassName,
  containerClassName,
  label,
  error,
  leftSlot,
  rightSlot,
  ...props
}: AppTextInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="gap-1.5">
      {label ? (
        <Text className="text-sm text-default-foreground font-semibold px-1">
          {label}
        </Text>
      ) : null}

      <View
        className={cn(
          "h-17.5 rounded-xl flex-row items-center px-5 gap-2.5 bg-foreground/10 border border-transparent",
          error && "border-danger",
          containerClassName,
          isFocused && "border-accent",
        )}
      >
        {leftSlot}

        <TextInput
          className={cn("flex-1 text-foreground font-normal", inputClassName)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {rightSlot}
      </View>

      {error ? <Text className="text-sm text-danger px-1">{error}</Text> : null}
    </View>
  );
}
