import * as React from "react";
import { cn } from "../../lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    invalid?: boolean;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, invalid, ...props }, ref) => {
        return (
            <input
                ref={ref}
                type={type}
                aria-invalid={invalid ? "true" : undefined}
                className={cn(
                    "h-14 w-full rounded-sm border bg-white px-4 text-lg text-fg",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40",
                    "group-hover:outline-none group-hover:ring-2 group-hover:ring-secondary/40",
                    invalid &&
                        "border-danger focus-visible:ring-danger/20 focus-visible:border-danger",
                    className,
                )}
                {...props}
            />
        );
    },
);

Input.displayName = "Input";
