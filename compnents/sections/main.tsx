"use client"
import { useState } from "react";
import { Heart, Star } from "lucide-react";

import Hero from "./hero";
import SiteFooter from "./footer";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import Navbar from "./Navbar";

const CATEGORIES = [
    "All Item",
    "WordPress",
    "Php",
    "Site Template",
    "Blogging",
    "Marketing",
    "Plugins",
    "UI Template",
];

export default function Main() {
    const [active, setActive] = useState("All Item");
    const [favorites, setFavorites] = useState<Set<number>>(new Set());

    const filtered = active === "All Item" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

    const toggleFav = (id: number) => {
        setFavorites((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <main className="min-h-screen ">
            <Navbar />
            <Hero />
            <section className="mx-auto max-w-7xl px-6 py-20">
                <h1 className="text-center text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                    New Arrival Products
                </h1>

                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={
                                active === cat
                                    ? "rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition"
                                    : "rounded-md border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                            }
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filtered.map((p) => (
                        <article
                            key={p.id}
                            className="overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-lg"
                        >
                            <div className="relative">
                                <Link
                                    href={`/products/${encodeURIComponent(p.title)}`}
                                >


                                    <div className="aspect-[16/10] overflow-hidden rounded-t-xl bg-muted">
                                        <img
                                            src={p.image}
                                            alt={p.title}
                                            loading="lazy"
                                            width={800}
                                            height={512}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                </Link>

                                <button
                                    onClick={() => toggleFav(p.id)}
                                    aria-label="Toggle favorite"
                                    className="absolute right-6 top-6 z-10 grid h-10 w-10 place-items-center rounded-full bg-card shadow-md transition hover:scale-105"
                                >
                                    <Heart
                                        className={
                                            favorites.has(p.id)
                                                ? "h-5 w-5 fill-rose-500 text-rose-500"
                                                : "h-5 w-5 text-foreground"
                                        }
                                    />
                                </button>
                            </div>

                            <div className="px-5 pb-5">
                                <h3 className="text-lg font-bold leading-snug text-foreground">{p.title}</h3>
                                <div className="mt-3 flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">{p.author}</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-xl font-bold text-foreground">₹{p.price}</span>
                                        <span className="text-sm text-muted-foreground line-through">₹{p.oldPrice}</span>
                                    </div>
                                </div>

                                <div className="my-4 h-px bg-border" />

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-foreground">{p.sales} Sales</span>
                                    <Link
                                        href={`/products/${encodeURIComponent(p.title)}`}
                                        className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
                                    >
                                        Live Demo
                                    </Link>
                                </div>
                                <div className="mt-3 flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-rating text-rating" />
                                    ))}
                                    <span className="ml-1 text-sm text-muted-foreground">({p.reviews})</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}
