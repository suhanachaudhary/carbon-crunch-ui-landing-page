
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-r from-black via-purple-900 to-pink-600"></div>

            <div className="relative max-w-7xl mx-auto px-6 py-16">

                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    <h2 className="text-3xl font-bold text-white">NFTme</h2>

                    <div className="flex gap-8 text-xl text-gray-300">
                        <a href="#" className="hover:text-white transition">Explore</a>
                        <a href="#" className="hover:text-white transition">Marketplace</a>
                        <a href="#" className="hover:text-white transition">Artists</a>
                        <a href="#" className="hover:text-white transition">Contact</a>
                    </div>

                    <div className="flex gap-3">
                        <SocialIcon><FaInstagram /></SocialIcon>
                        <SocialIcon><FaFacebookF /></SocialIcon>
                        <SocialIcon><FaTwitter /></SocialIcon>
                    </div>

                </div>

                {/* BOTTOM ROW */}
                <div className="mt-16 flex flex-col md:flex-row justify-between items-center text-xl text-gray-300 gap-4">
                    <p>
                        Privacy policy &nbsp; | &nbsp; Copyright © Kartik Bansal 2022.
                        All Rights Reserved.
                    </p>
                    <p>Terms of service</p>
                </div>

            </div>
        </footer>
    );
}

function SocialIcon({ children }) {
    return (
        <div className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-200 transition cursor-pointer">
            {children}
        </div>
    );
}
