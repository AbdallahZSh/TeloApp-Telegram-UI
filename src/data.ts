// البيانات التجريبية الثابتة (محلية بالكامل، بلا خادم). كل الأسماء والمحادثات خيالية.

import type {
  Conversation,
  Country,
  MediaItem,
  Palette,
  Person,
  SharedFile,
  SharedLink,
} from './types';

// رمز التحقق الثابت المطلوب إدخاله في شاشة التحقق.
export const DEMO_CODE = '12345';

// رقم الهاتف التجريبي الذي يُعبأ مسبقاً في شاشة رقم الهاتف.
export const DEMO_PHONE = '59 123 4567';

// المستخدم الحالي (صاحب الحساب) الذي يظهر في الإعدادات وكمشرف للمجموعات الجديدة.
export const ME: Person = {
  id: 'me',
  name: 'Ahmad Sami',
  initials: 'AS',
  color: '#4CAF50',
  username: '@ahmad_demo',
  phone: '+970 59 123 4567',
  status: 'متصل',
  lastSeenRank: 0,
};

// جهات الاتصال التجريبية (تُرتَّب أبجدياً عند العرض في شاشة جهات الاتصال).
export const PEOPLE: Person[] = [
  { id: 'layan', name: 'ليان أحمد', initials: 'ل', color: '#9271CE', username: '@layan_a', phone: '+970 59 123 4567', status: 'متصلة الآن', lastSeenRank: 1 },
  { id: 'omar', name: 'عمر الخطيب', initials: 'ع', color: '#47AE79', username: '@omar_k', phone: '+970 56 234 5678', status: 'آخر ظهور قبل 12 دقيقة', lastSeenRank: 4 },
  { id: 'sara', name: 'سارة يوسف', initials: 'س', color: '#EA686B', username: '@sara_y', phone: '+970 59 345 6789', status: 'آخر ظهور اليوم', lastSeenRank: 6 },
  { id: 'mahmoud', name: 'محمود علي', initials: 'م', color: '#2C89CA', username: '@mahmoud_a', phone: '+970 56 456 7890', status: 'آخر ظهور منذ ساعة', lastSeenRank: 7 },
  { id: 'reem', name: 'ريم عمر', initials: 'ر', color: '#EBA83B', username: '@reem_o', phone: '+970 59 567 8901', status: 'آخر ظهور هذا الأسبوع', lastSeenRank: 10 },
  { id: 'yousef', name: 'يوسف منصور', initials: 'ي', color: '#2D9C9B', username: '@yousef_m', phone: '+970 56 678 9012', status: 'متصل الآن', lastSeenRank: 2 },
  { id: 'ahmad', name: 'أحمد حسن', initials: 'أ', color: '#D1693E', username: '@ahmad_h', phone: '+970 59 789 0123', status: 'آخر ظهور أمس', lastSeenRank: 8 },
  { id: 'khaled', name: 'خالد ناصر', initials: 'خ', color: '#5B7FD1', username: '@khaled_n', phone: '+970 56 890 1234', status: 'آخر ظهور اليوم', lastSeenRank: 5 },
  { id: 'nour', name: 'نور الدين', initials: 'ن', color: '#B05EAE', username: '@nour_d', phone: '+970 59 901 2345', status: 'آخر ظهور منذ 3 ساعات', lastSeenRank: 9 },
  { id: 'huda', name: 'هدى سالم', initials: 'ه', color: '#3E9E6B', username: '@huda_s', phone: '+970 56 012 3456', status: 'متصلة الآن', lastSeenRank: 3 },
];

// الدول المتاحة في قائمة اختيار الدولة (الاسم + رمز الاتصال).
export const COUNTRIES: Country[] = [
  { code: 'PS', name: 'فلسطين', dial: '+970', flag: '🇵🇸' },
  { code: 'JO', name: 'الأردن', dial: '+962', flag: '🇯🇴' },
  { code: 'SA', name: 'السعودية', dial: '+966', flag: '🇸🇦' },
  { code: 'EG', name: 'مصر', dial: '+20', flag: '🇪🇬' },
  { code: 'AE', name: 'الإمارات', dial: '+971', flag: '🇦🇪' },
  { code: 'LB', name: 'لبنان', dial: '+961', flag: '🇱🇧' },
  { code: 'DE', name: 'ألمانيا', dial: '+49', flag: '🇩🇪' },
  { code: 'US', name: 'الولايات المتحدة', dial: '+1', flag: '🇺🇸' },
];

