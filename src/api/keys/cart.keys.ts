const cartKeys = {
    GET_ACTIVE_CART: '/cart/get-active',
    ADD_ITEM: '/cart/add-item',
    REMOVE_ITEM: '/cart/remove-item',
    CALC_CART: '/cart/calc-cart',
    REGISTER_ORDER: '/order/register',
    GET_SHIPPING_METHODS: ({ province, city, freight }: { province: string; city: string; freight: boolean }) =>
        `/shipping/storefront?${new URLSearchParams({ province, city, freight: String(freight) })}`,
    START_PAYMENT: '/payment/storefront/start',
    VERIFY_PAYMENT: '/payment/storefront/verify',
    GET_ALL_ORDERS: '/order/storefront/all'
};

export default cartKeys;
