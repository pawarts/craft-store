export const priceFormatter = (price) => {
    return new Intl.NumberFormat("uk-UA", {
        style: "currency",
        /* signDisplay: "exceptZero", */
        currency: "UAH",
    }).format(price);
};
