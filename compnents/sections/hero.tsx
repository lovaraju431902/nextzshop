import { ArrowRight, Sparkles, Search, Zap, Star } from "lucide-react";

export default function Hero() {



    return (

        <>










            <section className="relative overflow-hidden bg-page pb-32">

                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.82 0.16 320 / 0.55), transparent 70%)" }}
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute top-20 right-0 h-[480px] w-[480px] rounded-full opacity-60 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.78 0.16 230 / 0.5), transparent 70%)" }}
                />

                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                    }}
                />


                <div className="mt-20 relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-pink-600 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                            <Sparkles className="h-3.5 w-3.5 text-white" />
                            New drops every Tuesday
                            <span className="ml-1 rounded-full  px-2 py-0.5 text-white">v2.6</span>
                        </div>

                        <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl">
                            Ship faster with{" "}
                            <span className="relative mt-4 mb-4 inline-block">
                                <span
                                    className="bg-blue-600 rounded-full px-3 pb-3  text-white"

                                >
                                    obsessively
                                </span>

                            </span>{" "}
                            crafted FullStack Apps.
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                            A curated marketplace of dashboards, themes, plugins and UI kits — built by designers who actually use them. No bloat, no filler, no AI slop.
                        </p>

                        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-border bg-card p-2 shadow-sm">
                            <Search className="ml-3 h-4 w-4 text-muted-foreground" />
                            <input placeholder="Search dashboards, themes, plugins…" className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                            <button className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 bg-blue-600">
                                Explore <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>

                        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-6">
                            {[["12K+", "Products"], ["48K", "Creators"], ["4.9★", "Avg rating"]].map(([n, l]) => (
                                <div key={l}>
                                    <dt className="text-2xl font-bold tracking-tight text-foreground">{n}</dt>
                                    <dd className="text-xs uppercase tracking-wider text-muted-foreground">{l}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="relative lg:col-span-5">
                        <div className="relative mx-auto aspect-square w-full max-w-md">
                            <div className="absolute left-0 top-6 w-56 rotate-[-6deg] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                                <img src={"https://pbs.twimg.com/media/HMRvY42bAAAdQXT.jpg"} alt="CRM Dashboard Preview" className="h-32 w-full object-cover" />
                            </div>
                            <div className="absolute right-0 top-0 w-52 rotate-[5deg] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                                <img src={"https://pbs.twimg.com/media/HMRvvaQboAAEhK9.jpg"} alt="Analytics Pro Preview" className="h-28 w-full object-cover" />
                            </div>
                            <div className="absolute bottom-4 left-8 w-48 rotate-[3deg] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                                <img src={"https://pbs.twimg.com/media/HMRveQFa4AAa_lC.jpg"} alt="UI Kit Bundle Preview" className="h-24 w-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-4 w-44 rotate-[-4deg] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                                <img src={"https://pbs.twimg.com/media/HMRv2OWbwAAr_HP.jpg"} alt="Fintech App Preview" className="h-24 w-full object-cover" />
                            </div>
                            <div className="absolute -right-3 top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full text-center text-[10px] font-bold uppercase leading-tight text-primary-foreground shadow-lg" style={{ backgroundImage: "var(--gradient-brand)" }}>
                                <span>New<br />Drop<br />’26</span>
                            </div>
                            <div className="absolute left-2 top-1/3 flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-md">
                                <Zap className="h-3.5 w-3.5 text-rating" />
                                1.2K sales today
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative mt-20 border-y border-border bg-[#B8FF59] py-4 overflow-hidden">
                    <div className="flex w-max animate-marquee text-sm font-medium uppercase tracking-widest text-black/70">
                        <div className="flex shrink-0 items-center gap-12 px-6">
                            {["WordPress", "PHP", "Site Templates", "Blogging", "Marketing", "Plugins", "UI Kits", "Dashboards"].map((t, i) => (
                                <span key={`t1-${i}`}>★ {t}</span>
                            ))}
                        </div>
                        <div className="flex shrink-0 items-center gap-12 px-6">
                            {["WordPress", "PHP", "Site Templates", "Blogging", "Marketing", "Plugins", "UI Kits", "Dashboards"].map((t, i) => (
                                <span key={`t2-${i}`}>★ {t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>





        </>
    )
}