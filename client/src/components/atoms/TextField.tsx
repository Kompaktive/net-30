import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Props = {
  className?: string;
} & ComponentProps<"input">;

const TextField = ({ className, ...prop }: Props) => {
  return (
    <input type="text" className={cn("bg-purple-300", className)} {...prop} />
  );
};

export default TextField;
