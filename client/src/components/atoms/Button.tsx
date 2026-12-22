import type { ComponentProps, PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

type ButtonVariant = "text" | "contained" | "outlined";

type Props = {
  className?: string;
  variant?: ButtonVariant;
} & ComponentProps<"button">;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  text: "bg-transparent text-accent hover:text-muted",
  contained: "text-accent-fg bg-accent hover:bg-muted",
  outlined:
    "bg-surface text-accent border font-medium border-muted hover:border-muted hover:text-muted",
};

const Button = ({
  className,
  variant = "contained",
  children,
  ...props
}: PropsWithChildren<Props>) => {
  return (
    <button
      type="button"
      className={cn(
        "flex w-full cursor-pointer items-center justify-center gap-x-3 rounded-lg px-6 py-4 font-bold tracking-wide transition duration-200",
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