// المحادثات الابتدائية: مجموعة مثبتة، محادثة مثبتة، قناة مكتومة، وأخرى فيها رسائل غير مقروءة.
export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'group-project',
    name: 'مجموعة المشروع',
    initials: 'م',
    color: '#2D89CB',
    kind: 'group',
    preview: 'محمود: هل نبدأ الساعة العاشرة؟',
    time: '10:32',
    unread: 4,
    pinned: true,
    members: ['layan', 'omar', 'sara', 'mahmoud', 'me'],
    adminId: 'layan',
    description: 'مساحة للتنسيق ومشاركة أفكار المشروع.',
    messages: [
      { id: 'gp-1', text: 'صباح الخير، أضفت الملفات إلى المجموعة.', outgoing: false, time: '18:15', day: 'أمس', senderId: 'layan' },
      { id: 'gp-2', text: 'رائع، سأراجعها هذا المساء.', outgoing: false, time: '18:20', day: 'أمس', senderId: 'omar' },
      { id: 'gp-3', text: 'شكراً لكم، الخطة أصبحت واضحة.', outgoing: true, time: '09:21', day: 'اليوم', read: true },
      { id: 'gp-4', text: 'أراكم في الاجتماع غداً.', outgoing: false, time: '09:28', day: 'اليوم', senderId: 'sara' },
      { id: 'gp-5', text: 'هل نبدأ الساعة العاشرة؟', outgoing: false, time: '10:32', day: 'اليوم', senderId: 'mahmoud' },
    ],
  },
  {
    id: 'private-layan',
    name: 'ليان أحمد',
    initials: 'ل',
    color: '#9271CE',
    kind: 'private',
    preview: 'تمام، وصلت الملفات. شكراً كثيراً!',
    time: '09:58',
    pinned: true,
    contactId: 'layan',
    messages: [
      { id: 'ly-1', text: 'صباح الخير! كيف كان يومك؟', outgoing: false, time: '09:41', day: 'اليوم' },
      { id: 'ly-2', text: 'كان جميلاً، شكراً لسؤالك 🌿', outgoing: true, time: '09:43', day: 'اليوم', read: true },
      { id: 'ly-3', text: 'أرسلت لك الملفات التي طلبتها.', outgoing: false, time: '09:55', day: 'اليوم' },
      { id: 'ly-4', text: 'تمام، وصلت الملفات. شكراً كثيراً!', outgoing: true, time: '09:58', day: 'اليوم', read: false },
    ],
  },
  {
    id: 'private-omar',
    name: 'عمر الخطيب',
    initials: 'ع',
    color: '#47AE79',
    kind: 'private',
    preview: 'يبدو رائعاً! أين التقطت الصورة؟',
    time: '08:40',
    unread: 2,
    contactId: 'omar',
    messages: [
      { id: 'om-1', text: 'شاهد هذا المكان الجميل.', outgoing: false, time: '08:35', day: 'اليوم' },
      { id: 'om-2', text: 'يبدو رائعاً! أين التقطت الصورة؟', outgoing: true, time: '08:40', day: 'اليوم', read: true },
    ],
  },
  {
    id: 'channel-tech',
    name: 'مساحة التقنية',
    initials: 'ق',
    color: '#9371CD',
    kind: 'channel',
    preview: 'ملخص اليوم: أدوات جديدة وأفكار تستحق المتابعة.',
    time: '10:00',
    unread: 12,
    muted: true,
    description: 'مساحة هادئة لأخبار التقنية والتحديثات اليومية.',
    subscribers: 1240,
    link: 't.me/tech_space',
    messages: [
      {
        id: 'ch-1', text: 'أهلاً بكم في مساحة التقنية، هنا نشارك آخر الأخبار والتحديثات اليومية.',
        outgoing: false, time: '09:30', day: 'اليوم', views: 1240,
        reactions: [{ emoji: '👍', count: 86, mine: false }, { emoji: '❤️', count: 42, mine: false }, { emoji: '🔥', count: 17, mine: false }],
      },
      {
        id: 'ch-2', text: 'ملخص اليوم: أدوات جديدة وأفكار تستحق المتابعة.',
        outgoing: false, time: '10:00', day: 'اليوم', views: 980, imageIndex: 1,
        reactions: [{ emoji: '👍', count: 54, mine: false }, { emoji: '❤️', count: 31, mine: false }, { emoji: '🔥', count: 9, mine: false }],
      },
    ],
  },
  {
    id: 'private-sara',
    name: 'سارة يوسف',
    initials: 'س',
    color: '#EA686B',
    kind: 'private',
    preview: 'شكراً كثيراً! سأبدأ بقراءته اليوم.',
    time: 'أمس',
    contactId: 'sara',
    messages: [
      { id: 'sa-1', text: 'أرسلت لك الكتاب الذي تحدثنا عنه.', outgoing: false, time: '20:10', day: 'أمس' },
      { id: 'sa-2', text: 'شكراً كثيراً! سأبدأ بقراءته اليوم.', outgoing: true, time: '20:14', day: 'أمس', read: true },
    ],
  },
  {
    id: 'private-mahmoud',
    name: 'محمود علي',
    initials: 'م',
    color: '#2C89CA',
    kind: 'private',
    preview: 'هل أنت متفرغ غداً؟',
    time: 'الثلاثاء',
    contactId: 'mahmoud',
    messages: [{ id: 'ma-1', text: 'هل أنت متفرغ غداً؟', outgoing: false, time: '12:05', day: 'الثلاثاء' }],
  },
];

