# Telegram UI Prototype — React Native (Expo)

نموذج واجهة يعيد بناء **20 شاشة** من تطبيق Telegram باستخدام React Native + TypeScript.
كل البيانات محلية وخيالية (لا خادم ولا SMS حقيقي).

## التشغيل (Setup)

```bash
npm install
npx expo start
```

ثم افتح التطبيق على هاتفك بتطبيق **Expo Go** (امسح رمز QR) أو اضغط `a` لمحاكي Android / `i` لمحاكي iOS.

## بيانات الدخول التجريبية (Demo)

| الحقل | القيمة |
|---|---|
| رقم الهاتف | معبّأ مسبقاً: `+970 59 123 4567` |
| **رمز التحقق** | **`12345`** |

## الشاشات العشرون

| # | الشاشة | الملف |
|---|---|---|
| 1 | الترحيب | `src/screens/WelcomeScreen.tsx` |
| 2 | رقم الهاتف (قائمة دول + رمز اتصال) | `PhoneScreen.tsx` |
| 3 | رمز التحقق | `CodeScreen.tsx` |
| 4 | قائمة المحادثات (مثبّتة/مكتومة/غير مقروء) | `ChatsScreen.tsx` |
| 5 | البحث العام (محادثات + رسائل) | `SearchScreen.tsx` |
| 6 | جهات الاتصال (أبجدياً) | `ContactsScreen.tsx` |
| 7 | رسالة جديدة | `NewMessageScreen.tsx` |
| 8 | المحادثة الخاصة | `PrivateChatScreen.tsx` |
| 9 | ملف جهة الاتصال | `ContactProfileScreen.tsx` |
| 10 | الوسائط المشتركة (3 تبويبات) | `SharedMediaScreen.tsx` |
| 11 | عارض الوسائط | `MediaViewerScreen.tsx` |
| 12 | محادثة المجموعة | `GroupChatScreen.tsx` |
| 13 | معلومات المجموعة (مشرف) | `GroupInfoScreen.tsx` |
| 14 | مجموعة جديدة: اختيار الأعضاء | `SelectMembersScreen.tsx` |
| 15 | مجموعة جديدة: التفاصيل | `GroupDetailsScreen.tsx` |
| 16 | موجز القناة (تفاعلات + مشاهدات) | `ChannelFeedScreen.tsx` |
| 17 | معلومات القناة | `ChannelInfoScreen.tsx` |
| 18 | قناة جديدة | `CreateChannelScreen.tsx` |
| 19 | الإعدادات | `SettingsScreen.tsx` |
| 20 | مظهر المحادثات (سمة/لون/حجم + معاينة) | `ChatAppearanceScreen.tsx` |

## هيكل المشروع

```
App.tsx              الحالة العامة والتنقل
src/types.ts         أنواع TypeScript
src/data.ts          البيانات التجريبية
src/utils.ts         دوال مساعدة (ترتيب أبجدي، ألوان...)
src/components.tsx   المكوّنات المشتركة (ChatBubble, ChatThread, ...)
src/screens/         الشاشات العشرون
assets/              الشعار + 9 صور تجريبية
```

المكوّن المقترح للشرح في الفيديو: `ChatThread` + `ChatBubble` في `src/components.tsx`.

## استخدام الذكاء الاصطناعي

انظر `AI_PROMPTS.md` (الـ prompts ومخرجاتها وما عدّلته).
