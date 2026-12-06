import 'src/global.css';

import { useEffect } from 'react';

import { usePathname } from 'src/routes/hooks';

import { AuthProvider } from 'src/contexts/auth-context';
import { ThemeProvider } from 'src/theme/theme-provider';
import { customThemeOverrides } from 'src/theme/theme-overrides';

import { ToastHost } from 'src/components/toast-host';

type AppProps = {
  children: React.ReactNode;
};

export default function App({ children }: AppProps) {
  useScrollToTop();

  return (
    <ThemeProvider themeOverrides={customThemeOverrides}>
      <AuthProvider>
        {children}
        <ToastHost />
      </AuthProvider>
    </ThemeProvider>
  );
}

function useScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
