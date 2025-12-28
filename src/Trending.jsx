
export default function Trending() {
    return (
        <section className="relative py-20 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="mb-12">
                    <h2 className="text-3xl md:text-6xl text-white font-bold">
                        Trending This Week
                    </h2>
                    <p className="text-gray-400 mt-6 max-w-md text-xl">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">

                    <div className="space-y-8">
                        <NFTCard
                            name="Sebastian"
                            image="/src/images/6.jpg"
                        />
                        <NFTCard
                            name="Javier Miranda"
                            image="/src/images/2.jpg"
                        />
                        <NFTCard
                            name="Milad Fakurian"
                            image="/src/images/3.jpg"
                        />
                    </div>

                    <div className="space-y-8">
                        <NFTCard
                            name="Farhad Daniz"
                            image="/src/images/10.jpg"
                        />
                        <NFTCard
                            name="Polina Kondrashova"
                            image="/src/images/9.jpg"
                        />
                        <NFTCard
                            name="Erick Butler"
                            image="/src/images/12.jpg"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}


function NFTCard({ image, name }) {
    return (
        <div className="group">
            <div className="relative bg-card rounded-2xl overflow-hidden shadow-xl">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-[380px] object-cover group-hover:scale-105 transition duration-300"
                />
            </div>

            <div className="flex justify-between items-center mt-3">
                <h4 className="font-medium text-white">{name}</h4>
                <span className="text-sm text-purple-400">2.31 ETH</span>
            </div>
        </div>
    );
}
