import Price from "@/components/Price";

import style from "./style.module.scss"

const ProductInfo = ({ title, description, price }) => {
    return (
        <div className={style["product-info"]}>
            <div className={style["product-info__header"]}>
                <p>{title}</p>
                <Price price={price} />
            </div>
            <p>{description}</p>
        </div>
    );
};

export default ProductInfo;
