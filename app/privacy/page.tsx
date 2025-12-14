export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

            <div className="prose prose-slate max-w-none text-muted-foreground">
                <p className="mb-6">Last Updated: December 2025</p>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">1. Introduction</h2>
                    <p>
                        Welcome to Myhomepin. We respect your privacy and are committed to protecting your personal data.
                        This privacy policy will inform you as to how we look after your personal data when you visit our website
                        and tell you about your privacy rights.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">2. The Data We Collect</h2>
                    <p>
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li><strong>Identity Data:</strong> includes first name, last name.</li>
                        <li><strong>Contact Data:</strong> includes delivery address, email address and telephone numbers.</li>
                        <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                        <li><strong>Usage Data:</strong> includes information about how you use our website and products.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">3. How We Use Your Data</h2>
                    <p>
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-2">
                        <li>To process and deliver your order.</li>
                        <li>To manage our relationship with you.</li>
                        <li>To improve our website, products/services, marketing or customer relationships.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">4. Data Security</h2>
                    <p>
                        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold text-foreground mb-4">5. Contact Us</h2>
                    <p>
                        For any questions regarding this privacy policy, please contact us at support@myhomepin.com.
                    </p>
                </section>
            </div>
        </div>
    );
}
