import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { categories, products } from "@/lib/data";

export default async function ShopPage(props: {
    searchParams: Promise<{ category?: string }>;
}) {
    const searchParams = await props.searchParams;
    const selectedCategory = searchParams.category;

    const filteredProducts = selectedCategory
        ? products.filter((p) => p.category === selectedCategory)
        : products;

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 space-y-8">
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Categories</h3>
                        <div className="flex flex-col space-y-2">
                            <Link
                                href="/shop"
                                className={`text-sm ${!selectedCategory ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                All Products
                            </Link>
                            {categories.map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={`/shop?category=${cat.id}`}
                                    className={`text-sm ${selectedCategory === cat.id ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    {/* Price Filter Mockup */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Price Range</h3>
                        <div className="text-sm text-muted-foreground">Price filtering coming soon</div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight mb-2">
                            {selectedCategory
                                ? categories.find(c => c.id === selectedCategory)?.name
                                : 'All Products'}
                        </h1>
                        <p className="text-muted-foreground">
                            Showing {filteredProducts.length} items
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                            <Card key={product.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group">
                                <Link href={`/product/${product.slug}`}>
                                    <div className="aspect-square bg-muted relative overflow-hidden">
                                        <div className="absolute inset-0 bg-secondary/10" />
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                    <CardContent className="p-4">
                                        <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
                                        <div className="mt-2 font-medium">
                                            ₹{product.price.toLocaleString('en-IN')}
                                        </div>
                                    </CardContent>
                                </Link>
                            </Card>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="py-12 text-center text-muted-foreground">
                            No products found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
