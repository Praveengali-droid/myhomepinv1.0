"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore, CartItem } from "@/lib/store";
import { ShoppingCart, Check } from "lucide-react";
// import { toast } from "sonner"; // Removed unused import
// I'll skip sonner for now and use simple state feedback.

export function AddToCart({ product }: { product: Omit<CartItem, 'quantity'> }) {
    const addItem = useCartStore((state) => state.addItem);
    const [isAdded, setIsAdded] = useState(false);

    const handleAdd = () => {
        addItem({ ...product, quantity: 1 });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <Button
            size="lg"
            onClick={handleAdd}
            className="w-full md:w-auto min-w-[200px]"
            disabled={isAdded}
        >
            {isAdded ? (
                <>
                    <Check className="mr-2 h-4 w-4" /> Added to Cart
                </>
            ) : (
                <>
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </>
            )}
        </Button>
    );
}
