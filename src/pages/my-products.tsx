import { CONFIG } from 'src/config-global';

import { ProfileView } from 'src/sections/profile/view/profile-view';

export default function MyProductsPage() {
  return (
    <>
      <title>{`Ürünlerim - ${CONFIG.appName}`}</title>
      <ProfileView mode="products" />
    </>
  );
}
