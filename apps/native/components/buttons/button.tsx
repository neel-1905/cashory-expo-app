import { cva, type VariantProps } from "class-variance-authority";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { useThemeColor } from "heroui-native";

import { cn } from "heroui-native";

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-lg active:opacity-90",
  {
    variants: {
      variant: {
        primary: "bg-accent",
        secondary: "bg-surface-secondary",
        outline: "border border-border bg-transparent",
        ghost: "bg-transparent",
        danger: "bg-danger",
      },
      size: {
        sm: "min-h-10 px-4 py-2",
        md: "min-h-12 px-5 py-3",
        lg: "min-h-14 px-6 py-4",
      },
      fullWidth: { true: "w-full", false: "" },
      disabled: { true: "opacity-50", false: "" },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: true,
      disabled: false,
    },
  },
);

const buttonTextVariants = cva("text-center font-medium", {
  variants: {
    variant: {
      primary: "text-accent-foreground",
      secondary: "text-surface-secondary-foreground",
      outline: "text-foreground",
      ghost: "text-foreground",
      danger: "text-danger-foreground",
    },
    size: {
      sm: "text-sm",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

type ButtonProps = React.ComponentProps<typeof Pressable> &
  VariantProps<typeof buttonVariants> & {
    label?: string;
    loading?: boolean;
    leftSlot?: React.ReactNode;
    rightSlot?: React.ReactNode;
    textClassName?: string;
    children?: React.ReactNode;
  };

export function Button({
  label,
  loading = false,
  leftSlot,
  rightSlot,
  className,
  textClassName,
  variant,
  size,
  fullWidth,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  // Only needed because ActivityIndicator takes a raw color prop, not a className
  const accentForeground = useThemeColor("accent-foreground");
  const dangerForeground = useThemeColor("danger-foreground");
  const foreground = useThemeColor("foreground");

  const spinnerColor =
    variant === "primary"
      ? accentForeground
      : variant === "danger"
        ? dangerForeground
        : foreground;

  return (
    <Pressable
      disabled={isDisabled}
      className={cn(
        buttonVariants({ variant, size, fullWidth, disabled: isDisabled }),
        "gap-2",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <>
          {leftSlot}
          {label ? (
            <Text
              className={cn(
                buttonTextVariants({ variant, size }),
                textClassName,
              )}
            >
              {label}
            </Text>
          ) : null}
          {children}
          {rightSlot}
        </>
      )}
    </Pressable>
  );
}
