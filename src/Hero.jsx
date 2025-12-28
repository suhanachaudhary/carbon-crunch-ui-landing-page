
export default function Hero() {
    return (
        <section className="relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

                <div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
                        Discover Rare <br />
                        Collections Of <br />
                        Art & NFT's
                    </h1>

                    <p className="text-gray-400 text-xl mt-4 max-w-md">
                        Create, Explore & Collect Digital Art NFTs
                    </p>

                    <button className="mt-6 bg-gradient-to-r from-purple-500 to-purple-700 px-8 py-3 rounded-full font-medium hover:opacity-90 transition text-white">
                        EXPLORE
                    </button>

                    <div className="flex gap-10 mt-12 text-xl text-white">
                        <Stat number="32k+" label="Artwork" />
                        <Stat number="20k+" label="Auctions" />
                        <Stat number="10k+" label="Artists" />
                    </div>
                </div>

                <div className="relative flex justify-center lg:justify-end">

                    <div className="absolute left-30 top-10 w-[220px] rotate-[-8deg] bg-card rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src="https://picsum.photos/300/400"
                            alt="NFT"
                        />
                    </div>

                    <div className="relative w-[260px] bg-card rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src="https://picsum.photos/300/401"
                            alt="NFT"
                        />

                        <div className="p-4 text-sm">
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-2">
                                    <img
                                        src="https://i.pravatar.cc/30"
                                        className="rounded-full"
                                    />
                                    <span className="text-gray-300">Laura</span>
                                </div>
                                <span className="text-gray-400 text-xs">
                                    Remaining Time
                                </span>
                            </div>

                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs text-gray-400">
                                    Current Bid
                                </span>
                                <span className="text-xs text-gray-400">
                                    18h : 57m : 14s
                                </span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="font-semibold">2.8 ETH</span>
                                <button className="bg-white text-black px-3 py-1 rounded-md text-xs font-medium">
                                    PLACE A BID
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function Stat({ number, label }) {
    return (
        <div>
            <p className="text-2xl font-bold">{number}</p>
            <p className="text-gray-400 text-sm">{label}</p>
        </div>
    );
}
