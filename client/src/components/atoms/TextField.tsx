import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Props = {
  className?: string;
} & ComponentProps<"input">;

const TextField = ({ className, ...prop }: Props) => {
  return (
    <input
      type="text"
      className={cn(
        "bg-surface-elevated placeholder:text-secondary/50 border-muted w-full rounded-lg border px-4 py-2 focus:outline-0",
        className,
      )}
      {...prop}
    />
  );
};

export default TextField;
