import * as React from "react";
import { cn } from "../../lib/cn";

type ButtonVariant = "primary" | "secondary";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};

const base =
    "inline-flex items-center justify-center rounded-sm text-lg w-full h-14 " +
    "transition-all duration-300 " +
    "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-primary-gradient text-white hover:brightness-125 focus:brightness-125 active:brightness-90 font-semibold",
    secondary:
        "bg-secondary/40 text-fg hover:bg-secondary/75 focus:bg-secondary/75 active:brightness-90 font-light",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", type = "button", ...props }, ref) => (
        <button
            ref={ref}
            type={type}
            className={cn(base, variants[variant], className)}
            {...props}
        />
    ),
);

Button.displayName = "Button";
