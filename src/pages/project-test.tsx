import { CONFIG } from 'src/config-global';

import { ProjectTestView } from 'src/sections/project-test/view/project-test-view';

export default function ProjectTestPage() {
  return (
    <>
      <title>{`Proje Testi - ${CONFIG.appName}`}</title>
      <ProjectTestView />
    </>
  );
}
