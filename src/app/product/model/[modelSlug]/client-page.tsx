'use client';
import ModelLandingPage from '@/components/page/ModelLandingPage';
import Layout from '@/components/ui/organisms/Container/Layout/Layout';
import { ProductProps } from '@/components/ui/organisms/ProductsOrganisms/product.types';

interface ClientPageProps {
    heading: string;
    intro: string;
    body: string;
    current: string;
    models: { slug: string; label: string }[];
    data: ProductProps[];
}

const ClientPage = (props: ClientPageProps) => (
    <Layout>
        <ModelLandingPage {...props} />
    </Layout>
);

export default ClientPage;
