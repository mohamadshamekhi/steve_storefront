import { phoneSalesChecklist, phoneSalesFaq, phoneSalesSteps } from '@/config/data/phone-sales.data';
import Container from '../../organisms/Container/Container';
import ProductFaqOrganisms from '../../organisms/SingleProductOrganisms/ProductFaqOrganisms';

/** How selling a used phone works, what to do before handing it over, and common questions. */
const SalesGuideTemplate = () => (
    <Container>
        <div className='mx-auto max-w-[1226px] space-y-4 pb-12 md:space-y-6 lg:pb-24'>
            <section>
                <h2 className='text-subtitle1-bold mb-5 text-center md:mb-8'>فروش گوشی دست دوم چطور انجام می‌شود؟</h2>
                <ol className='grid grid-cols-1 gap-4 lg:grid-cols-3'>
                    {phoneSalesSteps.map((step, index) => (
                        <li key={step.title} className='rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-6'>
                            <div className='flex items-center gap-3'>
                                <span
                                    aria-hidden
                                    className='bg-primary-50 text-primary-600 grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold'
                                >
                                    {(index + 1).toLocaleString('fa-IR')}
                                </span>
                                <h3 className='text-base font-bold text-gray-800'>{step.title}</h3>
                            </div>
                            <p className='mt-3 text-sm leading-7 text-gray-600'>{step.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <div className='grid grid-cols-1 items-start gap-4 lg:grid-cols-2'>
                <section className='rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.06)] sm:p-6'>
                    <h3 className='mb-4 text-base font-bold text-gray-800'>قبل از تحویل گوشی این کارها را انجام دهید</h3>
                    <ul className='marker:text-primary-600 list-disc space-y-2 ps-5 text-sm leading-7 text-gray-600'>
                        {phoneSalesChecklist.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                <ProductFaqOrganisms faq={phoneSalesFaq} />
            </div>
        </div>
    </Container>
);

export default SalesGuideTemplate;
