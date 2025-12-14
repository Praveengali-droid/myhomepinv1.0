import Link from 'next/link';
import { ShoppingCart, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CartBadge } from '@/components/cart-badge';

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-semibold tracking-tight text-foreground">
                        Myhomepin
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/shop" className="hover:text-primary transition-colors">
                        Shop
                    </Link>
                    <Link href="/about" className="hover:text-primary transition-colors">
                        Brand Story
                    </Link>
                    <Link href="/design" className="hover:text-primary transition-colors">
                        Design Showcase
                    </Link>
                    <Link href="/stores" className="hover:text-primary transition-colors">
                        Stores
                    </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {/* Search Check - simplified for MVP */}
                    <Button variant="ghost" size="icon" className="hidden sm:flex" aria-label="Search">
                        <Search className="h-5 w-5" />
                    </Button>

                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative" aria-label="Cart">
                            <ShoppingCart className="h-5 w-5" />
                            <CartBadge />
                        </Button>
                    </Link>

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <div className="flex flex-col gap-6 mt-8">
                                <Link href="/" className="text-lg font-medium">Home</Link>
                                <Link href="/shop" className="text-lg font-medium">Shop</Link>
                                <Link href="/design" className="text-lg font-medium">Design Showcase</Link>
                                <Link href="/stores" className="text-lg font-medium">Stores</Link>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
