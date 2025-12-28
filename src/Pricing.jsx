
export default function Pricing() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold">Pricing Plans</h1>
                <p className="text-gray-400 mt-3">
                    Choose the plan that fits your NFT journey
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Free Plan */}
                <div className="bg-card rounded-2xl p-8 border border-gray-800">
                    <h3 className="text-xl font-semibold mb-2">Free</h3>
                    <p className="text-gray-400 mb-6">For beginners</p>
                    <p className="text-4xl font-bold mb-6">$0</p>

                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li>✔ Explore NFTs</li>
                        <li>✔ Limited Collections</li>
                        <li>✖ Mint NFTs</li>
                    </ul>

                    <button className="mt-8 w-full bg-gray-700 py-3 rounded-xl">
                        Get Started
                    </button>
                </div>

                {/* Pro Plan (Highlighted) */}
                <div className="bg-gradient-to-b from-purple-600 to-blue-600 rounded-2xl p-[2px]">
                    <div className="bg-card rounded-2xl p-8 h-full">
                        <h3 className="text-xl font-semibold mb-2">Pro</h3>
                        <p className="text-gray-400 mb-6">Best for creators</p>
                        <p className="text-4xl font-bold mb-6">$19</p>

                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li>✔ Unlimited NFTs</li>
                            <li>✔ Mint & Sell</li>
                            <li>✔ Creator Royalties</li>
                        </ul>

                        <button className="mt-8 w-full bg-accent py-3 rounded-xl">
                            Upgrade Now
                        </button>
                    </div>
                </div>

                {/* Enterprise */}
                <div className="bg-card rounded-2xl p-8 border border-gray-800">
                    <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                    <p className="text-gray-400 mb-6">For large teams</p>
                    <p className="text-4xl font-bold mb-6">$49</p>

                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li>✔ Custom Marketplace</li>
                        <li>✔ Dedicated Support</li>
                        <li>✔ Analytics Dashboard</li>
                    </ul>

                    <button className="mt-8 w-full bg-gray-700 py-3 rounded-xl">
                        Contact Sales
                    </button>
                </div>
            </div>
        </section>
    );
}
