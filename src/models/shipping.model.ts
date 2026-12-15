export interface ShippingMethod {
    id: string;
    name: string;
    description: string;
    /** هزینه‌ی پایه؛ مبلغی که واقعاً گرفته می‌شود `payable_cost` است */
    cost: number;
    is_active: boolean;
    /** برای این مقصد و سبد قابل انتخاب است */
    is_available: boolean;
    pricing: 'free' | 'post_pay' | 'paid';
    /** مبلغی که به پرداخت آنلاین اضافه می‌شود */
    payable_cost: number;
}
