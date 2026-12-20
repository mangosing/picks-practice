import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md";
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "inline-flex items-center justify-center gap-2 border font-semibold",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:border-line-strong disabled:bg-raised disabled:text-muted",
        {
          "border-accent bg-accent font-bold text-on-accent":
            variant === "primary",
          "border-line-strong bg-transparent text-ink-soft hover:text-ink":
            variant === "outline",
          "border-transparent bg-transparent text-muted hover:text-ink":
            variant === "ghost",
        },
        {
          "h-11 rounded-xl px-4 text-sm": size === "sm",
          "h-13 rounded-[14px] px-5 text-base": size === "md",
        },
        className,
      )}
      {...props}
    />
  );
}
