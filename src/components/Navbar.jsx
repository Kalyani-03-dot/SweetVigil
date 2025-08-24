import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-center items-center bg-white px-16 py-3 text-[rgb(130,45,127)] font-mullish shadow-md">
      <div className="flex items-center gap-10 w-full justify-between">
        <div className="flex items-center text-4xl font-bold">
          <img
            src="/Caring_bear.png"
            alt="Sweetvigil Logo"
            className="w-16 h-16 mr-4 rounded-lg border-2 border-[rgb(130,45,127)]"
          />
          <span>Sweetvigil</span>
        </div>
        <ul className="flex gap-8 text-lg">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/About" },
            { name: "Dashboard", path: "/Dashboard" },
            { name: "Blogs", path: "/Blogs" },
            { name: "Contact Us", path: "/ContactUs" }
          ].map((link) => (
            <li key={link.name} className="relative group cursor-pointer">
              <Link to={link.path} className="transition-all duration-200 pb-2 group-hover:animate-pulse">
                {link.name}
              </Link>
              <div className="absolute bottom-[-5px] left-0 w-full h-[1px] bg-[rgb(130,45,127)] hidden group-hover:block transition-all duration-200"></div>
            </li>
          ))}
        </ul>
        <div className="bg-[rgb(130,45,127)] px-4 py-2 rounded-md cursor-pointer transition-all duration-200 hover:bg-[rgb(189,95,186)]">
          <Link to="/login" className="text-white font-bold">
            Try Now
          </Link>

        </div>
      </div>
    </nav>
  );
};


export default Navbar;
