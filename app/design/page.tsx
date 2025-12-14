import Image from "next/image";

export default function DesignPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="max-w-4xl mx-auto space-y-24">

                {/* Header */}
                <div className="text-center space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Design with Purpose</h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
                        Our philosophy centers on the intersection of utility and tranquility. We believe that the objects you touch every day should bring you peace.
                    </p>
                </div>

                {/* Hero Image */}
                <div className="aspect-video bg-muted rounded-2xl overflow-hidden relative shadow-2xl">
                    <Image
                        src="/images/design-form.png"
                        alt="Abstract Minimalist Composition"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Section 1: Form & Function */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-semibold">Minimalism isn't just about less.</h2>
                        <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                It's about having exactly what you need, where you need it. Our organizers are designed to disappear into your home's aesthetic while providing structured functionality.
                            </p>
                            <p>
                                We use soft curves and rounded corners—a departure from sharp, industrial edges. This "human-centric" geometry feels better to hold and safer to use.
                            </p>
                        </div>
                    </div>
                    <div className="aspect-square bg-secondary/20 rounded-2xl relative overflow-hidden shadow-lg">
                        <Image
                            src="/images/hero-design.png" // Promoting existing asset
                            alt="Product in context"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Section 2: Materiality */}
                <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                    <div className="aspect-square bg-primary/20 rounded-2xl relative overflow-hidden shadow-lg order-last md:order-first">
                        <Image
                            src="/images/design-texture.png"
                            alt="Bamboo and Plastic Texture Detail"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-semibold">Honest Materials.</h2>
                        <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                We believe in the beauty of contrast. The warmth of natural bamboo meets the precision of matte-finished ABS plastic. The organic texture of canvas complements the strength of powder-coated steel.
                            </p>
                            <p>
                                Every material is chosen for durability and tactile quality. We avoid glossy finishes that attract fingerprints, opting instead for soft-touch matte surfaces that diffuses light.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Section 3: Color Theory */}
                <div className="bg-slate-50 p-8 md:p-12 rounded-3xl text-center space-y-8">
                    <h2 className="text-3xl font-semibold">Colors that Calm</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        We reject the noise of neon. Our palette is drawn from nature—Sage Green, Sky Blue, Sand, and Stone. These colors are scientifically proven to lower stress levels, turning your home into a sanctuary.
                    </p>
                    <div className="flex justify-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-[#E5E7EB] shadow-sm" title="Stone"></div>
                        <div className="w-16 h-16 rounded-full bg-[#D1FAE5] shadow-sm" title="Sage"></div>
                        <div className="w-16 h-16 rounded-full bg-[#DBEAFE] shadow-sm" title="Sky"></div>
                        <div className="w-16 h-16 rounded-full bg-[#FEF3C7] shadow-sm" title="Sand"></div>
                    </div>
                </div>

            </div>
        </div>
    );
}
