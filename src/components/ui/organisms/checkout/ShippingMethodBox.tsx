'use client';

import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import TomanIcon from '@/components/icons/TomanIcon';
import cn from '@/config/utilities/cn';
import { ShippingMethod } from '@/models/shipping.model';
import { useSessionStore, useUserPreferencesStore } from '@/state';
import { useEffect, useRef, useState } from 'react';

interface ShippingMethodBoxProps {
    selectedShipping: ShippingMethod | null;
    onSelect: (method: ShippingMethod | null) => void;
    isLargePackage: boolean;
}

function ShippingMethodBox({ selectedShipping, onSelect, isLargePackage }: ShippingMethodBoxProps) {
    const [methods, setMethods] = useState<ShippingMethod[]>([]);
    const [loading, setLoading] = useState(true);
    const activeAddress = useUserPreferencesStore((s) => s.activeAddress);
    const firstAddress = useSessionStore((s) => s.session.profile?.addresses?.[0]);
    const address = activeAddress || firstAddress;
    const province = address?.province ?? '';
    const city = address?.city ?? '';

    // latest selection/handler without refetching every time they change
    const selection = useRef({ selectedShipping, onSelect });
    selection.current = { selectedShipping, onSelect };

    // The server prices every method (رایگان / پس کرایه / پولی) for the destination,
    // with the same rule it applies when the order is registered.
    useEffect(() => {
        let stale = false;

        const fetchShipping = async () => {
            let available: ShippingMethod[] = [];
            try {
                const res = await fetcher(ApiKeys.GET_SHIPPING_METHODS({ province, city, freight: isLargePackage }), 'web', 'GET');
                available = (res?.data?.shipping ?? []).filter((m: ShippingMethod) => m.is_available);
            } catch (error) {
                console.error(error);
            }
            if (stale) return;

            setMethods(available);
            setLoading(false);

            // a new address can change the selected method's price or drop it
            const { selectedShipping, onSelect } = selection.current;
            if (selectedShipping) onSelect(available.find((m) => m.id === selectedShipping.id) ?? null);
        };

        fetchShipping();
        return () => {
            stale = true;
        };
    }, [province, city, isLargePackage]);

    const formatPrice = (price: number) => {
        return price.toLocaleString('fa-IR');
    };

    if (loading) {
        return (
            <div className='rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-5'>
                <span className='text-sm text-gray-400'>در حال بارگذاری روش‌های ارسال...</span>
            </div>
        );
    }

    if (methods.length === 0) {
        return (
            <div className='rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-5'>
                <span className='text-sm text-gray-500'>برای این آدرس روش ارسالی یافت نشد</span>
            </div>
        );
    }

    return (
        <div className='rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-5'>
            <h3 className='mb-4 text-sm font-bold text-gray-800'>انتخاب روش ارسال</h3>

            <div className='flex flex-col gap-3'>
                {methods.map((method) => {
                    const isSelected = selectedShipping?.id === method.id;

                    return (
                        <label
                            key={method.id}
                            className={cn(
                                'flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors',
                                'has-[:focus-visible]:ring-primary-200 has-[:focus-visible]:ring-2',
                                isSelected
                                    ? 'border-primary-500 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-200 hover:bg-gray-50'
                            )}
                        >
                            <input
                                type='radio'
                                name='shipping_method'
                                checked={isSelected}
                                onChange={() => onSelect(method)}
                                className='accent-primary-600 mt-1 h-4 w-4 shrink-0 outline-none'
                            />

                            <div className='min-w-0 flex-1'>
                                <div className='flex min-h-6 items-center justify-between gap-3'>
                                    <span className='text-sm leading-6 font-semibold text-gray-800'>{method.name.trim()}</span>

                                    {method.pricing === 'post_pay' ? (
                                        <span className='shrink-0 rounded-md bg-amber-100 px-2 text-xs leading-6 font-medium whitespace-nowrap text-amber-800'>
                                            پس کرایه
                                        </span>
                                    ) : method.pricing === 'free' ? (
                                        <span className='shrink-0 rounded-md bg-emerald-100 px-2 text-xs leading-6 font-medium whitespace-nowrap text-emerald-800'>
                                            رایگان
                                        </span>
                                    ) : (
                                        <span className='flex shrink-0 items-center text-sm font-semibold whitespace-nowrap text-gray-800'>
                                            {formatPrice(method.payable_cost)}
                                            <TomanIcon className='mr-1.5' />
                                        </span>
                                    )}
                                </div>

                                {method.description && (
                                    <p className='mt-1 text-xs leading-5 text-gray-500'>{method.description}</p>
                                )}
                            </div>
                        </label>
                    );
                })}
            </div>
        </div>
    );
}

export default ShippingMethodBox;
