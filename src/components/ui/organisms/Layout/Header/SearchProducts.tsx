'use client';
import ClockIcon from '@/components/icons/RepairIcon/ClockIcon';
import SearchIcon from '@/components/icons/SearchIcon';
import useDebounce from '@/hooks/useDebounce';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

interface SearchProduct {
    id: string;
    name: string;
    slug: string;
    gallery: { url: string; is_primary: boolean }[];
    rating: number;
    is_published: boolean;
    is_second_hand: boolean;
}

interface SearchArticle {
    id: string;
    title: string;
    slug: string;
    media_url: string;
    alt: string;
}

interface SearchResults {
    products: SearchProduct[];
    articles: SearchArticle[];
}

const LS_KEY = 'search_history';
const MAX_HISTORY = 10;

const getHistory = (): string[] => {
    try {
        return JSON.parse(localStorage.getItem(LS_KEY) ?? '[]');
    } catch {
        return [];
    }
};

const saveToHistory = (term: string) => {
    const prev = getHistory().filter((h) => h !== term);
    localStorage.setItem(LS_KEY, JSON.stringify([term, ...prev].slice(0, MAX_HISTORY)));
};

const Thumb = ({ src, alt, round = false }: { src?: string; alt: string; round?: boolean }) => {
    const [failed, setFailed] = useState(false);
    const box = `h-12 w-12 shrink-0 overflow-hidden border border-gray-100 bg-gray-50 ${round ? 'rounded-full' : 'rounded-xl'}`;
    if (!src || failed) {
        return (
            <span aria-hidden className={`${box} flex items-center justify-center text-gray-300`}>
                <SearchIcon className='h-4 w-4' />
            </span>
        );
    }
    return (
        <span className={box}>
            <Image
                src={src}
                alt={alt}
                width={48}
                height={48}
                unoptimized
                onError={() => setFailed(true)}
                className='h-full w-full object-cover'
            />
        </span>
    );
};

const SectionTitle = ({ children, count }: { children: React.ReactNode; count: number }) => (
    <div className='flex items-center gap-2 px-3 pt-3 pb-1'>
        <span className='text-xs font-semibold text-gray-500'>{children}</span>
        <span className='bg-primary-50 text-primary-600 rounded-full px-2 text-[11px] leading-5 font-medium'>
            {count.toLocaleString('fa-IR')}
        </span>
    </div>
);

const rowClass = (active: boolean) =>
    `flex min-h-[56px] items-center gap-3 rounded-xl px-3 py-2 transition-colors ${
        active ? 'bg-primary-50' : 'hover:bg-gray-50'
    }`;

