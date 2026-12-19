import YaldaSky from '@/components/campaign/yalda/YaldaSky';
import { isYaldaActive } from '@/config/campaign';
import { Comment } from '@/models/common.model';
import { SingleProductItem } from '@/models/product.model';
import Container from '../ui/organisms/Container/Container';
import SingleProductTemplate from '../ui/templates/productsTemplate/SingleProductTemplate';
import { RelatedProduct } from '../ui/organisms/SingleProductOrganisms/ProductRelatedOrganisms';

const SingleProductPage = ({
    slug,
    product,
    comments,
    relatedProducts,
    modelLink
}: {
    slug: string;
    product: SingleProductItem;
    comments: Comment[];
    relatedProducts: RelatedProduct[];
    modelLink?: { href: string; label: string; count: number };
}) => {
    return (
        <div className={`relative isolate flow-root ${isYaldaActive() ? 'pt-6 md:pt-8' : ''}`}>
            {isYaldaActive() && <YaldaSky className='h-[320px] md:h-[400px]' />}
            <Container>
                <SingleProductTemplate
                    slug={slug}
                    product={product}
                    comments={comments}
                    relatedProducts={relatedProducts}
                    modelLink={modelLink}
                />
            </Container>
        </div>
    );
};

export default SingleProductPage;

