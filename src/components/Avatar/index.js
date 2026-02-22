"use client";

import Image from "next/image";
import style from "./style.module.scss";

const Avatar = ({ image, alt, size }) => {

    const imgSize = size || 90;

    return (
        <Image
            className={style["avatar"]}
            src={image}
            alt={alt}
            loading="eager"
            height={imgSize}
            width={imgSize}
        />
    );
};

export default Avatar;
