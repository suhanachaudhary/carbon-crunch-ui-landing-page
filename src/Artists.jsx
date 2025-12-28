
export default function Artists() {
    return (
        <section className="relative py-20 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-6xl font-bold text-white">Popular Artists</h2>
                    <button className="bg-white text-black px-4 py-2 rounded-md text-sm font-medium flex items-center gap-1 hover:bg-gray-200 transition">
                        View All Artists
                        <span>↗</span>
                    </button>
                </div>

                <div className="flex gap-10 overflow-x-auto pb-6">
                    <Artist
                        name="Farhat Deniz"
                        img="/src/images/11.jpg"
                    />
                    <Artist
                        name="Sebastian"
                        img="/src/images/4.jpg"
                    />
                    <Artist
                        name="Javier Miranda"
                        img="/src/images/5.jpg"
                    />
                    <Artist
                        name="Erick Butler"
                        img="/src/images/8.jpg"
                    />
                </div>

                <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">

                    <div className="relative">
                        <div className="absolute inset-0 bg-purple-600 blur-3xl opacity-40 rounded-2xl"></div>
                        <img
                            src="/src/images/7.jpg"
                            alt="Community"
                            className="relative rounded-2xl h-[450px] w-[400px]"
                        />
                    </div>

                    <div>
                        <h3 className="text-6xl font-bold leading-tight mb-4 text-white">
                            Join The Community <br />
                            And Get The Best NFT <br />
                            Collection
                        </h3>

                        <button className="bg-gradient-to-r from-purple-500 to-purple-700 px-6 py-3 rounded-full font-medium hover:opacity-90 transition text-white">
                            JOIN COMMUNITY
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}


function Artist({ name, img }) {
    return (
        <div className="flex flex-col items-center justify-center min-w-[80px]">
            <img
                src={img}
                alt={name}
                className="w-36 h-36 rounded-full object-cover mb-2"
            />
            <p className="text-xl text-gray-300 text-center">{name}</p>
        </div>
    );
}

