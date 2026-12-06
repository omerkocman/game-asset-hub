import { CONFIG } from 'src/config-global';

import { ProfileView } from 'src/sections/profile/view/profile-view';

export default function ProfilePage() {
  return (
    <>
      <title>{`Profilim - ${CONFIG.appName}`}</title>
      <ProfileView mode="profile" />
    </>
  );
}
