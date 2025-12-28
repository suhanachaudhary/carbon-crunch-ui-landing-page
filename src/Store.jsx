
export default function Store() {
    return (
        <section className="relative py-20 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-bold mb-3 text-white">
                        NFT Store
                    </h1>
                    <p className="text-gray-400 max-w-md text-xl">
                        Browse and collect exclusive digital artworks from top creators.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <StoreCard key={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function StoreCard() {
    return (
        <div className="bg-card rounded-2xl overflow-hidden shadow-xl group">
            <img
                src="https://picsum.photos/500/500"
                alt="NFT"
                className="group-hover:scale-105 transition duration-300"
            />

            <div className="p-4">
                <h4 className="font-medium mb-1 text-white text-2xl">Abstract NFT</h4>
                <p className="text-gray-400 text-xl mb-3">By Creator</p>

                <div className="flex justify-between items-center">
                    <span className="text-purple-400 font-medium">2.5 ETH</span>
                    <button className="bg-white text-black px-4 py-1 rounded-md text-sm font-medium">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}
