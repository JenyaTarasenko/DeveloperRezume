import React, { useState } from "react";
import { X, Menu } from "lucide-react"; // иконки npm install lucide-react
import logo from "../../assets/image/myLogo.svg";
import { HashLink } from 'react-router-hash-link'; // библиотека 
import { Link, useLocation } from "react-router-dom";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);  
  const location = useLocation(); // Получаем текущий путь для проверки ховер меню

  // функция для прверки пути и ховера меню
  const isActiveLink =(path)=>{
      // для главной
    if (path === "/" && location.pathname === "/" && !location.hash) return true;

      // пункт скилы
    if (path === "/#skills" && location.pathname === "/" && !location.hash === "#skills") return true;

    // пункт проекты
    if (path === "/#projects" && location.pathname === "/" && !location.hash === "#projects") return true;
    
    return false;
  }

  // Функция для получения класса активной ссылки
  const getLinkClass = (path) => {
  const baseClass = "hover:text-red-500 transition-colors duration-200";
  const activeClass = "text-red-500 font-medium"; // Стиль для активной ссылки

    return isActiveLink(path) 
    ? `${baseClass} ${activeClass}`
    : baseClass;
  };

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
          <li><Link to="/"  className={getLinkClass("/")}>Home</Link></li>
          {/* плавный скролл */}
          <HashLink smooth to="/#skills" className={getLinkClass("/#skills")}>
            Skills
          </HashLink>

            {/* плавный скролл */}
          <HashLink smooth to="/#projects" className={getLinkClass("/#projects")}>
            Projects
          </HashLink>

          <HashLink smooth to="/#social" className={getLinkClass("/#social")}>
            Social
          </HashLink>
         
          {/* <li><Link to="/register">Register</Link></li>
          <li><Link to="/Login">Login</Link></li> */}
        </ul>
        <ul className="hidden md:flex flex-row items-center justify-center tracking-widest  gap-2 pr-5 font-jost uppercase text-xs font-light">
            <li><Link to="/register" className={getLinkClass("/register")}>Register</Link></li>
              |
            <li><Link to="/login" className={getLinkClass("/login")}>Login</Link></li>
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
          <li><Link to="/">Home</Link></li>
          <HashLink smooth to="/#skills" className={getLinkClass("/#skills")}>
            Skills
          </HashLink>
          <HashLink smooth to="/#projects" className={getLinkClass("/#projects")}>
            Projects
          </HashLink>
          <HashLink smooth to="/#social" className={getLinkClass("/#social")}>
            Social
          </HashLink>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/Login">Login</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
