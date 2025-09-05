import React, { useState, useRef } from "react";
import { Search, ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // for mobile
  const [hoveredItem, setHoveredItem] = useState(null); // for desktop hover
  const timeoutRef = useRef(null);

  const listArray = [
    { title: "HOME", dropdown: ["Intro", "Highlights", "News"] },
    { title: "ABOUT US", dropdown: ["Our Team", "Mission", "Vision"] },
    { title: "CAMPAIGN", dropdown: ["Events", "Volunteers", "Donations"] },
    { title: "PAGES", dropdown: ["FAQ", "Gallery", "Testimonials"] },
    { title: "BLOG", dropdown: ["Latest Posts", "Categories", "Tags"] },
    { title: "CONTACT", dropdown: ["Email", "Phone", "Location"] },
  ];

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const toggleDropdown = (title) => {
    setOpenDropdown(openDropdown === title ? null : title);
  };

  // desktop hover logic with delay
  const handleMouseEnter = (title) => {
    clearTimeout(timeoutRef.current);
    setHoveredItem(title);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
    }, 300); // 300ms delay before closing
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-lg bg-gradient-to-tr from-orange-500 to-red-600 grid place-content-center shadow-lg shadow-orange-500/20">
            <span className="h-3 w-3 bg-white/90 rounded-sm rotate-45"></span>
          </span>
          <span className="font-semibold tracking-wide text-white">
            POLITIAN
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9 text-sm text-white/80">
          {listArray.map((menu) => (
            <div
              key={menu.title}
              className="relative"
              onMouseEnter={() => handleMouseEnter(menu.title)}
              onMouseLeave={handleMouseLeave}
            >
              {/* Main nav link */}
              <a
                href={`#${menu.title.toLowerCase().replace(" ", "")}`}
                className="hover:text-white flex items-center gap-1"
              >
                {menu.title}
              </a>

              {/* Dropdown - Desktop */}
              {hoveredItem === menu.title && (
                <ul
                  className="absolute left-0 top-full mt-2 w-44 z-50 rounded-lg bg-gray-900 text-white shadow-lg
                             opacity-100 translate-y-0 transition-all duration-200 ease-out"
                >
                  {menu.dropdown.map((subItem, idx) => (
                    <li
                      key={idx}
                      className="px-4 py-2 hover:bg-gray-800 cursor-pointer transition-colors"
                    >
                      {subItem}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Search Btn */}
          <button
            aria-label="Search"
            className="p-2 rounded-md hover:bg-white/10"
          >
            <Search size={18} />
          </button>

          {/* Donate Btn */}
          <a
            href="#donate"
            className="ml-2 inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium bg-gradient-to-tr from-orange-500 to-red-600 shadow-md shadow-orange-500/30 text-white"
          >
            DONATE NOW <ArrowUpRight size={18} className="-mr-1" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-white/10 text-white"
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden px-4 pb-4">
          <nav className="flex flex-col gap-2 text-sm text-white/80">
            {listArray.map((menu) => (
              <div key={menu.title}>
                {/* Mobile Nav Item */}
                <button
                  className="w-full flex justify-between items-center py-2 hover:text-white"
                  onClick={() => toggleDropdown(menu.title)}
                >
                  {menu.title}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      openDropdown === menu.title ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Mobile Dropdown */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openDropdown === menu.title
                      ? "max-h-40 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="ml-4 mt-1 space-y-1 text-gray-300 text-sm">
                    {menu.dropdown.map((subItem, idx) => (
                      <li
                        key={idx}
                        className="hover:text-white cursor-pointer py-1 transition-colors"
                      >
                        {subItem}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Search Btn */}
            <button
              aria-label="Search"
              className="p-2 rounded-md hover:bg-white/10 self-start mt-3"
            >
              <Search size={18} />
            </button>

            {/* Donate Btn */}
            <a
              href="#donate"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium bg-gradient-to-tr from-orange-500 to-red-600 shadow-md shadow-orange-500/30 text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              DONATE NOW <ArrowUpRight size={18} className="-mr-1" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