const SearchProducts = () => {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [results, setResults] = useState<SearchResults | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [history, setHistory] = useState<string[]>([]);
    const [activeIdx, setActiveIdx] = useState(-1);
    const debouncedValue = useDebounce(searchTerm, 500);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    useEffect(() => {
        if (!debouncedValue) {
            setResults(null);
            return;
        }

        const fetchSearch = async () => {
            setIsLoading(true);
            try {
                const url = `${process.env.NEXT_PUBLIC_API_URL}/search/storefront?search=${encodeURIComponent(debouncedValue)}`;
                const res = await fetch(url);
                const data = await res.json();
                if (data.success) {
                    setResults(data.data);
                    const hasAny = (data.data.products?.length ?? 0) > 0 || (data.data.articles?.length ?? 0) > 0;
                    if (hasAny) {
                        saveToHistory(debouncedValue);
                        setHistory(getHistory());
                    }
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchSearch();
        setActiveIdx(-1);
    }, [debouncedValue]);

    const removeHistoryItem = (term: string) => {
        const updated = getHistory().filter((h) => h !== term);
        localStorage.setItem(LS_KEY, JSON.stringify(updated));
        setHistory(updated);
    };

    const clearHistory = () => {
        localStorage.removeItem(LS_KEY);
        setHistory([]);
    };

    const products = useMemo(() => (results?.products ?? []).slice(0, 5), [results]);
    const articles = useMemo(() => (results?.articles ?? []).slice(0, 4), [results]);
    const links = useMemo(
        () => [...products.map((p) => `/product/${p.slug}`), ...articles.map((a) => `/blog/${a.slug}`)],
        [products, articles]
    );
    const hasResults = links.length > 0;
    const showDefault = isFocused && !searchTerm;
    const showResults = isFocused && !!searchTerm;
    const showPanel = showDefault || showResults;

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Escape') {
            setIsFocused(false);
            inputRef.current?.blur();
        } else if (e.key === 'ArrowDown' && links.length) {
            e.preventDefault();
            setActiveIdx((i) => (i + 1) % links.length);
        } else if (e.key === 'ArrowUp' && links.length) {
            e.preventDefault();
            setActiveIdx((i) => (i <= 0 ? links.length - 1 : i - 1));
        } else if (e.key === 'Enter' && activeIdx >= 0 && links[activeIdx]) {
            e.preventDefault();
            setIsFocused(false);
            router.push(links[activeIdx]);
        }
    };

    return (
        <div className='relative w-full min-w-0 max-w-[716px] grow'>
            <div className='relative flex items-center'>
                <SearchIcon
                    className={`pointer-events-none absolute right-4 h-[16px] w-[16px] transition-colors ${
                        isFocused ? 'text-primary-600' : 'text-gray-500'
                    }`}
                />
                <input
                    ref={inputRef}
                    type='text'
                    role='combobox'
                    aria-expanded={showPanel}
                    aria-controls='header-search-panel'
                    aria-autocomplete='list'
                    aria-label='جستجو در استیو موبایل'
                    autoComplete='off'
                    enterKeyHint='search'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                    onKeyDown={onKeyDown}
                    placeholder='جستجوی محصول، برند یا مقاله...'
                    className='focus:border-primary-500 focus:ring-primary-100 h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 pr-11 pl-11 text-sm text-gray-800 transition-all placeholder:text-gray-500 focus:bg-white focus:ring-4 focus:outline-none'
                />
                {searchTerm && (
                    <button
                        type='button'
                        aria-label='پاک کردن جستجو'
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                            setSearchTerm('');
                            inputRef.current?.focus();
                        }}
                        className='absolute left-2 flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800'
                    >
                        <svg width='14' height='14' viewBox='0 0 14 14' fill='none' aria-hidden>
                            <path d='M2 2l10 10M12 2L2 12' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
                        </svg>
                    </button>
                )}
            </div>

            {showPanel && (
                <div
                    id='header-search-panel'
                    role='listbox'
                    onMouseDown={(e) => e.preventDefault()}
                    className='absolute top-[calc(100%+8px)] right-0 left-0 z-[99] max-h-[min(70vh,520px)] overflow-y-auto overscroll-contain rounded-2xl border border-gray-100 bg-white p-2 shadow-[0_12px_40px_-8px_rgba(31,41,55,0.22)]'
                >
                    {showDefault &&
                        (history.length > 0 ? (
                            <div className='p-1'>
                                <div className='mb-2 flex items-center justify-between px-2'>
                                    <div className='flex items-center gap-1.5 text-gray-600'>
                                        <ClockIcon className='h-4 w-4 scale-90 text-gray-500' fill='none' />
                                        <span className='text-xs font-semibold'>جستجوهای اخیر</span>
                                    </div>
                                    <button
                                        type='button'
                                        onClick={clearHistory}
                                        className='text-secondary-500 hover:text-secondary-600 text-xs'
                                    >
                                        پاک کردن همه
                                    </button>
                                </div>
                                <div className='flex flex-wrap gap-2 px-1 pb-1'>
                                    {history.map((term) => (
                                        <div
                                            key={term}
                                            className='hover:border-primary-200 flex items-center rounded-full border border-gray-200 bg-gray-50 transition-colors'
                                        >
                                            <button
                                                type='button'
                                                onClick={() => setSearchTerm(term)}
                                                className='py-1.5 pr-3 pl-1 text-xs text-gray-700'
                                            >
                                                {term}
                                            </button>
                                            <button
                                                type='button'
                                                aria-label={`حذف «${term}» از تاریخچه جستجو`}
                                                onClick={() => removeHistoryItem(term)}
                                                className='hover:text-secondary-500 flex h-7 w-7 items-center justify-center text-sm leading-none text-gray-400'
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <p className='px-3 py-8 text-center text-sm text-gray-500'>
                                نام محصول، برند یا مقاله را بنویسید؛ غلط املایی هم اشکالی ندارد.
                            </p>
                        ))}

                    {showResults && isLoading && !results && (
                        <div className='space-y-1 p-1' aria-busy>
                            {[0, 1, 2].map((n) => (
                                <div key={n} className='flex min-h-[56px] items-center gap-3 px-3 py-2'>
                                    <span className='h-12 w-12 shrink-0 animate-pulse rounded-xl bg-gray-100' />
                                    <span className='h-3 w-2/3 animate-pulse rounded bg-gray-100' />
                                </div>
                            ))}
                        </div>
                    )}

                    {showResults && results && !hasResults && (
                        <div className='flex flex-col items-center gap-2 px-4 py-8 text-center'>
                            <span className='bg-primary-50 text-primary-600 flex h-12 w-12 items-center justify-center rounded-full'>
                                <SearchIcon className='h-5 w-5' />
                            </span>
                            <p className='text-sm font-medium text-gray-800'>نتیجه‌ای پیدا نشد</p>
                            <p className='text-xs text-gray-500'>عبارت دیگری را امتحان کنید یا از دسته‌بندی‌ها استفاده کنید.</p>
                        </div>
                    )}

                    {showResults && products.length > 0 && (
                        <div>
                            <SectionTitle count={products.length}>محصولات</SectionTitle>
                            {products.map((product, idx) => {
                                const img = product.gallery?.find((g) => g.is_primary) ?? product.gallery?.[0];
                                return (
                                    <Link
                                        key={product.id}
                                        role='option'
                                        aria-selected={activeIdx === idx}
                                        href={`/product/${product.slug}`}
                                        onMouseEnter={() => setActiveIdx(idx)}
                                        className={rowClass(activeIdx === idx)}
                                    >
                                        <Thumb src={img?.url} alt={product.name} />
                                        <span className='min-w-0 grow'>
                                            <span className='line-clamp-2 text-[13px] leading-6 text-gray-800'>{product.name}</span>
                                            {product.is_second_hand && (
                                                <span className='mt-0.5 inline-block rounded-full bg-amber-50 px-2 text-[11px] leading-5 text-amber-700'>
                                                    دست دوم
                                                </span>
                                            )}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {showResults && articles.length > 0 && (
                        <div className={products.length ? 'mt-1 border-t border-gray-100' : ''}>
                            <SectionTitle count={articles.length}>مقالات</SectionTitle>
                            {articles.map((article, i) => {
                                const idx = products.length + i;
                                return (
                                    <Link
                                        key={article.id}
                                        role='option'
                                        aria-selected={activeIdx === idx}
                                        href={`/blog/${article.slug}`}
                                        onMouseEnter={() => setActiveIdx(idx)}
                                        className={rowClass(activeIdx === idx)}
                                    >
                                        <Thumb src={article.media_url} alt={article.alt || article.title} />
                                        <span className='line-clamp-2 min-w-0 grow text-[13px] leading-6 text-gray-800'>
                                            {article.title}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchProducts;
