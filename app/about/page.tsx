import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 max-w-4xl">
            <div className="space-y-12">
                {/* Hero Section */}
                <div className="text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Our Story: Designed for <span className="text-primary">Calm</span>.
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        We believe that a well-organized home is the foundation of a clear mind.
                        Myhomepin curates minimalist utilities that blend seamless functionality with quiet elegance.
                    </p>
                </div>

                {/* Image / Visual Break */}
                <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-muted">
                    <Image
                        src="/images/hero-home.png" // Reusing hero image for now
                        alt="Minimalist home interior"
                        fill
                        className="object-cover opacity-90"
                    />
                </div>

                {/* Our Philosophy */}
                <div className="grid md:grid-cols-2 gap-12 pt-12">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">The Philosophy</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            In a world of noise and clutter, we choose silence. Our design language is inspired by the
                            modernist principles of "less is more." We strip away the unnecessary to reveal the essential beauty of everyday objects.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            Every product in our collection—from the kitchen to the terrace—is selected not just for how it looks,
                            but for how it works. We prioritize durable materials, intuitive forms, and a soft, pastel palette that
                            brings a sense of serenity to your living spaces.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">Our Promise</h2>
                        <ul className="space-y-4 text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs shrink-0">1</span>
                                <span><strong>Thoughtful Curation:</strong> We don't sell everything. We sell the right things.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs shrink-0">2</span>
                                <span><strong>Quality First:</strong> Built to last, using materials that age gracefully.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs shrink-0">3</span>
                                <span><strong>Seamless Experience:</strong> From browsing to unboxing, we ensure every interaction is simple and delightful.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
