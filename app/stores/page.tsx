import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stores = [
    {
        name: "More Hypermarket",
        address: "Prestige Farm Solitaire, Whitefield Main Rd, Bengaluru",
        timings: "10:00 AM - 10:00 PM",
        phone: "080-12345678"
    },
    {
        name: "Reliance Smart Bazaar",
        address: "Phoenix Marketcity, Mahadevapura, Bengaluru",
        timings: "9:00 AM - 11:00 PM",
        phone: "080-87654321"
    },
    {
        name: "Myhomepin Experience Center",
        address: "123, 100ft Road, Indiranagar, Bengaluru",
        timings: "11:00 AM - 8:00 PM",
        phone: "91-9999999999"
    }
];

export default function StoresPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="max-w-3xl mx-auto text-center mb-12">
                <h1 className="text-3xl font-bold tracking-tight mb-4">Find Us Near You</h1>
                <p className="text-muted-foreground">
                    Experience our products in person at our partner locations and experience centers.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stores.map((store, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <CardTitle className="text-lg">{store.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm space-y-3">
                            <p className="text-muted-foreground leading-relaxed">
                                {store.address}
                            </p>
                            <div className="flex justify-between items-center py-2 border-t mt-4">
                                <span className="font-medium text-foreground">Open</span>
                                <span className="text-muted-foreground">{store.timings}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-t">
                                <span className="font-medium text-foreground">Contact</span>
                                <span className="text-muted-foreground">{store.phone}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
