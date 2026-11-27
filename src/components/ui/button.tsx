import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light";
type ButtonSize = "default" | "small" | "icon";

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-accent/80 bg-accent text-white shadow-accent hover:border-accent-hover hover:bg-accent-hover",
  secondary:
    "border-border-strong bg-surface-raised text-foreground hover:border-muted hover:bg-surface-hover",
  ghost:
    "border-transparent bg-transparent text-muted hover:bg-surface-hover hover:text-foreground",
  light: "border-white bg-white text-zinc-950 hover:border-violet-100 hover:bg-violet-100",
};

const sizes: Record<ButtonSize, string> = {
  default: "min-h-10 gap-2 rounded-lg px-4 py-2.5 text-[13px]",
  small: "min-h-9 gap-2 rounded-lg px-3 py-2 text-xs",
  icon: "size-10 shrink-0 rounded-lg p-2.5",
};

function buttonStyles({
  variant = "primary",
  size = "default",
  className,
}: ButtonStyleProps) {
  return cn(
    "inline-flex items-center justify-center border font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-(--duration-normal) active:translate-y-px disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return (
    <Link className={buttonStyles({ variant, size, className })} {...props} />
  );
}
