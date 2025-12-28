
export default function About() {
    return (
        <section className="relative py-20 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900 to-black"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="max-w-2xl mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                        About NFTme
                    </h1>
                    <p className="text-gray-400 text-xl">
                        NFTme is a next-generation digital marketplace where creators
                        and collectors come together to explore, trade, and own
                        extraordinary NFTs.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    <AboutCard
                        title="Our Mission"
                        desc="To empower digital creators by providing a secure and global NFT marketplace."
                    />
                    <AboutCard
                        title="Our Vision"
                        desc="To become the most trusted platform for discovering and collecting NFTs."
                    />
                    <AboutCard
                        title="Community First"
                        desc="We believe in building a strong community of artists and collectors."
                    />
                </div>
            </div>
        </section>
    );
}

function AboutCard({ title, desc }) {
    return (
        <div className="bg-card rounded-2xl p-8 hover:scale-[1.02] transition shadow-lg">
            <h3 className="text-2xl font-semibold mb-3 text-white">{title}</h3>
            <p className="text-gray-400 text-xl">{desc}</p>
        </div>
    );
}
