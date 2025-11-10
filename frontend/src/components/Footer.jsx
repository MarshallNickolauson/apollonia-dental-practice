import { FaTooth, FaHeart } from 'react-icons/fa';

function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    {/* Brand */}
                    <div className="flex items-center space-x-2">
                        <FaTooth className="text-dental-teal text-xl" />
                        <span className="font-bold text-lg">Apollonia Dental Practice</span>
                    </div>

                    {/* Copyright */}
                    <div className="text-gray-400 text-sm">
                        &copy; {currentYear} All rights reserved
                    </div>

                    {/* Made with love */}
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>Made with</span>
                        <FaHeart className="text-red-500 animate-pulse" />
                        <span>for better dental care</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
