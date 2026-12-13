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
        <Container>
            <SingleProductTemplate
                slug={slug}
                product={product}
                comments={comments}
                relatedProducts={relatedProducts}
                modelLink={modelLink}
            />
        </Container>
    );
};

export default SingleProductPage;

