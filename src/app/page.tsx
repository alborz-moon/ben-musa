import Link from 'next/link';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';

const news = [
  { tag: 'اطلاعیه ثبت‌نام', date: '۹ دی ۱۴۰۵', title: 'آغاز مرحله جدید تکمیل اطلاعات متقاضیان سفرهای زیارتی', desc: 'متقاضیان می‌توانند با ورود به حساب کاربری، اطلاعات هویتی و مدارک موردنیاز خود را تکمیل و وضعیت پرونده را پیگیری کنند.' },
  { tag: 'اطلاعیه مهم', date: '۷ دی ۱۴۰۵', title: 'راهنمای بررسی مدارک پزشکی و واکسیناسیون زائران', desc: 'راهنمای بارگذاری مدارک سلامت و مراحل بررسی پرونده پزشکی در بخش خدمات زائران منتشر شد.' },
  { tag: 'آموزش زائران', date: '۵ دی ۱۴۰۵', title: 'انتشار محتوای آموزشی آمادگی پیش از سفر', desc: 'مجموعه‌ای از آموزش‌های ضروری مناسک، وسایل موردنیاز و توصیه‌های سفر در دسترس زائران قرار گرفت.' },
];
const services = [
  { icon: <CalendarMonthRoundedIcon />, title: 'ثبت‌نام و پیگیری', text: 'تکمیل اطلاعات، بارگذاری مدارک و مشاهده آخرین وضعیت پرونده' },
  { icon: <FlightTakeoffRoundedIcon />, title: 'برنامه سفر و کاروان', text: 'مشاهده بسته‌های سفر، اطلاعات کاروان و برنامه زمان‌بندی' },
  { icon: <MenuBookRoundedIcon />, title: 'آموزش مناسک', text: 'دسترسی به راهنماها و محتوای آموزشی پیش از اعزام' },
  { icon: <SupportAgentRoundedIcon />, title: 'پشتیبانی زائران', text: 'ثبت درخواست، پیگیری پاسخ و ارتباط با مسئولان مربوطه' },
];
export default function HomePage() {
  return <main className="public-home">
    <header className="public-header"><Link href="/" className="public-brand"><span className="public-brand-mark">ب</span><span><b>بن موسیٰ</b><small>سامانه جامع حج و عمره</small></span></Link><nav className="public-nav"><a href="#services">خدمات زائران</a><a href="#news">اخبار و اطلاعیه‌ها</a><a href="#about">درباره سامانه</a></nav><Link href="/login" className="public-login">ورود به سامانه <ArrowBackRoundedIcon fontSize="small"/></Link></header>
    <section className="public-hero"><div className="public-hero-inner"><div className="public-hero-copy"><span className="public-kicker"><i/> همراه شما در مسیر زیارت</span><h1>آغاز یک سفر معنوی،<br/><em>با آرامش و اطمینان</em></h1><p>سامانه یکپارچه بن موسیٰ؛ از ثبت‌نام و آماده‌سازی مدارک تا برنامه سفر، آموزش مناسک و پشتیبانی در طول سفر زیارتی، همراه شماست.</p><div className="public-hero-actions"><Link href="/login" className="hero-primary">ورود و پیگیری درخواست <ArrowBackRoundedIcon/></Link><a href="#services" className="hero-secondary">آشنایی با خدمات</a></div><div className="public-trust"><span><VerifiedUserRoundedIcon/> خدمات متمرکز و قابل پیگیری</span><span><SupportAgentRoundedIcon/> پشتیبانی زائران</span></div></div><div className="public-hero-art" aria-hidden="true"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-moon"/><div className="hero-kaaba"><div className="kaaba-roof"/><div className="kaaba-gold-band"/><div className="kaaba-door"/></div><div className="hero-art-caption">به سوی خانه امن الهی</div><span className="hero-star star-one">✦</span><span className="hero-star star-two">✧</span></div></div><div className="hero-bottom-wave"/></section>
    <section className="public-highlights"><div><b>ثبت‌نام یکپارچه</b><span>مدیریت مراحل در یک مسیر مشخص</span></div><div><b>اطلاع‌رسانی شفاف</b><span>دسترسی به آخرین اطلاعیه‌ها</span></div><div><b>همراهی تا بازگشت</b><span>پشتیبانی در تمام مراحل سفر</span></div></section>
    <section className="public-section" id="services"><div className="public-section-heading"><div><span className="public-section-kicker">خدمات سامانه</span><h2>همه مراحل سفر، در یک مسیر</h2><p>خدمات موردنیاز زائران را ساده و یکپارچه دنبال کنید.</p></div><Link href="/login" className="text-link">ورود به پنل زائر <ArrowOutwardRoundedIcon/></Link></div><div className="public-service-grid">{services.map((s,i)=><article className="public-service-card" key={s.title}><span className={`service-icon service-${i}`}>{s.icon}</span><h3>{s.title}</h3><p>{s.text}</p><Link href="/login">مشاهده و استفاده <ArrowBackRoundedIcon/></Link></article>)}</div></section>
    <section className="public-news" id="news"><div className="public-section-heading"><div><span className="public-section-kicker">مرکز اطلاع‌رسانی</span><h2>آخرین اخبار و اطلاعیه‌ها</h2><p>خبرها و اطلاعیه‌های مهم سامانه را از این بخش دنبال کنید.</p></div><span className="news-label"><CampaignRoundedIcon/> به‌روزرسانی اطلاعیه‌ها</span></div><div className="public-news-grid">{news.map((n,i)=><article className="public-news-card" key={n.title}><div className={`news-card-art news-art-${i}`}><span>{i===0?'اطلاعیه':i===1?'سلامت زائر':'آموزش سفر'}</span><CampaignRoundedIcon/></div><div className="news-card-body"><div className="news-meta"><span>{n.tag}</span><time>{n.date}</time></div><h3>{n.title}</h3><p>{n.desc}</p><Link href="/login">اطلاعات بیشتر <ArrowBackRoundedIcon/></Link></div></article>)}</div></section>
    <section className="public-cta" id="about"><div><span>سامانه جامع حج و عمره</span><h2>برای سفر خود، با اطمینان برنامه‌ریزی کنید.</h2><p>از طریق پنل کاربری، مراحل ثبت‌نام و آخرین وضعیت درخواست خود را دنبال کنید.</p></div><Link href="/login">ورود به پنل کاربری <ArrowBackRoundedIcon/></Link></section>
    <footer className="public-footer"><Link href="/" className="public-brand"><span className="public-brand-mark">ب</span><span><b>بن موسیٰ</b><small>سامانه جامع حج و عمره</small></span></Link><span>تمامی حقوق این سامانه محفوظ است.</span><span>نسخه نمایشی · اطلاعات نمونه</span></footer>
  </main>;
}
