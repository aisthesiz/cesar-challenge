import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "../../lib/cn";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export const SheetContent = React.forwardRef<
    React.ElementRef<typeof Dialog.Content>,
    React.ComponentPropsWithoutRef<typeof Dialog.Content>
>(({ className, children, ...props }, ref) => {
    return (
        <Dialog.Portal>
            <Dialog.Overlay
                className={cn(
                    "fixed inset-0 z-50 bg-fg/50",
                    "data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out",
                    "sm:hidden",
                )}
            />
            <Dialog.Content
                ref={ref}
                className={cn(
                    "fixed z-50 bg-white text-fg",
                    "p-4 inset-y-0 right-0 h-dvh w-[85vw] max-w-sm rounded-l-2xl",
                    "data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out",
                    "sm:hidden",
                    className,
                )}
                {...props}
            >
                <Dialog.Title className="sr-only">Main navigation</Dialog.Title>
                <Dialog.Description className="sr-only">
                    Primary navigation menu for mobile
                </Dialog.Description>

                {children}
            </Dialog.Content>
        </Dialog.Portal>
    );
});

SheetContent.displayName = "SheetContent";
