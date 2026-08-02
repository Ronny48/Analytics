import Pic from "../../assets/Ron.jpg";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Notification01Icon } from "@hugeicons/core-free-icons";

const Navbar = () => {
  const name = "Anthony";
  return (
    <>
      <div className="p-4 mt-2 flex flex-1 justify-between items-center">
        <div className="text-lg font-bold">Welcome Back, {name}</div>
        <div className="flex gap-4 items-center">
          <HugeiconsIcon
            icon={Search01Icon}
            size={24}
            color="currentColor"
            strokeWidth={1.5}
          />
          <HugeiconsIcon
            icon={Notification01Icon}
            size={24}
            color="currentColor"
            strokeWidth={1.5}
          />
          <div className="flex gap-1.5 items-center">
            <div className="h-8 w-8 rounded-full border-red-600 border">
              <img src={Pic} alt="ret" className="rounded-full size-7.5" />
            </div>
            <span className="text-lg font-mono">{name}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
