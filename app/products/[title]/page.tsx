import { Star, Check, ShoppingCart, Play, Image as ImageIcon, Share2 } from "lucide-react";
import Link from "next/link";
import SiteFooter from "@/compnents/sections/footer";
import Navbar from "@/compnents/sections/Navbar";
import { PRODUCTS } from "@/lib/products";

export default async function ProductDetails({ params }: { params: Promise<{ title: string }> }) {
    const { title } = await params;
    const decodedTitle = decodeURIComponent(title);

    // Robust title matching that normalizes spaces, symbols, and casing
    const normalize = (str: string) => {
        return decodeURIComponent(str.replace(/\+/g, " "))
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "");
    };

    const targetNormalized = normalize(title);
    const product = PRODUCTS.find(
        (p) => normalize(p.title) === targetNormalized
    );

    if (!product) {
        return (
            <main className="min-h-screen bg-page flex flex-col justify-between">
                <div>
                    <Navbar />
                    <div className="mx-auto max-w-7xl px-6 py-20 text-center">
                        <h1 className="text-3xl font-bold text-foreground">Product Not Found</h1>
                        <p className="mt-4 text-muted-foreground">The product you are looking for does not exist or has been removed.</p>
                        <Link href="/" className="mt-6 inline-flex rounded-full bg-[image:var(--gradient-brand)] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90">
                            Back to Home
                        </Link>
                    </div>
                </div>
                <SiteFooter />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-page">
            <Navbar />
            <div className="mx-auto max-w-7xl px-6 py-10">
                {/* Breadcrumb */}
                <nav className="text-sm text-muted-foreground">
                    <Link href="/" className="hover:text-foreground">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/" className="hover:text-foreground">Products</Link>
                    <span className="mx-2">/</span>
                    <span className="text-foreground">{product.category}</span>
                </nav>

                {/* Title */}
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                    {product.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <span>By <Link href="/" className="font-medium text-brand">{product.author}</Link></span>
                    <span className="flex items-center gap-1.5"><ShoppingCart className="h-4 w-4" /> {product.sales} sales</span>
                    <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> Recently Updated</span>
                    <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> Well Documented</span>
                </div>

                {/* Tabs */}
                <div className="mt-8 flex items-center gap-8 border-b border-border">
                    <button className="relative border-b-2 border-foreground pb-3 text-sm font-semibold text-foreground">
                        Product Details
                    </button>
                    <span className="flex items-center gap-2 pb-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={`h-3.5 w-3.5 ${i < product.rating ? 'fill-rating text-rating' : 'text-muted-foreground'}`}
                                />
                            ))}
                        </span>
                        {product.rating.toFixed(1)} ({product.reviews})
                    </span>
                    <button className="pb-3 text-sm text-muted-foreground hover:text-foreground">Comments ({product.commentsCount})</button>
                    <button className="pb-3 text-muted-foreground hover:text-foreground" aria-label="Share">
                        <Share2 className="h-4 w-4" />
                    </button>
                </div>

                {/* Main grid */}
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Left */}
                    <div className="lg:col-span-2">
                        <div className="overflow-hidden rounded-xl border border-border bg-card">
                            <img src={product.image} alt={product.title} width={800} height={512} className="h-auto w-full object-cover" />
                            <div className="flex items-center justify-center gap-3 p-5">
                                <a href={product.livePreviewUrl} className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90">
                                    Live Preview <Play className="h-4 w-4" />
                                </a>
                            </div>
                        </div>

                        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                            {product.description}
                        </p>

                        <h2 className="mt-8 text-lg font-bold text-foreground">Template Features</h2>
                        <ul className="mt-4 space-y-3 text-sm text-foreground">
                            {product.features.map((f) => (
                                <li key={f} className="flex items-start gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right sidebar */}
                    <aside className="space-y-5">
                        <div className="rounded-2xl border border-border bg-card p-6">
                            <div className="flex items-center justify-between">
                                <button className="flex items-center gap-1 text-sm font-semibold text-foreground">
                                    Extended License <span className="text-xs">▾</span>
                                </button>
                                <span className="text-2xl font-bold text-foreground">₹{product.price.toFixed(2)}</span>
                            </div>

                            <ul className="mt-5 space-y-3 text-sm text-foreground">
                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Quality verified</li>
                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Use for a single project</li>
                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Non-paying users only</li>
                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Without GST</li>

                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Life time Support</li>
                                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> One Time Buy Full Acess</li>
                                <li className="flex items-center justify-between">


                                    <label className="flex items-center gap-2 text-foreground">
                                        <input type="checkbox" className="text-sucess w-5 h-5" checked />
                                        Full Souce Code Access
                                    </label>
                                    <span className="text-sm">
                                        <span className="text-muted-foreground line-through">₹{product.extendedPrice.toFixed(2)}</span>{" "}
                                        <span className="font-semibold text-foreground">₹{product.price.toFixed(2)}</span>
                                    </span>
                                </li>
                            </ul>

                            <a href={product.url} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">
                                <ShoppingCart className="h-4 w-4" /> Buy Now
                            </a>

                            <p className="mt-3 text-center text-xs text-muted-foreground">
                                Regular License available from <span className="font-semibold text-foreground">${product.price.toFixed(2)}</span>
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6">
                            <div className="flex items-center gap-3">
                                <div className="grid h-12 w-12 place-items-center rounded-full bg-blue-600 text-lg font-bold text-white uppercase">
                                    {product.author.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-semibold text-foreground">{product.author}</div>
                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`h-3.5 w-3.5 ${i < product.rating ? 'fill-rating text-rating' : 'text-muted-foreground'}`} />
                                        ))}
                                        <span className="ml-1">{product.rating.toFixed(1)}</span>
                                    </div>
                                </div>
                            </div>

                            <button className="mt-5 w-full rounded-full border border-border py-2.5 text-sm font-medium text-foreground transition hover:border-primary">
                                View Portfolio
                            </button>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6">
                            <dl className="divide-y divide-border text-sm">
                                {[
                                    ["Last Update", product.lastUpdate],
                                    ["Published", product.published],
                                    ["Category", product.category],
                                    ["Widget Ready", product.widgetReady ? "Yes" : "No"],
                                    ["High Resolution", product.highResolution ? "Yes" : "No"],
                                    ["Tech Stack", product.compatibleWith],
                                    ["File size", product.fileSize],
                                ].map(([k, v]) => (
                                    <div key={k} className="grid grid-cols-2 gap-4 py-3">
                                        <dt className="text-muted-foreground">{k}</dt>
                                        <dd className={k === "Tech Stack" ? "text-brand" : "text-foreground"}>{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </aside>
                </div>
            </div>
            <SiteFooter />
        </main>
    );
}

export async function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        title: product.title,
    }));
}