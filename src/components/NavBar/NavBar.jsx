import React, { useState } from "react";
import { X, Menu } from "lucide-react"; // иконки npm install lucide-react
import { Link } from "react-router-dom";
import logo from "../../assets/image/myLogo.svg";
import { HashLink } from "react-router-hash-link";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);  

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 text-white py-5 backdrop-blur-xl bg-black/30 border-b border-white shadow-2xl ">
      <div className="flex items-center justify-between relative bg-transparent">
        {/* Лого слева */}
        <div className="logo-menu px-5">
          <Link to="/">
            <img src={logo} alt="Logo" className="w-[30px]"/>
          </Link>
        </div>

        {/* Центр меню */}
        <ul className="hidden md:flex gap-10 text-xs font-light tracking-widest absolute left-1/2 transform -translate-x-1/2 font-jost uppercase">
          <li><Link to="/">About</Link></li>
          <li><Link to="/">Skills</Link></li>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/Login">Login</Link></li>
          {isOpen && <Modal onClose={() => setIsOpen(false)} />}
        </ul>

        {/* Бургер справа (mobile) */}
        <div className="md:hidden flex items-center justify-center px-5">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-gray-700 hover:text-red-500 transition-colors duration-200"
          >
            {isOpen ? <X size={40} /> : <Menu size={40} />}
          </button>
        </div>
      </div>

      {/* Меню на mobile */}
      {isOpen  && (
        <ul className="md:hidden flex flex-col mt-10 gap-10 text-base font-light items-center">
            <li><Link to="/">About</Link></li>
            <li><Link to="skill/">Skills</Link></li>
            <li><Link to="registration/">Skills</Link></li>
            <li><Link to="comntact/">Contact</Link></li>
           
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
