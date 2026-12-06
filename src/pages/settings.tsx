import { CONFIG } from 'src/config-global';

import { SettingsView } from 'src/sections/profile/view/settings-view';

export default function SettingsPage() {
  return (
    <>
      <title>{`Hesap Ayarları - ${CONFIG.appName}`}</title>
      <SettingsView />
    </>
  );
}
