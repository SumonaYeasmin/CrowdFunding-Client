import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../providers/AuthProviders";
import { toast } from "react-toastify";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { Tooltip } from "react-tooltip";


const Navbar = () => {

    const { user, userLogOut } = useContext(AuthContext);
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Theme stored localStorage 
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            setIsDarkMode(false);
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }, []);

    // Theme Changes
    const toggleTheme = () => {
        const newTheme = !isDarkMode ? 'dark' : 'light';
        setIsDarkMode(!isDarkMode);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const handleLogOut = () => {
        userLogOut()
            .then(() => {
                toast.success("User Logout Successful.");
            })
            .catch(error => {
                toast.error(error.code);
            })
    }

    const links = (
        <div className="lg:flex gap-3 lg:gap-0 xl:gap-0 text-base md:text-lg lg:text-sm 2xl:text-lg font-semibold">
            <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg lg:text-sm 2xl:text-lg' : ''}>Home</NavLink>
            </li>
            <li>
                <NavLink to="/campaigns" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg lg:text-sm 2xl:text-lg' : ''}>All Campaign</NavLink>
            </li>
            {
                user && <>
                    <li>
                        <NavLink to="/addCampaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg lg:text-sm 2xl:text-lg' : ''}>Add New Campaign</NavLink>
                    </li>
                    <li>
                        <NavLink to="/myCampaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg lg:text-sm 2xl:text-lg' : ''}>My Campaign</NavLink>
                    </li>
                    <li>
                        <NavLink to="/myDonations" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg lg:text-sm 2xl:text-lg' : ''}>My Donation</NavLink>
                    </li>
                </>
            }
        </div>

    );
    return (
        <div className="sticky top-0 z-50 backdrop-blur-md bg-opacity-50 border-b">
            <div className="navbar container mx-auto px-4 relative">
                <button
                    onClick={toggleTheme}
                    className={`w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 shadow-md transition-transform transform hover:scale-110 absolute top-20 right-5`}
                >
                    {isDarkMode ? (
                        <MdOutlineLightMode size={24} />
                    ) : (
                        <MdOutlineDarkMode size={24} />
                    )}
                </button>
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="pl-0 btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <a className="text-xl md:text-3xl font-semibold">Crowd Funding</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end gap-3">

                    {
                        user ?
                            <div className="flex items-center gap-2 md:gap-5">
                                <img data-tooltip-id="my-tooltip-2" className="rounded-full w-14 h-14 border-2 border-teal-600 shadow-md transition-transform transform hover:scale-110" src={user?.photoURL || 'https://img.icons8.com/?size=48&id=z-JBA_KtSkxG&format=png'} alt="" />
                                <Tooltip
                                    id="my-tooltip-2"
                                    place="bottom"
                                    variant="info"
                                    content={user?.displayName || 'Anonymous User'}
                                />
                                {/* <div className="relative group"> */}
                                    {/* <img className="rounded-full w-14 h-14 border-2 border-teal-600 shadow-md transition-transform transform hover:scale-110" src={user?.photoURL || 'https://img.icons8.com/?size=48&id=z-JBA_KtSkxG&format=png'} alt="" />
                                    <div className="absolute left-0 top-full mt-2 px-4 py-2 bg-gray-800 text-white text-sm rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap ">
                                        {user?.displayName || 'Anonymous User'}
                                    </div> */}
                                {/* </div> */}
                                <button onClick={handleLogOut} className="btn text-sm md:text-lg px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-600 hover:to-indigo-600 rounded-lg hover:text-white transform transition duration-300 font-semibold">Log Out</button>
                            </div>
                            :
                            <>
                                <NavLink to="/user-login" className="text-sm md:text-lg btn px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-600 hover:to-indigo-600 rounded-lg hover:text-white transform transition duration-300 font-semibold">Login</NavLink>
                                <NavLink to="/user-register" className="text-sm md:text-lg btn px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-600 hover:to-indigo-600 rounded-lg hover:text-white transform transition duration-300 font-semibold">Register</NavLink>
                            </>
                    }
                </div>
            </div>
        </div>

    );
};

export default Navbar;