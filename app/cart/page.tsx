"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCartStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";

export default function CartPage() {
    // Hydration fix
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        useCartStore.persist.rehydrate();
        setMounted(true);
    }, []);

    const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckout = () => {
        const subtotal = getTotalPrice();
        const tax = subtotal * 0.18; // 18% GST example
        const total = subtotal + tax;

        const itemsList = items
            .map((item, idx) => `${idx + 1}. ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`)
            .join('\n');

        const message = `*New Order Request*\n\n*Customer Details:*\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}\n\n*Order Items:*\n${itemsList}\n\nSubtotal: ₹${subtotal}\nTax (18%): ₹${tax.toFixed(0)}\n*Total: ₹${total.toFixed(0)}*\n\nPlease confirm availability and payment link.`;

        const encodedMessage = encodeURIComponent(message);
        // Replace with actual business number
        const phoneNumber = "919999999999";
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    };

    if (!mounted) return <div className="p-12 text-center">Loading cart...</div>;

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added any utilities yet.</p>
                <Link href="/shop">
                    <Button size="lg">Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    const subtotal = getTotalPrice();
    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <div key={item.productId} className="flex gap-4 border-b pb-6 last:border-0">
                            <div className="h-24 w-24 bg-muted rounded-md overflow-hidden shrink-0 relative">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-semibold text-lg">{item.name}</h3>
                                    <p className="font-medium">₹{item.price * item.quantity}</p>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4">Unit Price: ₹{item.price}</p>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border rounded-md">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none"
                                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none"
                                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                                        onClick={() => removeItem(item.productId)}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Checkout Form */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24 bg-muted/30 border-0">
                        <CardContent className="p-6 space-y-6">
                            <h2 className="text-xl font-semibold">Order Summary</h2>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">GST (18%)</span>
                                    <span>₹{tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t">
                                <h3 className="font-medium">Shipping Details</h3>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        placeholder="For order coordination"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="address">Delivery Address</Label>
                                    <Textarea
                                        id="address"
                                        name="address"
                                        placeholder="Enter full address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <Button
                                className="w-full"
                                size="lg"
                                onClick={handleCheckout}
                                disabled={!formData.name || !formData.phone || !formData.address}
                            >
                                Place Order via WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <p className="text-xs text-center text-muted-foreground">
                                You will be redirected to WhatsApp to send your order details.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
