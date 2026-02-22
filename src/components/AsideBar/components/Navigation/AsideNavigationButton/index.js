"use client";

import Link from "next/link";

import style from "./style.module.scss";

import Image from "next/image";
import { usePathname } from "next/navigation";

const AsideNavigationButton = (props) => {
    const { to, icon, icon_active, title } = props;

    const url_checker = usePathname() === to;

    const main_style = `${style["aside-link"]} `;
    const style_class = main_style + (url_checker ? `${style["aside-link-active"]}` : "");

    return (
        <Link className={style_class} href={to}>
            <Image src={url_checker ? icon_active : icon} alt="" height={24} />
            <span>{title}</span>
        </Link>
    );
};

export default AsideNavigationButton;
