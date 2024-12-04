import { NavLink } from "react-router-dom";


const Navbar = () => {
    const links = (
        <div className="lg:flex gap-4 lg:gap-0 xl:gap-4">
            <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold' : ''}>Home</NavLink>
            </li>
            <li>
                <NavLink to="/all-campaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold' : ''}>All Campaign</NavLink>
            </li>
            <li>
                <NavLink to="/add-campaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold' : ''}>Add New Campaign</NavLink>
            </li>
            <li>
                <NavLink to="/my-campaign" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold' : ''}>My Campaign</NavLink>
            </li>
            <li>
                <NavLink to="/my-donation" className={({ isActive }) => isActive ? 'bg-gradient-to-r from-purple-400 to-indigo-400 font-semibold' : ''}>My Donation</NavLink>
            </li>
        </div>

    );
    return (
        <div className="sticky top-0 z-50 backdrop-blur-md bg-opacity-50 border-b">
            <div className="navbar container mx-auto px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
                    <a className="btn btn-ghost text-xl">Crowd Funding</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end gap-3">
                <NavLink to="/user-login" className="text-sm md:text-lg btn px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-600 hover:to-indigo-600 rounded-lg hover:text-white transform transition duration-300 font-semibold">Login</NavLink>
                    <a className="btn">Register</a>
                </div>
            </div>
        </div>

    );
};

export default Navbar;