
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const links = [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How it works" },
    { href: "#pricing", label: "Pricing" },
    { href: "#cta", label: "Contact" },
];

export default function Navbar() {
    return (
        <header className="sticky top-4 z-50 px-4">
            <nav className="container-x">
                <div className="mx-auto flex items-center justify-between rounded-full border border-border/80 bg-[#B8FF59] px-3 py-2 shadow-[0_8px_30px_rgba(20,20,50,.06)] backdrop-blur-xl">
                    <Link href="/" className="flex items-center gap-2 pl-2">
                        <div className="flex items-center gap-2">
                            <div className="grid h-9 w-9 place-items-center rounded-xl text-lg font-black text-white bg-blue-600" >◆</div>
                            <span className="text-xl font-bold tracking-tight">Quantum<span className="text-rating">.</span></span>
                        </div>
                    </Link>
                    <ul className="hidden items-center gap-1 md:flex">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    className="rounded-full px-4 py-2 text-sm text-black font-bold transition hover:bg-blue-600 hover:text-white"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-2">

                        <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-[#101010] py-2 pl-4 pr-2 text-sm font-medium text-white transition hover:scale-[1.02]">
                            Get started
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#B8FF59] text-[#101010] transition group-hover:rotate-45">
                                <ArrowUpRight className="h-4 w-4" />
                            </span>
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}
