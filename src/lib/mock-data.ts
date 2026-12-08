export type Person = { id: string; name: string; nationalId: string; phone: string; province: string; caravan: string; status: string; statusTone: 'success'|'warning'|'danger'|'info'; type: string };
export const pilgrims: Person[] = [
  { id:'BM-1406-00128', name:'محمدرضا احمدی', nationalId:'۰۰۱۲۳۴۵۶۷۸', phone:'۰۹۱۲۱۲۳۴۵۶۷', province:'تهران', caravan:'نورالهدی ۱۲', status:'تأیید نهایی', statusTone:'success', type:'حج تمتع' },
  { id:'BM-1406-00129', name:'فاطمه موسوی', nationalId:'۰۰۲۳۴۵۶۷۸۹', phone:'۰۹۱۲۲۳۴۵۶۷۸', province:'تهران', caravan:'نورالهدی ۱۲', status:'در انتظار مدارک', statusTone:'warning', type:'حج تمتع' },
  { id:'BM-1406-00130', name:'علی رضایی', nationalId:'۰۰۳۴۵۶۷۸۹۰', phone:'۰۹۱۲۳۴۵۶۷۹', province:'اصفهان', caravan:'کوثر ۰۸', status:'در حال بررسی', statusTone:'info', type:'عمره مفرده' },
  { id:'BM-1406-00131', name:'زهرا کریمی', nationalId:'۰۰۴۵۶۷۸۹۰۱', phone:'۰۹۱۲۳۴۵۶۸۰', province:'فارس', caravan:'ریحانةالنبی ۰۴', status:'نیازمند اصلاح', statusTone:'danger', type:'حج تمتع' },
  { id:'BM-1406-00132', name:'حسین محمدی', nationalId:'۰۰۵۶۷۸۹۰۱۲', phone:'۰۹۱۲۳۴۵۶۸۱', province:'خراسان رضوی', caravan:'ثامن ۰۳', status:'تأیید نهایی', statusTone:'success', type:'عمره مفرده' },
  { id:'BM-1406-00133', name:'مریم جعفری', nationalId:'۰۰۶۷۸۹۰۱۲۳', phone:'۰۹۱۲۳۴۵۶۸۲', province:'تهران', caravan:'نورالهدی ۱۲', status:'در انتظار پرداخت', statusTone:'warning', type:'حج تمتع' },
];
export const caravans = [
  { id:'C-120', name:'نورالهدی ۱۲', province:'تهران', manager:'حجت‌الاسلام موسوی', capacity:130, registered:112, package:'استاندارد', status:'در حال ثبت‌نام' },
  { id:'C-081', name:'کوثر ۰۸', province:'اصفهان', manager:'علی اکبری', capacity:120, registered:120, package:'ویژه', status:'تکمیل ظرفیت' },
  { id:'C-044', name:'ریحانةالنبی ۰۴', province:'فارس', manager:'مهدی حسینی', capacity:110, registered:94, package:'اقتصادی', status:'در حال ثبت‌نام' },
  { id:'C-033', name:'ثامن ۰۳', province:'خراسان رضوی', manager:'رضا نادری', capacity:125, registered:87, package:'استاندارد', status:'در حال ثبت‌نام' },
];
export const trips = [
  { day:'شنبه، ۱۸ اردیبهشت', date:'۱۸ اردیبهشت ۱۴۰۶', items:[['۰۷:۳۰','حرکت به فرودگاه امام خمینی','تهران · ترمینال سلام','transport'],['۱۰:۴۵','پرواز تهران به مدینه','پرواز IR ۱۵۲۰','flight'],['۱۵:۳۰','تحویل اتاق هتل','هتل دارالایمان · مدینه','hotel']] },
  { day:'یکشنبه، ۱۹ اردیبهشت', date:'۱۹ اردیبهشت ۱۴۰۶', items:[['۰۸:۰۰','جلسه توجیهی زائران','سالن اجتماعات هتل','education'],['۱۶:۰۰','زیارت مسجدالنبی','حرکت گروهی کاروان','visit']] },
  { day:'دوشنبه، ۲۰ اردیبهشت', date:'۲۰ اردیبهشت ۱۴۰۶', items:[['۰۹:۰۰','حرکت به سمت مکه','مدینه به مکه','transport'],['۱۸:۳۰','ورود به مکه و اسکان','هتل ابراج التیسیر','hotel']] },
];
export const notifications = [
  { title:'یادآوری جلسه آموزشی', body:'جلسه توجیهی مناسک حج، فردا ساعت ۸ صبح برگزار می‌شود.', time:'۱۰ دقیقه پیش', unread:true },
  { title:'تأیید مدارک هویتی', body:'مدارک هویتی شما با موفقیت تأیید شد.', time:'امروز، ۰۹:۲۰', unread:true },
  { title:'به‌روزرسانی برنامه سفر', body:'زمان حرکت اتوبوس کاروان نورالهدی تغییر کرده است.', time:'دیروز', unread:false },
];
