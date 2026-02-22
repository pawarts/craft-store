import Image from "next/image";

import style from "./style.module.scss";

const ProductPoster = ({ image, alt }) => {
    const size = 570;

    return (
        <Image
            className={style["product-poster"]}
            src={image}
            alt={alt}
            loading="eager"
            width={size}
            height={size}
        />
    );
};
export default ProductPoster;
