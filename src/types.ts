// ملف الأنواع: يعرّف شكل كل البيانات التي يستخدمها التطبيق (TypeScript).

import type { ImageSourcePropType } from 'react-native';

//It specifies the names of the twenty screens.
export type ScreenName =
  | 'welcome' // 1
  | 'phone' // 2
  | 'code' // 3
  | 'chats' // 4
  | 'search' // 5
  | 'contacts' // 6
  | 'newMessage' // 7
  | 'privateChat' // 8
  | 'contactProfile' // 9
  | 'sharedMedia' // 10
  | 'mediaViewer' // 11
  | 'groupChat' // 12
  | 'groupInfo' // 13
  | 'selectMembers' // 14
  | 'groupDetails' // 15
  | 'channelFeed' // 16
  | 'channelInfo' // 17
  | 'createChannel' // 18
  | 'settings' // 19
  | 'chatAppearance'; // 20

//Identifies the current screen and the identifiers required for navigation
export type Route = {
  screen: ScreenName; // الشاشة المعروضة
  conversationId?: string; // معرف المحادثة (خاصة/مجموعة/قناة)
  contactId?: string; // معرف جهة الاتصال
  mediaIndex?: number; // رقم الصورة في عارض الوسائط
};

// Represents the data of an individual or a contact
export type Person = {
  id: string; // معرف فريد
  name: string; // الاسم الكامل
  initials: string; // الحرف الظاهر داخل الصورة الرمزية
  color: string; // لون الصورة الرمزية واسم المرسل في المجموعات
  username: string; // اسم المستخدم
  phone: string; // رقم الهاتف
  status: string; // نص الحالة (متصل/آخر ظهور)
};

// تفاعل (reaction) على منشور قناة.
export type Reaction = {
  emoji: string; // الرمز التعبيري
  count: number; // عدد المتفاعلين
  mine: boolean; // هل تفاعل المستخدم الحالي به
};

//Represents a message within a conversation
export type ChatMessage = {
  id: string; // معرف الرسالة
  text: string; // نص الرسالة
  outgoing: boolean; // true = أرسلها المستخدم الحالي
  time: string; // وقت الإرسال (مثل 09:41)
  day: string; // اليوم الذي تنتمي إليه (لفاصل التاريخ)
  senderId?: string; // معرف المرسل (للمجموعات)
  read?: boolean; // هل قُرئت (للرسائل الصادرة)
  system?: boolean; // رسالة نظام (مثل: تم إنشاء المجموعة)
  views?: number; // عدد المشاهدات (منشورات القنوات)
  reactions?: Reaction[]; // التفاعلات (منشورات القنوات)
  imageIndex?: number; // رقم صورة مرفقة بالمنشور (اختياري)
};

// Represents a private conversation, a group, or a channel
export type Conversation = {
  id: string; // معرف المحادثة
  name: string; // الاسم المعروض
  initials: string; // حرف الصورة الرمزية
  color: string; // لون الصورة الرمزية
  kind: 'private' | 'group' | 'channel'; // نوع المحادثة
  preview: string; // معاينة آخر رسالة
  time: string; // وقت آخر رسالة
  unread?: number; // عدد الرسائل غير المقروءة
  pinned?: boolean; // هل هي مثبتة
  muted?: boolean; // هل هي مكتومة (القيمة الابتدائية)
  contactId?: string; // جهة الاتصال (للمحادثات الخاصة)
  members?: string[]; // معرفات الأعضاء (للمجموعات)
  adminId?: string; // معرف مشرف المجموعة
  description?: string; // وصف المجموعة/القناة
  subscribers?: number; // عدد مشتركي القناة
  link?: string; // الرابط العام للقناة
  messages: ChatMessage[]; // الرسائل أو المنشورات
};

// Represents an image within shared media
export type MediaItem = {
  id: string; // معرف الصورة
  source: ImageSourcePropType; // مصدر الصورة (ملف محلي)
  sender: string; // اسم المرسل
  date: string; // تاريخ الإرسال
  caption?: string; // تعليق اختياري
};

// ملف في تبويب الملفات.
export type SharedFile = { id: string; name: string; size: string; date: string };

// رابط في تبويب الروابط (معاينة رابط).
export type SharedLink = { id: string; title: string; url: string; description: string };

// دولة في قائمة اختيار الدولة.
export type Country = { code: string; name: string; dial: string; flag: string };

// Sets the interface colors based on the theme
export type Palette = {
  background: string; // خلفية الشاشات
  surface: string; // خلفية البطاقات والرؤوس
  text: string; // لون النص الأساسي
  muted: string; // لون النص الثانوي
  line: string; // لون الفواصل
  soft: string; // خلفية الحقول
  primary: string; // لون التمييز
  outgoing: string; // خلفية الرسائل الصادرة
  chatBackground: string; // خلفية المحادثة
};

//Sets the light or dark mode
export type ThemeMode = 'light' | 'dark';
