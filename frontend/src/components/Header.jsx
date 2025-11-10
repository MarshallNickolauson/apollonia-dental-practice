import { Link, useLocation } from 'react-router-dom';
import { FaTooth, FaHome, FaUsers, FaBuilding } from 'react-icons/fa';

function Header() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    const linkClass = (path) => {
        return `flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            isActive(path)
                ? 'bg-white text-dental-blue font-semibold shadow-md'
                : 'text-gray-700 hover:bg-white/50 hover:text-dental-blue'
        }`;
    };

    return (
        <nav className="bg-gradient-to-r from-dental-blue to-dental-teal shadow-lg mb-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-center py-4">
                    {/* Logo and Brand */}
                    <Link to="/" className="flex items-center space-x-3 mb-4 sm:mb-0 group">
                        <div className="bg-white p-2 rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
                            <FaTooth className="text-dental-blue text-2xl" />
                        </div>
                        <span className="text-2xl font-bold text-white font-ropa">
                            Apollonia Dental Practice
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex flex-row space-x-2">
                        <Link to="/" className={linkClass('/')}>
                            <FaHome />
                            <span className="hidden sm:inline">Dashboard</span>
                        </Link>
                        <Link to="/employees" className={linkClass('/employees')}>
                            <FaUsers />
                            <span className="hidden sm:inline">Employees</span>
                        </Link>
                        <Link to="/departments" className={linkClass('/departments')}>
                            <FaBuilding />
                            <span className="hidden sm:inline">Departments</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;
