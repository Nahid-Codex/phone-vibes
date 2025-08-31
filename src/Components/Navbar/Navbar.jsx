import { NavLink } from "react-router";
import "./nav.css";
import { IoMdCart } from "react-icons/io";
import { MdBookmarkAdd } from "react-icons/md";
import { useContext } from "react";
import { CartContext } from "../../Provider/Contexts";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  console.log(cart);
  return (
    <div className="shadow-sm">
      <div
        className="navbar p-0 bg-base-100  
        max-w-screen-2xl mx-auto px-8 md:px-12 lg:px-16"
      >
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink to="/">Home</NavLink>
              <NavLink to="/about">about</NavLink>
              <NavLink to="/about">
                <IoMdCart size={20} />
              </NavLink>
              <NavLink to="/favorite">
                <MdBookmarkAdd size={20} />
              </NavLink>
            </ul>
          </div>
          <a className="font-semibold text-xl cursor-pointer">Phone Vibes</a>
        </div>
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">about</NavLink>
            </li>
            <li className="relative">
              <NavLink to="/about">
                <IoMdCart size={20} />
              </NavLink>{" "}
              <p className="absolute -top-2 -right-2">{cart.length}</p>
            </li>
            <li>
              {" "}
              <NavLink to="/favorite">
                <MdBookmarkAdd size={20} />
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    // <div className="navbar bg-base-100 shadow-sm">
    //     <div className="flex-1">
    //         <a className="btn btn-ghost text-xl">Phone Vibes</a>
    //     </div>
    //     <div className="flex gap-4">
    //         <NavLink to='/'>Home</NavLink>
    //         <NavLink to='/about'>about</NavLink>

    //     </div>
    // </div>
  );
};

export default Navbar;
