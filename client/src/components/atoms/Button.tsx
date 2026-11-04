import type { ComponentProps, PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

type Props = {
  className?: string;
} & ComponentProps<"button">;

const Button = ({
  className,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  return (
    <button
      type="button"
      className={cn("cursor-pointer bg-purple-300", className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
