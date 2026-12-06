import type { ThemeOptions } from './types';

export const customThemeOverrides: ThemeOptions = {
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiAutocomplete: {
      styleOverrides: {
        paper: ({ theme }) => ({
          marginTop: 8,
          marginBottom: 8,
          borderRadius: 12,
          border: `1px solid ${theme.vars.palette.divider}`,
          boxShadow: theme.vars.customShadows.dropdown,
          backgroundColor: theme.vars.palette.background.paper,
          overflow: 'hidden',
        }),
        listbox: {
          padding: 6,
          maxHeight: 260,
        },
        option: ({ theme }) => ({
          borderRadius: 8,
          marginBottom: 2,
          padding: '6px 10px',
          fontSize: theme.typography.body2.fontSize,
        }),
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          marginTop: 6,
          borderRadius: 12,
          border: `1px solid ${theme.vars.palette.divider}`,
          boxShadow: theme.vars.customShadows.dropdown,
        }),
      },
    },
  },
};
