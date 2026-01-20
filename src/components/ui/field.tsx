import * as React from "react";
import { Label } from "./label";
import { cn } from "../../lib/cn";

type ControlProps = {
    id?: string;
    "aria-describedby"?: string;
    invalid?: boolean;
};

type FieldProps = {
    label: string;
    optional?: boolean;
    error?: string;
    hint?: string;
    htmlFor: string;
    invalid?: boolean;
    disabled?: boolean;
    className?: string;
    children: React.ReactElement<ControlProps>;
};

export function Field({
    label,
    optional,
    error,
    hint,
    htmlFor,
    invalid,
    disabled,
    className,
    children,
}: FieldProps) {
    const messageId = error
        ? `${htmlFor}-error`
        : hint
          ? `${htmlFor}-hint`
          : undefined;

    return (
        <fieldset
            disabled={disabled}
            className={cn(
                "field group flex flex-col gap-2 disabled:opacity-30 disabled:pointer-events-none",
                className,
            )}
        >
            <div className="flex items-baseline justify-between gap-4">
                <Label htmlFor={htmlFor}>
                    {label}{" "}
                    {optional ? (
                        <span className="text-xs font-normal text-fg-muted">
                            (optional)
                        </span>
                    ) : null}
                </Label>

                {error ? (
                    <span
                        id={`${htmlFor}-error`}
                        className="text-xs text-danger"
                        role="alert"
                    >
                        {error}
                    </span>
                ) : null}
            </div>

            {React.cloneElement(children, {
                id: htmlFor,
                "aria-describedby": messageId,
                ...(invalid ? { invalid: true } : {}),
            })}

            {!error && hint ? (
                <p id={`${htmlFor}-hint`} className="text-xs text-fg-muted">
                    {hint}
                </p>
            ) : null}
        </fieldset>
    );
}
