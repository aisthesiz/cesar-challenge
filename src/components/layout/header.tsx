import { Container } from "./container";
import { cn } from "../../lib/cn";
import { BellIcon, ChevronDownIcon, PersonIcon } from "@radix-ui/react-icons";
import { MobileNav } from "../ui/mobile-nav";

type NavItem = { label: string; href: string; active?: boolean };

const nav: NavItem[] = [
    { label: "Home", href: "#0" },
    { label: "Register", href: "#0", active: true },
    { label: "About", href: "#0" },
];

export function Header() {
    return (
        <header className="mb-12">
            <Container>
                <div className="rounded-sm bg-white">
                    <div className="flex items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-8">
                            <h1 className="text-3xl font-black tracking-tighter [font-stretch:135%]">
                                <a
                                    href="/"
                                    title="Go back to homepage"
                                    className="transition duration-300 hover:text-primary focus:text-primary"
                                >
                                    ACME
                                </a>
                            </h1>

                            <nav
                                aria-label="Primary"
                                className="hidden sm:block"
                            >
                                <ul className="flex items-center gap-4 text-base">
                                    {nav.map((item) => (
                                        <li
                                            key={item.label}
                                            className="pr-4 border-r last:border-0 last:pr-0"
                                        >
                                            <a
                                                href={item.href}
                                                className={cn(
                                                    "text-fg hover:text-primary focus:text-primary transition duration-300",
                                                    item.active &&
                                                        "text-primary underline underline-offset-4 pointer-events-none",
                                                )}
                                                aria-current={
                                                    item.active
                                                        ? "page"
                                                        : undefined
                                                }
                                                tab-index={
                                                    item.active ? "-1" : "0"
                                                }
                                                title={item.label}
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>

                        <div className="flex items-center gap-4 text-fg ml-auto">
                            <div
                                className="group relative cursor-pointer"
                                title="Notifications"
                            >
                                <BellIcon width={32} height={32} />
                                <span className="group-hover:scale-110 absolute top-0 right-0 translate-x-1/4 w-4 h-4 bg-primary text-white font-semibold text-[10px] flex items-center justify-center rounded-full transition duration-300">
                                    2
                                </span>
                            </div>
                            <div
                                className="group flex items-center gap-2 cursor-pointer"
                                title="Your profile"
                            >
                                <PersonIcon width={32} height={32} />
                                <span className="hidden sm:block group-hover:text-primary transition duration-300">
                                    Juliana
                                </span>
                                <ChevronDownIcon className="hidden sm:block" />
                            </div>
                        </div>

                        <div className="block sm:hidden ml-4 cursor-pointer inline-flex items-center">
                            <MobileNav />
                        </div>
                    </div>
                </div>
            </Container>
        </header>
    );
}
