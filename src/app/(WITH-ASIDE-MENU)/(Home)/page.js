import ProductCard from "@/components/ProductCard";
import style from "./stlye.module.scss";

import { getServerSession } from "next-auth";

const Page = () => {
    const products = [
        {
            _id: "1",
            poster: "https://f003.backblazeb2.com/file/CraftStoreImage/blyaaa/zayebalo/1755634217695.webp",
            slug: "product-1",
            title: "Product 1",
            store_name: "Store 1",
            store_logo:
                "https://f003.backblazeb2.com/file/CraftStoreImage/images/store/images+(1).jpg",
            price: 30.210235,
            sales: 100,
            like_count: 50,
            description: "This is a sample product.",
        },
        {
            _id: "1",
            poster: "https://f003.backblazeb2.com/file/CraftStoreImage/blyaaa/zayebalo/1755634217695.webp",
            slug: "product-1",
            title: "Product 1",
            store_name: "Store 1",
            store_logo:
                "https://f003.backblazeb2.com/file/CraftStoreImage/images/store/images+(1).jpg",
            price: 29.99,
            sales: 100,
            like_count: 50,
            description: "This is a sample product.",
        },
        {
            _id: "1",
            poster: "https://f003.backblazeb2.com/file/CraftStoreImage/blyaaa/zayebalo/1755634217695.webp",
            slug: "product-1",
            title: "Product 1",
            store_name: "Store 1",
            store_logo:
                "https://f003.backblazeb2.com/file/CraftStoreImage/images/store/images+(1).jpg",
            price: 29.99,
            sales: 100,
            like_count: 50,
            description: "This is a sample product.",
        },
    ];

    const product = products.map((product, index) => (
        <div key={index}>
            <ProductCard product={product} />
        </div>
    ));

    return <div className={style["main-page"]}>{product}</div>;
};

export default Page;
