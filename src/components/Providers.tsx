'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useMemo, useState } from 'react';
import { AppContext } from './app-context';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'light'|'dark'>('light');
  const [role, setRole] = useState('مدیریت مرکزی');
  const queryClient = useMemo(() => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 0 } } }), []);
  const theme = useMemo(() => createTheme({ direction:'rtl', palette:{ mode, primary:{ main:'#087f78' }, secondary:{ main:'#c59a4a' }, background:{ default: mode === 'light' ? '#f5f7f6' : '#101918', paper: mode === 'light' ? '#ffffff' : '#1a2523' } }, typography:{ fontFamily:'Tahoma, Arial, sans-serif' }, shape:{ borderRadius:14 } }), [mode]);
  return <QueryClientProvider client={queryClient}><ThemeProvider theme={theme}><CssBaseline /><AppContext.Provider value={{ mode, setMode, role, setRole }}>{children}</AppContext.Provider></ThemeProvider></QueryClientProvider>;
}
