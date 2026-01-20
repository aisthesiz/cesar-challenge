import { cn } from "../../lib/cn";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "./sheet";
import { Cross2Icon } from "@radix-ui/react-icons";

export function MobileNav() {
    return (
        <Sheet>
            <SheetTrigger className="inline-flex items-center">
                <HamburgerMenuIcon width={32} height={32} />
            </SheetTrigger>

            <SheetContent>
                <SheetClose
                    asChild
                    className="absolute top-12 left-0 -translate-x-full bg-white text-fg p-2 rounded-l-sm hover:text-primary transition duration-300"
                >
                    <button aria-label="Close">
                        <Cross2Icon width={32} height={32} />
                    </button>
                </SheetClose>

                <nav className="flex flex-col gap-4">
                    {[
                        { label: "Home", href: "#0" },
                        { label: "Register", href: "#0", active: true },
                        { label: "About", href: "#0" },
                    ].map((item) => (
                        <SheetClose asChild key={item.href}>
                            <a
                                href={item.href}
                                className={cn(
                                    "rounded-sm px-4 py-3 text-lg hover:bg-bg focus:outline-none focus:bg-bg",
                                    item.active &&
                                        "text-primary underline underline-offset-4",
                                )}
                                aria-current={item.active ? "page" : undefined}
                            >
                                {item.label}
                            </a>
                        </SheetClose>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    );
}
