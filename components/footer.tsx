import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Myhomepin</h3>
                        <p className="text-sm text-muted-foreground">
                            Simple, efficient home utilities designated for modern living.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Shop</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/shop?category=kitchen">Kitchen</Link></li>
                            <li><Link href="/shop?category=bedroom">Bedroom</Link></li>
                            <li><Link href="/shop?category=living-room">Living Room</Link></li>
                            <li><Link href="/shop?category=utility">Utility</Link></li>
                            <li><Link href="/shop?category=terrace">Terrace</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about">Brand Story</Link></li>
                            <li><Link href="/stores">Store Locator</Link></li>
                            <li><Link href="/design">Design Philosophy</Link></li>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/returns">Shipping & Returns</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium">Connect</h4>
                        <p className="text-sm text-muted-foreground">
                            Follow us for new designs and storage tips.
                        </p>
                        {/* Social icons could go here */}
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Myhomepin. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
