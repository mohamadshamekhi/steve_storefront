import SingleProductPage from '@/components/page/SingleProductPage';
import Layout from '@/components/ui/organisms/Container/Layout/Layout';
import { RelatedProduct } from '@/components/ui/organisms/SingleProductOrganisms/ProductRelatedOrganisms';
import { Comment } from '@/models/common.model';
import { SingleProductItem } from '@/models/product.model';

const clientPage = ({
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
        <Layout>
            <SingleProductPage slug={slug} product={product} comments={comments} relatedProducts={relatedProducts} modelLink={modelLink} />
        </Layout>
    );
};

export default clientPage;

