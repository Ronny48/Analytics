import Logo from "../../assets/Group2.png";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  SignalFull02Icon,
  Briefcase01Icon,
  User03Icon,
  CalendarCheckOut01Icon,
  Settings01Icon,
  InformationCircleIcon,
  BubbleChatIcon,
  LogoutSquare01Icon,
} from "@hugeicons/core-free-icons";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  return (
    <>
      <div className="h-dvh w-60 bg-[#0F123F] rounded-r-lg p-4 sticky top-0">
        <div className="pt-6 pl-6">
          <img src={Logo} alt="rast" />
        </div>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-10 pl-6 transition-colors
    ${isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"}`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={SignalFull02Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />

              <span>Overview</span>

              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-5 pl-6 transition-colors ${
              isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={Briefcase01Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />
              <span>Products</span>
              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-5 pl-6 transition-colors ${
              isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={User03Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />
              <span>Orders</span>
              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/checkout"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-5 pl-6 transition-colors ${
              isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={CalendarCheckOut01Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />
              <div className="flex justify-between w-full items-center">
                <span>Checkout</span>
                <div className="w-4 h-4 bg-[#FE981E] text-black text-xs rounded-full flex items-center justify-center">
                  2
                </div>
              </div>
              <span
                className={`
          relative right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-5 pl-6 transition-colors ${
              isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={Settings01Icon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />
              <span>Settings</span>
              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/help"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-40 pl-6 transition-colors
    ${isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"}`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={InformationCircleIcon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />

              <span>Help Center</span>

              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `relative flex items-center gap-2 mt-5 pl-6 transition-colors ${
              isActive ? "text-[#FE981E]" : "text-[#67698E] hover:text-white"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <HugeiconsIcon
                icon={BubbleChatIcon}
                size={24}
                color="currentColor"
                strokeWidth={1.5}
              />
              <span>Contact Us</span>
              <span
                className={`
          absolute right-0 w-1 bg-[#FE981E] rounded-l-md
          transition-all duration-200
          ${isActive ? "h-6 opacity-100" : "h-0 opacity-0"}
        `}
              />
            </>
          )}
        </NavLink>

        <NavLink
          to="/logout"
          className="relative flex items-center gap-2 mt-5 pl-6 transition-colors  text-[#FE981E]"
        >
          <HugeiconsIcon
            icon={LogoutSquare01Icon}
            size={24}
            color="currentColor"
            strokeWidth={1.5}
          />
          <span>LogOut</span>
        </NavLink>
      </div>
    </>
  );
};

export default SideBar;
