import Image from "next/image";
import Link from "next/link";
import { CiLogout } from "react-icons/ci";
import { SidebarItem } from "./SidebarItem";
import { IoCalendarOutline, IoCheckboxOutline, IoCheckmarkDone, IoListOutline } from "react-icons/io5";

const items = [
  {
    href: "/dashboard",
    icon: <IoCalendarOutline size={30} />,
    label: "Dashboard",
  },
  {
    href: "/dashboard/rest-todos",
    icon: <IoCheckboxOutline size={30} />,
    label: "Rest TODOs",
  },
  {
    href: "/dashboard/server-todos",
    icon: <IoListOutline size={30} />,
    label: "Server Actions",
  },
];

export const Sidebar = () => {
  return (
    <aside className="ml-[-100%] fixed z-10 top-0 pb-3 px-6 w-full flex flex-col justify-between h-screen border-r bg-white transition duration-300 md:w-4/12 lg:ml-0 lg:w-[25%] xl:w-[20%] 2xl:w-[15%]">
      <div>
        <div className="-mx-6 px-6 py-4">
          <Link href="#" title="home" className="text-indigo-600 flex items-center space-x-4 text-2xl font-bold">
            <IoCheckmarkDone size={40} className="text-indigo-600 m-1" /> <span className="pt-2">ToDos</span>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <Image
            src="/user-avatar.png"
            width={150}
            height={150}
            loading="eager"
            alt="user avatar"
            className="w-10 h-10 m-auto rounded-full object-cover lg:w-28 lg:h-28"
          />

          <h5 className="hidden mt-4 text-xl font-semibold text-gray-600 lg:block">
            Cynthia J. Watts
          </h5>
          <span className="hidden text-gray-400 lg:block">Admin</span>
        </div>

        <ul className="space-y-2 tracking-wide mt-8">
          {items.map((item) => (
            <SidebarItem key={item.href} {...item} />
          ))}
        </ul>

      </div>

      <div className="px-6 -mx-6 pt-4 flex justify-between items-center border-t">
        <button className="px-4 py-3 flex items-center space-x-4 rounded-md text-gray-600 group">
          <CiLogout />
          <span className="group-hover:text-gray-700">Logout</span>
        </button>
      </div>
    </aside>
  );
};
