import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, Star, Truck, ShieldCheck, Ruler, Sparkles } from "lucide-react";
import { products, categories } from "@/lib/data";
import { AddToCart } from "@/components/add-to-cart";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

// SEO Metadata Generation
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const product = products.find((p) => p.slug === params.slug);

    if (!product) {
        return {
            title: 'Product Not Found | Myhomepin'
        };
    }

    return {
        title: `${product.name} | Myhomepin`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.image],
        },
    };
}

export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const product = products.find((p) => p.slug === params.slug);

    if (!product) {
        notFound();
    }

    const category = categories.find(c => c.id === product.category);

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
                <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-24">
                {/* Product Image */}
                <div className="space-y-4">
                    <div className="relative aspect-square bg-muted/50 rounded-3xl overflow-hidden shadow-sm border">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                    {/* USP Icons */}
                    <div className="grid grid-cols-3 gap-4 text-center text-xs text-muted-foreground">
                        <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-xl">
                            <Truck className="h-5 w-5 text-primary" />
                            <span>Fast Shipping</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-xl">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <span>Quality Assured</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-xl">
                            <Star className="h-5 w-5 text-primary" />
                            <span>Top Rated</span>
                        </div>
                    </div>
                </div>

                {/* Product Details */}
                <div className="space-y-8">
                    <div>
                        <div className="mb-4">
                            <Badge variant="secondary" className="text-secondary-foreground hover:bg-secondary/80">
                                {category?.name || 'Home Utility'}
                            </Badge>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
                            {product.name}
                        </h1>
                        <p className="text-3xl font-medium text-primary">
                            ₹{product.price.toLocaleString('en-IN')}
                        </p>
                    </div>

                    <div className="prose prose-stone text-muted-foreground text-lg leading-relaxed">
                        <p>{product.description}</p>
                    </div>

                    {/* Features List */}
                    {product.features && (
                        <div className="space-y-3">
                            <h3 className="font-semibold text-foreground flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-amber-500" /> Key Highlights
                            </h3>
                            <ul className="space-y-2">
                                {product.features.map((feature: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="pt-8 border-t">
                        <AddToCart product={{
                            productId: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image
                        }} />
                        <p className="text-xs text-muted-foreground mt-4 text-center md:text-left">
                            Secure checkout via WhatsApp • Easy Returns
                        </p>
                    </div>
                </div>
            </div>

            {/* Extended Details Tabs */}
            <div className="max-w-4xl mx-auto">
                <Tabs defaultValue="specs" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-8">
                        <TabsTrigger value="specs">Specifications</TabsTrigger>
                        <TabsTrigger value="care">Care & Maintenance</TabsTrigger>
                        <TabsTrigger value="usage">Usage Tips</TabsTrigger>
                    </TabsList>

                    <TabsContent value="specs" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <Card>
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                                    <Ruler className="h-5 w-5" /> Technical Specifications
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                                    {product.specs && Object.entries(product.specs).map(([key, value]) => (
                                        <div key={key} className="flex justify-between border-b border-border/50 pb-2 last:border-0">
                                            <span className="text-muted-foreground">{key}</span>
                                            <span className="font-medium text-foreground text-right">{(value as string)}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="care" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <Card>
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-semibold mb-4">How to take care of it</h3>
                                <ul className="space-y-3">
                                    {product.care && product.care.map((tip: string, idx: number) => (
                                        <li key={idx} className="flex gap-3 text-muted-foreground">
                                            <div className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs shrink-0">
                                                {idx + 1}
                                            </div>
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="usage" className="space-in fade-in slide-in-from-bottom-2">
                        <Card className="bg-primary/5 border-primary/20">
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-semibold mb-2 text-primary">Pro Tip</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {product.usage || "Use this product to organize your home efficiently."}
                                </p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
