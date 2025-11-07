import { LogInIcon, MenuSquare, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="bg-linear-to-br from-midnight via-purple to-gray-950 text-white mt-2 nav shadow-xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-white font-bold text-2xl">Matchme.</h1>
          </div>

          <div>
            <ul className="hidden md:flex md:items-center gap-8 font-medium text-white">
              <li className="hover:text-purple cursor-pointer transition">
                Home
              </li>
              <li className="hover:text-purple cursor-pointer transition">
                Courses
              </li>
              <li className="hover:text-purple cursor-pointer transition">
                <button className="flex gap-2 bg-indigo text-white  rounded-lg hover:bg-purple transition btn">
                  <LogInIcon />
                  Login
                </button>
              </li>
            </ul>
          </div>

          {/* Mobile nav */}
          <div className="md:hidden">
            {isOpen ? (
              <div className="relative">
                <button onClick={() => setIsOpen((prev) => !prev)}>
                  <X className="w-8 h-8 text-white cursor-pointer" />
                </button>

                <div className="absolute right-2 top-14 bg-white/85 rounded-lg p-6 shadow-lg w-40 mobile-nav-padding">
                  <ul className="md:hidden flex flex-col items-left gap-4 font-medium text-midnight">
                    <li className="hover:text-purple cursor-pointer transition">
                      Home
                    </li>
                    <li className="hover:text-purple cursor-pointer transition">
                      Courses
                    </li>
                    <li className="hover:text-purple cursor-pointer transition">
                      <button className="flex gap-2 bg-indigo text-white  rounded-lg hover:bg-purple transition btn">
                        <LogInIcon />
                        Login
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <button onClick={() => setIsOpen((prev) => !prev)} className="">
                <MenuSquare className="w-8 h-8 text-white cursor-pointer" />
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
