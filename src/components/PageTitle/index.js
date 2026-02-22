"use client";

import { usePathname } from "next/navigation";

import style from "./style.module.scss";
import { getPageTitle } from "./utils/getPageTitle";

const PageTitle = () => {
    const pathname = usePathname();

    return <h1 className={style["title"]}>{getPageTitle(pathname.split("/")[1])}</h1>;
};

export default PageTitle;
