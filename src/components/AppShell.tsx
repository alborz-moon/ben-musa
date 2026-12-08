'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from './app-context';
import { Avatar, Badge, IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import Groups2RoundedIcon from '@mui/icons-material/Groups2Rounded';
import LuggageRoundedIcon from '@mui/icons-material/LuggageRounded';
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import MedicalInformationRoundedIcon from '@mui/icons-material/MedicalInformationRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';

const nav = [
  { label:'نمای کلی', href:'/dashboard', icon:DashboardRoundedIcon },
  { label:'زائران', href:'/pilgrims', icon:Groups2RoundedIcon },
  { label:'کاروان‌ها', href:'/caravans', icon:LuggageRoundedIcon },
  { label:'دوره‌ها و برنامه سفر', href:'/trips', icon:EventNoteRoundedIcon },
  { label:'بسته‌های سفر', href:'/packages', icon:LuggageRoundedIcon },
  { label:'امور مالی', href:'/finance', icon:AccountBalanceWalletRoundedIcon },
  { label:'پرونده سلامت', href:'/medical', icon:MedicalInformationRoundedIcon },
  { label:'پشتیبانی و نظرسنجی', href:'/support', icon:SupportAgentRoundedIcon },
  { label:'آموزش مناسک', href:'/education', icon:MenuBookRoundedIcon },
  { label:'تنظیمات', href:'/settings', icon:SettingsRoundedIcon },
];
const roles = ['مدیریت مرکزی','مدیریت استانی','مدیر کاروان','زائر'];
export default function AppShell({ children, title, subtitle }: { children:React.ReactNode; title:string; subtitle?:string }) {
  const pathname = usePathname(); const router = useRouter(); const { mode,setMode,role,setRole } = useApp();
  const [mobileOpen,setMobileOpen] = useState(false); const [roleAnchor,setRoleAnchor] = useState<HTMLElement|null>(null); const [notifAnchor,setNotifAnchor] = useState<HTMLElement|null>(null);
  const isActive = (href:string) => pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  const visibleNav = role === 'زائر' ? nav.filter(x=>['/dashboard','/trips','/finance','/medical','/support','/education','/settings'].includes(x.href)) : role === 'مدیر کاروان' ? nav.filter(x=>['/dashboard','/pilgrims','/trips','/medical','/support','/education'].includes(x.href)) : role === 'مدیریت استانی' ? nav.filter(x=>['/dashboard','/pilgrims','/caravans','/trips','/finance','/medical','/support'].includes(x.href)) : nav;
  const side = <><div className="brand"><div className="brand-mark"><span className="kaaba-top"/><span className="kaaba-door"/></div><div><strong>بن موسیٰ</strong><small>سامانه جامع حج و عمره</small></div></div><div className="side-caption">منوی اصلی</div><nav className="side-nav">{visibleNav.map(item=>{const I=item.icon;return <Link key={item.href} href={item.href} className={isActive(item.href)?'nav-link active':'nav-link'} onClick={()=>setMobileOpen(false)}><I fontSize="small"/><span>{item.label}</span>{item.href==='/support'&&<i className="nav-count">۴</i>}</Link>})}</nav><div className="side-bottom"><div className="help-card"><div className="help-icon">✦</div><b>همراه زائران</b><p>برای راهنمایی و پشتیبانی در کنار شما هستیم.</p><button onClick={()=>router.push('/support')}>مشاهده درخواست‌ها</button></div><div className="side-version">نسخه نمایشی ۱.۰.۰</div></div></>;
  return <div className={`app-shell ${mode==='dark'?'dark':''}`}><aside className="sidebar">{side}</aside>{mobileOpen&&<div className="mobile-overlay" onClick={()=>setMobileOpen(false)}><aside className="mobile-sidebar" onClick={e=>e.stopPropagation()}>{side}</aside></div>}<main className="main-area"><header className="topbar"><div className="topbar-start"><IconButton className="mobile-menu" onClick={()=>setMobileOpen(true)}><MenuRoundedIcon/></IconButton><div className="breadcrumb">پنل مدیریت <span>/</span> <b>{title}</b></div></div><div className="topbar-actions"><div className="search-mini"><SearchRoundedIcon fontSize="small"/><input placeholder="جست‌وجو در سامانه..." /></div><Tooltip title={mode==='light'?'حالت تاریک':'حالت روشن'}><IconButton className="top-icon" onClick={()=>setMode(mode==='light'?'dark':'light')}>{mode==='light'?<DarkModeRoundedIcon/>:<LightModeRoundedIcon/>}</IconButton></Tooltip><Tooltip title="اعلان‌ها"><IconButton className="top-icon" onClick={e=>setNotifAnchor(e.currentTarget)}><Badge color="error" variant="dot"><NotificationsNoneRoundedIcon/></Badge></IconButton></Tooltip><Menu anchorEl={notifAnchor} open={Boolean(notifAnchor)} onClose={()=>setNotifAnchor(null)} anchorOrigin={{vertical:'bottom',horizontal:'left'}}><div className="notif-menu-title">اعلان‌های اخیر</div><MenuItem onClick={()=>{setNotifAnchor(null);router.push('/trips')}}><span className="notif-dot"/> جلسه آموزشی مناسک · فردا ساعت ۸</MenuItem><MenuItem onClick={()=>{setNotifAnchor(null);router.push('/pilgrims')}}><span className="notif-dot"/> ۳ پرونده نیازمند بررسی</MenuItem><MenuItem onClick={()=>{setNotifAnchor(null);router.push('/support')}}><span className="notif-dot"/> درخواست جدید پشتیبانی</MenuItem></Menu><div className="top-divider"/><button className="role-switch" onClick={e=>setRoleAnchor(e.currentTarget)}><Avatar sx={{width:32,height:32,bgcolor:'#dcefeb',color:'#087f78',fontSize:13}}>م‌م</Avatar><span><b>{role}</b><small>کاربر آزمایشی</small></span><KeyboardArrowDownRoundedIcon fontSize="small"/></button><Menu anchorEl={roleAnchor} open={Boolean(roleAnchor)} onClose={()=>setRoleAnchor(null)}>{roles.map(r=><MenuItem key={r} selected={r===role} onClick={()=>{setRole(r);setRoleAnchor(null)}}>{r}</MenuItem>)}</Menu><Tooltip title="خروج"><IconButton className="top-icon logout" onClick={()=>router.push('/login')}><LogoutRoundedIcon/></IconButton></Tooltip></div></header><div className="page-content"><div className="page-heading"><div><div className="eyebrow">سامانه جامع مدیریت سفرهای زیارتی</div><h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</div><div className="heading-date"><span className="date-dot"/> چهارشنبه، ۹ دی ۱۴۰۵</div></div>{children}</div><footer className="footer"><span>بن موسیٰ · سامانه مدیریت حج و عمره</span><span>نسخه نمایشی با داده‌های آزمایشی</span></footer></main><nav className="mobile-bottom">{visibleNav.slice(0,5).map((item,i)=>{const I=item.icon;return <Link key={item.href} href={item.href} className={isActive(item.href)?'mobile-nav-item active':'mobile-nav-item'}><I/><small>{item.href==='/dashboard'?'خانه':item.href==='/pilgrims'?'زائران':item.href==='/caravans'?'کاروان‌ها':item.href==='/trips'?'برنامه':item.href==='/finance'?'مالی':item.href==='/education'?'آموزش':item.href==='/support'?'پشتیبانی':item.href==='/medical'?'سلامت':'بسته‌ها'}</small></Link>})}</nav></div>;
}
