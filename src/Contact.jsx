

export default function Contact() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">

                {/* Left */}
                <div>
                    <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
                    <p className="text-gray-400 mb-6">
                        Have questions about NFTs or our platform? We'd love to hear from you.
                    </p>

                    <div className="space-y-4 text-gray-400 text-sm">
                        <p>📧 support@nftmarketplace.com</p>
                        <p>📍 New Delhi, India</p>
                        <p>📞 +91 98765 43210</p>
                    </div>
                </div>

                {/* Right - Form */}
                <form className="bg-card p-8 rounded-2xl space-y-4">
                    <input
                        className="w-full bg-bg p-3 rounded-lg outline-none"
                        placeholder="Your Name"
                    />
                    <input
                        className="w-full bg-bg p-3 rounded-lg outline-none"
                        placeholder="Email Address"
                    />
                    <textarea
                        className="w-full bg-bg p-3 rounded-lg outline-none"
                        rows="4"
                        placeholder="Your Message"
                    />
                    <button className="w-full bg-accent py-3 rounded-xl">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
