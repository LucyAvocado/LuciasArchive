import React from "react";
import Image from "next/image";
import Link from "next/link";
import Dropdown from "./Dropdown";

export interface MenuItem {
    title: string;
    route?: string;
    children?: MenuItem[];
}

const menuItems: MenuItem[] = [
    {
        title: "Home",
        route: "/",
    },
    {
        title: "Engineering",
        route: "/engineering",
    },
        {
        title: "Art",
        route: "/art",
    },
        {
        title: "Design",
        route: "/design",
    },
        {
        title: "Dance",
        route: "/dance",
    },

];

export default function Header() {
    return (
        <header className="flex gap-10 items-center bg-zinc-800 py-4 px-2">
            <Link href="https://luciasarchive.ca" target="_blank">
                <Image src="/profileimage.png" width={200} height={20} alt="logo" />
            </Link>
            <div className="flex gap-8 items-center text-white">
                {menuItems.map((item) => {
                    return item.hasOwnProperty("children") ? (
                        <Dropdown item={item} />
                    ) : (
                        <Link className="hover:text-blue-500" href={item?.route || ""}>
                            {item.title}
                        </Link>
                    );
                })}
            </div>
        </header>
    );
}

// Reference: https://medium.com/designly/easy-dropdown-menus-with-next-js-and-tailwind-css-6ff4989ada5b