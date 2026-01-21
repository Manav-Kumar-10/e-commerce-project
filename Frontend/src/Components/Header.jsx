import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <nav className="flex flex-row justify-between w-full h-10 bg-slate-900">
        <div className="text-4xl text-amber-600 pl-6 font-bold">LOGO</div>
        <ul className="flex flex-row text-xl font-thin text-white tracking-wider capitalize gap-x-12 pr-6 pt-1">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? "text-amber-600" : "text-white"
                }  hover:text-amber-600`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `${
                  isActive ? "text-amber-600" : "text-white"
                } hover:text-amber-600 `
              }
            >
              cart
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/check-out"
              className={({ isActive }) =>
                `${
                  isActive ? "text-amber-600" : "text-white"
                }  hover:text-amber-600`
              }
            >
              checkout
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/input-form"
              className={({ isActive }) =>
                `${
                  isActive ? "text-amber-600" : "text-white"
                }  hover:text-amber-600`
              }
            >
              Add Product
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
