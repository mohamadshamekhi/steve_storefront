import Backdrop from '@/components/ui/molecules/Backdrop/Backdrop';
import BottomSheet from '@/components/ui/molecules/BottomSheet/BottomSheet';
import CartSyncProvider from '@/hooks/useCartSync';
import YaldaStrip from '@/components/campaign/yalda/YaldaStrip';
import { isYaldaActive } from '@/config/campaign';
import { PropsWithChildren } from 'react';
import AdvertiseOrganism from '../../Layout/Advertise/AdvertiseOrganism';
import FooterOrganisms from '../../Layout/FooterOrganisms';
import HeaderOrganism from '../../Layout/Header/HeaderOrganisms';

const Layout = ({ children }: PropsWithChildren) => {
    return (
        <div className={isYaldaActive() ? 'yalda-theme contents' : 'contents'}>
            <CartSyncProvider />
            <BottomSheet />
            {isYaldaActive() ? <YaldaStrip /> : <AdvertiseOrganism />}
            <HeaderOrganism />
            {children}
            <FooterOrganisms />
            <Backdrop />
        </div>
    );
};

export default Layout;
