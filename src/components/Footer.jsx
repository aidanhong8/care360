import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-white mt-auto py-12 text-black border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-4">
                {/* Top Row */}
                <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-200 pb-8 gap-6">
                    {/* Brand */}
                    <div className="text-2xl font-bold tracking-wide hover:text-green-600 transition-colors duration-300">
                        Care360 Nutrition
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-8">
                        <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-green-600 transition-all duration-300 inline-flex items-center gap-1 hover:scale-110"
                        >
                            Facebook
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <path d="M10 6H6C4.9 6 4 6.9 4 8v10c0 1.1.9 2 2 2h4v-6H8v-3h2V9.5C10 7.6 11.1 6.6 13 6.6c.8 0 1.4.1 1.4.1v2h-1c-.9 0-1.4.4-1.4 1.3V11h2.5l-.4 3H12v6h4c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </a>
                        <a
                            href="https://www.instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-green-600 transition-all duration-300 inline-flex items-center gap-1 hover:scale-110"
                        >
                            Instagram
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zM12 8.4A3.6 3.6 0 1 1 8.4 12 3.6 3.6 0 0 1 12 8.4zM17.6 6.4h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </a>
                        <a
                            href="mailto:info@care360.com"
                            className="hover:text-green-600 transition-all duration-300 inline-flex items-center gap-1 hover:scale-110"
                        >
                            Email Us
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M4 4l8 8 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Bottom Links */}
                <div className="grid md:grid-cols-3 gap-12 mt-12">
                    <div>
                        <h3 className="font-bold text-green-700 mb-6">Quick Links</h3>
                        <ul className="space-y-2">
                            {[
                                { to: "/", text: "Home" },
                                { to: "/services", text: "Services" },
                                { to: "/contact", text: "Contact" }
                            ].map(({ to, text }) => (
                                <li key={to}>
                                    <Link
                                        to={to}
                                        className="relative group inline-block transition-all duration-300 hover:translate-x-1"
                                    >
                                        <span className="relative z-10">{text}</span>
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"/>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-green-700 mb-6">Our Mission</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Providing innovative, customized nutrition care and dining solutions
                            that satisfy customers, promote health, and ensure every client
                            receives a high-quality dining experience.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-green-700 mb-6">Contact Us</h3>
                        <p className="text-gray-700 text-sm">Southern California, USA</p>
                        <p className="text-gray-700 text-sm">Email: info@care360.com</p>
                        <p className="text-gray-700 text-sm">Phone: (123) 456-7890</p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-center mt-12 text-gray-500 text-sm">
                    © {new Date().getFullYear()} Care360 Nutrition Therapy & Consulting. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
