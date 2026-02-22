import ProductPoster from "../ProductPoster";
import ProductInfo from "./components/ProductInfo";
import Header from "./components/Header";

import style from "./style.module.scss";
import Footer from "./components/Footer";
import Link from "next/link";

const ProductCard = ({ product }) => {
    const {
        _id,
        poster,
        slug,
        title,
        store_logo,
        store_name,
        price,
        sales,
        like_count,
        description,
    } = product;
    return (
        <div className={style["product-card"]}>
            <Header
                store_name={store_name}
                store_logo={store_logo}
                slug={slug}
            />
            <Link href={`product/${slug}/`}>
                <ProductPoster image={poster} alt={title} />
            </Link>
            <ProductInfo
                title={title}
                description={description}
                price={price}
            />
            <Footer slug={slug} />
        </div>
    );
};

export default ProductCard;
