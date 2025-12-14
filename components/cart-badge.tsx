"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/store";

export function CartBadge() {
    const [mounted, setMounted] = useState(false);

    // Hydration fix
    useEffect(() => {
        useCartStore.persist.rehydrate();
        setMounted(true);
    }, []);

    const totalItems = useCartStore((state) => state.getTotalItems());

    if (!mounted) {
        return (
            <Badge
                variant="secondary"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]"
            >
                0
            </Badge>
        );
    }

    return (
        <Badge
            variant="secondary"
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]"
        >
            {totalItems}
        </Badge>
    );
}
