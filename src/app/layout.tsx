import type { Metadata } from 'next';
import Providers from '@/components/Providers';
import './globals.scss';
export const metadata: Metadata = { title:'بن موسیٰ | سامانه مدیریت حج و عمره', description:'سامانه یکپارچه مدیریت و ثبت‌نام سفرهای حج تمتع و عمره مفرده' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body><Providers>{children}</Providers></body></html>; }
