import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../providers/AuthProviders";
import { toast } from "react-toastify";


const Navbar = () => {

    const { user, userLogOut } = useContext(AuthContext);
    // console.log(user);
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
        <div className="lg:flex gap-4 lg:gap-0 xl:gap-4 text-base md:text-lg font-semibold">
            <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg' : ''}>Home</NavLink>
            </li>
            <li>
                <NavLink to="/campaigns" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg' : ''}>All Campaign</NavLink>
            </li>
            {
                user && <>
                    <li>
                        <NavLink to="/addCampaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg' : ''}>Add New Campaign</NavLink>
                    </li>
                    <li>
                        <NavLink to="/myCampaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg' : ''}>My Campaign</NavLink>
                    </li>
                    <li>
                        <NavLink to="/myDonations" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold text-base md:text-lg' : ''}>My Donation</NavLink>
                    </li>
                </>
            }
        </div>

    );
    return (
        <div className="sticky top-0 z-50 backdrop-blur-md bg-opacity-50 border-b">
            <div className="navbar container mx-auto px-4">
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
                            <div className="flex items-center gap-5">
                                <div className="relative group">
                                    <img className="rounded-full w-14 h-14 border-2 border-teal-600 shadow-md transition-transform transform hover:scale-110" src={user?.photoURL || 'https://img.icons8.com/?size=48&id=z-JBA_KtSkxG&format=png'} alt="" />
                                    <div className="absolute left-0 top-full mt-2 px-4 py-2 bg-gray-800 text-white text-sm rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap ">
                                        {user?.displayName || 'Anonymous User'}
                                    </div>
                                </div>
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