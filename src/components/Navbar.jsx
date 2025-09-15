import React, { useState } from 'react';
import { Link } from 'react-router';
import { RxHamburgerMenu } from 'react-icons/rx';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <header className="w-full flex items-center justify-between px-4 md:px-8 py-4 bg-white shadow relative">
                <div className="flex items-center ml-2 md:ml-8 lg:ml-20">
                    {/* Hypothetical Logo */}
                    <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center mr-5">
                        <span className="text-white text-xl font-bold">HL</span>
                    </div>
                    <span className="text-2xl font-bold text-gray-800 font-montserrat">HappyLogo</span>
                </div>

                {/* Hamburger Button (visible on small screens) */}

                {/* Hamburger menu for tablet and mobile (below lg) */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden focus:outline-none"
                    aria-label="Toggle navigation menu"
                >
                    <RxHamburgerMenu className="w-7 h-7 text-gray-800" />
                </button>

                {/* Desktop & tablet nav (visible on lg and up) */}
                <nav>
                    <ul className="hidden lg:flex space-x-6">
                        <div className='flex justify-between items-center w-[353px]'>
                            <li>
                                <Link to="/" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition ">Home</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition">About</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition">Contact</Link>
                            </li>
                            <li>
                                <Link to="/help" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition">Help</Link>
                            </li>
                        </div>
                        <div className='ml-20 flex justify-between w-[260px]'>
                            <button className='border-2 border-[#92FE9D] rounded-[10px] w-[120px] h-[38px] font-medium text-lg font-montserrat text-gray-800'>
                                <Link to="/Login">  Sign In </Link>
                            </button>
                            <button className='border-2 border-[#00C9FF] bg-[#00C9FF] rounded-[10px] w-[120px] h-[38px] text-white font-medium text-lg font-montserrat text-gray-800'>
                                <Link to="/Signup"> Get Started </Link>
                            </button>
                        </div>
                    </ul>
                </nav>

                {/* Mobile & tablet Nav (visible below lg) */}
                {isOpen && (
                    <nav className="absolute top-full left-0 w-full bg-white shadow-md lg:hidden z-50 animate-fade-in">
                        <ul className="flex flex-col items-center py-4 space-y-4">
                            <li>
                                <Link to="/" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Home</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>About</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Contact</Link>
                            </li>
                            <li>
                                <Link to="/help" className="text-lg font-medium text-gray-800 hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Help</Link>
                            </li>
                            <li>
                                <button className='border-2 border-[#92FE9D] rounded-[10px] w-[120px] h-[38px] font-medium text-lg font-montserrat text-gray-800'>
                                    <Link to="/Login" onClick={() => setIsOpen(false)}>Sign In</Link>
                                </button>
                            </li>
                            <li>
                                <button className='border-2 border-[#00C9FF] bg-[#00C9FF] rounded-[10px] w-[120px] h-[38px] text-white font-medium text-lg font-montserrat text-gray-800'>
                                    <Link to="/Signup" onClick={() => setIsOpen(false)}>Get Started</Link>
                                </button>
                            </li>
                        </ul>
                    </nav>
                )}
            </header>
        </div>
    );

}

export default Navbar