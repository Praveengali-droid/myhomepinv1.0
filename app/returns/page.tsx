export default function ReturnsPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Shipping & Returns</h1>

            <div className="prose prose-slate max-w-none text-muted-foreground">

                <section className="mb-10">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Shipping Policy</h2>
                    <p className="mb-4">
                        We strive to deliver your products as quickly and safely as possible.
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Processing Time:</strong> Orders are processed within 1-2 business days.</li>
                        <li><strong>Delivery Time:</strong> Standard shipping typically takes 3-7 business days depending on your location in India.</li>
                        <li><strong>Shipping Cost:</strong> We offer free shipping on all orders above ₹999. A flat rate of ₹99 applies to orders below this amount.</li>
                    </ul>
                </section>

                <div className="h-px bg-border my-8"></div>

                <section className="mb-10">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Returns & Refunds</h2>
                    <p className="mb-4">
                        We want you to love your Myhomepin purchase. If you are not completely satisfied, we are here to help.
                    </p>

                    <h3 className="font-medium text-foreground mt-6 mb-2">7-Day Return Policy</h3>
                    <p className="mb-4">
                        You have 7 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging.
                    </p>

                    <h3 className="font-medium text-foreground mt-6 mb-2">Refunds</h3>
                    <p className="mb-4">
                        Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item.
                        If your return is approved, we will initiate a refund to your original method of payment (or UPI).
                    </p>

                    <h3 className="font-medium text-foreground mt-6 mb-2">Damaged Items</h3>
                    <p className="mb-4">
                        If you received a damaged product, please notify us immediately for assistance.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Contact Us</h2>
                    <p>
                        If you have any questions on how to return your item to us, contact us at support@myhomepin.com.
                    </p>
                </section>
            </div>
        </div>
    );
}
