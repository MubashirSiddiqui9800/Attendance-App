import { useState } from "react";
import { Link } from "react-router-dom"; // agar React Router use kar rahe ho

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 font-bold text-xl">
            StudentAtttendance_App
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/students" className="hover:text-gray-200">
              Students
            </Link>
            <Link to="/attendance" className="hover:text-gray-200">
              Attendance
            </Link>
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-white hover:text-gray-200 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-500 px-2 pt-2 pb-3 space-y-1">
          <Link
            to="/students"
            className="block px-3 py-2 rounded-md hover:bg-blue-600"
          >
            Students
          </Link>
          <Link
            to="/attendance"
            className="block px-3 py-2 rounded-md hover:bg-blue-600"
          >
            Attendance
          </Link>
          <Link
            to="/login"
            className="block px-3 py-2 rounded-md hover:bg-blue-600"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