// الصور التجريبية في الوسائط المشتركة (ملفات محلية داخل مجلد assets/media).
export const MEDIA_ITEMS: MediaItem[] = [
  { id: 'm1', source: require('../assets/media/photo-1.jpg'), sender: 'ليان أحمد', date: '10 ديسمبر 2026', caption: 'غروب الشمس على الشاطئ' },
  { id: 'm2', source: require('../assets/media/photo-2.jpg'), sender: 'عمر الخطيب', date: '10 ديسمبر 2026' },
  { id: 'm3', source: require('../assets/media/photo-3.jpg'), sender: 'ليان أحمد', date: '9 ديسمبر 2026', caption: 'صباح هادئ' },
  { id: 'm4', source: require('../assets/media/photo-4.jpg'), sender: 'سارة يوسف', date: '9 ديسمبر 2026' },
  { id: 'm5', source: require('../assets/media/photo-5.jpg'), sender: 'محمود علي', date: '8 ديسمبر 2026', caption: 'من رحلة الأسبوع الماضي' },
  { id: 'm6', source: require('../assets/media/photo-6.jpg'), sender: 'عمر الخطيب', date: '7 ديسمبر 2026' },
  { id: 'm7', source: require('../assets/media/photo-7.jpg'), sender: 'ليان أحمد', date: '6 ديسمبر 2026' },
  { id: 'm8', source: require('../assets/media/photo-8.jpg'), sender: 'سارة يوسف', date: '5 ديسمبر 2026', caption: 'مساء ممطر' },
  { id: 'm9', source: require('../assets/media/photo-9.jpg'), sender: 'محمود علي', date: '4 ديسمبر 2026' },
];

// الملفات التجريبية في تبويب الملفات.
export const SHARED_FILES: SharedFile[] = [
  { id: 'f1', name: 'خطة المشروع.pdf', size: '1.2 MB', date: '10 ديسمبر' },
  { id: 'f2', name: 'ملاحظات الاجتماع.docx', size: '480 KB', date: '9 ديسمبر' },
  { id: 'f3', name: 'الميزانية.xlsx', size: '2.4 MB', date: '7 ديسمبر' },
  { id: 'f4', name: 'عرض تقديمي.pptx', size: '5.1 MB', date: '5 ديسمبر' },
];

// الروابط التجريبية في تبويب الروابط.
export const SHARED_LINKS: SharedLink[] = [
  { id: 'l1', title: 'لوحة المشروع', url: 'https://example.local/project', description: 'لوحة متابعة مهام الفريق.' },
  { id: 'l2', title: 'ألبوم الصور', url: 'https://example.local/photos', description: 'صور الرحلة والمشروع.' },
  { id: 'l3', title: 'دليل التصميم', url: 'https://example.local/design', description: 'ألوان وخطوط الواجهة.' },
];

// ألوان التمييز التي يمكن اختيارها في شاشة مظهر المحادثات.
export const ACCENT_COLORS = [
  { name: 'أزرق', value: '#2196F3' },
  { name: 'أخضر', value: '#49AB78' },
  { name: 'بنفسجي', value: '#9271CE' },
  { name: 'وردي', value: '#EA686B' },
  { name: 'برتقالي', value: '#EBA83B' },
  { name: 'فيروزي', value: '#27A8A2' },
];

// الألوان الأساسية للسمة الفاتحة (بدون لون التمييز والرسائل الصادرة).
export const LIGHT_BASE = {
  background: '#F1F2F6',
  surface: '#FFFFFF',
  text: '#1B1B1F',
  muted: '#8A8D94',
  line: '#E3E5EA',
  soft: '#E9EBF0',
  chatBackground: '#E8F2F6',
};

// الألوان الأساسية للسمة الداكنة.
export const DARK_BASE = {
  background: '#111A22',
  surface: '#18232D',
  text: '#E9F0F5',
  muted: '#92A0AD',
  line: '#273540',
  soft: '#202E39',
  chatBackground: '#101A22',
};

// نوع مساعد: الألوان الأساسية قبل دمج لون التمييز.
export type BasePalette = Omit<Palette, 'primary' | 'outgoing'>;
