"use client";

import style from "./style.module.scss";

import Link from "next/link";
import { getBottomText } from "./GetBottomText";
import { usePathname } from "next/navigation";

const BottomText = (props) => {
    const pathname = usePathname();
    const page = pathname.split("/")[1];
    const content = getBottomText(page);

    console.log(content);

    return (
        <div>
            {content.title}
            <Link
                className={style["bottom-text-link"]}
                href={content.link.href}>
                {" "}
                {content.link.title}
            </Link>
        </div>
    );
};

export default BottomText;
