
export default function BitcoinArtwork() {
    return (
        <section className="relative overflow-hidden py-20">

            <div className="absolute inset-0 bg-gradient-to-r from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                <div className="relative flex justify-center">
                    <div className="absolute w-[420px] h-[420px] bg-purple-600 blur-3xl opacity-40 rounded-full"></div>

                    <img
                        src="/src/images/1.jpg"
                        alt="Bitcoin NFT"
                        className="relative rounded-2xl h-[480px] w-[420px] md:w-[460px] shadow-2xl"
                    />
                </div>

                <div>
                    <h2 className="text-4xl md:text-6xl text-white font-bold mb-4">
                        Bitcoin <br /> Art Work
                    </h2>

                    <p className="text-gray-400 mb-8 text-xl">
                        Created by{" "}
                        <span className="text-purple-400 font-medium">
                            Jonathan Borba
                        </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-10 mb-10">

                        <div>
                            <p className="text-gray-400 text-xl mb-1">Current Bid</p>
                            <p className="text-2xl text-white font-semibold">1.09 ETH</p>
                            <p className="text-gray-400 text-sm">$1835</p>
                        </div>

                        <div className="hidden md:block h-14 w-px bg-gray-700"></div>

                        <div>
                            <p className="text-gray-400 text-xl mb-2">Auction Ends In</p>
                            <div className="flex gap-6 text-white">
                                <Time value="18" label="Hours" />
                                <Time value="57" label="Minutes" />
                                <Time value="14" label="Seconds" />
                            </div>
                        </div>
                    </div>

                    <button className="bg-white text-black px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-200 transition">
                        View Art Work
                        <span className="text-lg">↗</span>
                    </button>
                </div>

            </div>
        </section>
    );
}

function Time({ value, label }) {
    return (
        <div className="text-center">
            <p className="text-2xl font-semibold">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
        </div>
    );
}
