

import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="w-full bg-gradient-to-r from-black via-purple-900 to-black">
            <div className="max-w-7xl mx-auto px-6 h-[90px] flex items-center justify-between">

                <Link to="/" className="flex items-center">
                    <svg
                        width="38"
                        height="38"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-white"
                    >
                        <path
                            d="M4 12c0-4.418 3.582-8 8-8h6v3h-6a5 5 0 000 10h6v3h-6c-4.418 0-8-3.582-8-8z"
                            fill="currentColor"
                        />
                    </svg>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-xl text-gray-300">
                    <Link to="/about" className="hover:text-white transition">
                        About Us
                    </Link>
                    <Link to="/store" className="hover:text-white transition">
                        Store
                    </Link>
                    <Link to="/" className="hover:text-white transition">
                        Games
                    </Link>

                    <button className="bg-white text-black px-5 py-2 rounded-md text-xl font-medium hover:bg-gray-200 transition">
                        Connect Wallet
                    </button>
                </div>

            </div>
        </nav>
    );
}
