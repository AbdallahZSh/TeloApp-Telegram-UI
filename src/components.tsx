// المكوّنات المشتركة بين الشاشات: نصوص، أزرار، حقول، صفوف، فقاعات رسائل، وخيط المحادثة.

import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ChatMessage, Palette, Person, ScreenName } from './types';
import { findPerson } from './utils';

// نص التطبيق: يطبّق اللون والحجم واتجاه اليمين-إلى-اليسار تلقائياً.
export function AppText({
  children, palette, size = 15, bold = false, color, style, numberOfLines,
}: {
  children: ReactNode; // محتوى النص
  palette: Palette; // ألوان السمة الحالية
  size?: number; // حجم الخط
  bold?: boolean; // خط عريض
  color?: string; // لون مخصص (الافتراضي لون النص)
  style?: StyleProp<TextStyle>; // تنسيق إضافي
  numberOfLines?: number; // أقصى عدد أسطر
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{ color: color ?? palette.text, fontSize: size, fontWeight: bold ? '700' : '400', textAlign: 'right', writingDirection: 'rtl', lineHeight: size * 1.5 }, style]}
    >
      {children}
    </Text>
  );
}

// أيقونة من مكتبة Ionicons (تحل محل الرموز النصية لتشبه تيليغرام أكثر).
export function Icon({ name, size = 22, color }: {
  name: keyof typeof Ionicons.glyphMap; // اسم الأيقونة
  size?: number; // الحجم
  color: string; // اللون
}) {
  return <Ionicons name={name} size={size} color={color} />;
}

// صورة رمزية دائرية بحرف داخل لون ثابت.
export function Avatar({ initials, color, size = 54, label }: {
  initials: string; // الحرف الظاهر
  color: string; // لون الخلفية
  size?: number; // القطر
  label?: string; // وصف لقارئ الشاشة
}) {
  return (
    <View accessibilityLabel={label} style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: color }}>
      <Text style={{ color: '#FFFFFF', fontSize: size * 0.44, fontWeight: '700' }}>{initials}</Text>
    </View>
  );
}

// رأس الشاشة: زر رجوع + عنوان (يمكن جعله قابلاً للنقر) + إجراء اختياري.
export function PageHeader({ title, palette, onBack, action, subtitle, onTitlePress }: {
  title: string; // العنوان
  palette: Palette; // الألوان
  onBack: () => void; // عند الضغط على زر الرجوع
  action?: ReactNode; // عنصر على الطرف الآخر (زر أو صورة)
  subtitle?: string; // سطر ثانوي تحت العنوان
  onTitlePress?: () => void; // عند الضغط على العنوان (يفتح الملف الشخصي/المعلومات)
}) {
  // محتوى العنوان والعنوان الفرعي.
  const titleBlock = (
    <>
      <AppText palette={palette} size={17} bold numberOfLines={1}>{title}</AppText>
      {subtitle ? <AppText palette={palette} size={11} color={palette.muted}>{subtitle}</AppText> : null}
    </>
  );
  return (
    <View style={[styles.header, { backgroundColor: palette.surface, borderBottomColor: palette.line }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="رجوع" onPress={onBack} style={styles.backButton}>
        <Icon name="chevron-back" size={26} color={palette.primary} />
      </Pressable>
      {onTitlePress ? (
        <Pressable accessibilityRole="button" onPress={onTitlePress} style={styles.headerText}>{titleBlock}</Pressable>
      ) : (
        <View style={styles.headerText}>{titleBlock}</View>
      )}
      {action ? <View style={styles.headerAction}>{action}</View> : <View style={styles.headerSpacer} />}
    </View>
  );
}

// زر أيقونة دائري صغير (بحث، إنشاء، قائمة...).
export function IconButton({ glyph, palette, onPress, label }: {
  glyph: keyof typeof Ionicons.glyphMap; // اسم الأيقونة
  palette: Palette; // الألوان
  onPress: () => void; // عند الضغط
  label: string; // وصف لقارئ الشاشة
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.iconButton}>
      <Icon name={glyph} size={23} color={palette.primary} />
    </Pressable>
  );
}

// الزر الرئيسي (ملوّن) أو الثانوي (رمادي فاتح).
export function PrimaryButton({ title, palette, onPress, disabled = false, secondary = false, style }: {
  title: string; // نص الزر
  palette: Palette; // الألوان
  onPress: () => void; // عند الضغط
  disabled?: boolean; // تعطيل الزر
  secondary?: boolean; // نمط ثانوي
  style?: StyleProp<ViewStyle>; // تنسيق إضافي
}) {
  // لون الخلفية حسب النمط.
  const background = secondary ? palette.soft : palette.primary;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.primaryButton, { backgroundColor: disabled ? palette.line : background, opacity: pressed ? 0.82 : 1 }, style]}
    >
      <Text style={{ color: secondary ? palette.primary : '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' }}>{title}</Text>
    </Pressable>
  );
}

// حقل إدخال نصي مع عنوان اختياري.
export function TextField({ label, palette, containerStyle, ...props }: TextInputProps & {
  label?: string; // عنوان الحقل
  palette: Palette; // الألوان
  containerStyle?: StyleProp<ViewStyle>; // تنسيق الحاوية
}) {
  return (
    <View style={[styles.fieldWrap, containerStyle]}>
      {label ? <AppText palette={palette} size={12} color={palette.muted} style={{ marginBottom: 7 }}>{label}</AppText> : null}
      <TextInput
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        textAlign="right"
        style={[styles.field, { color: palette.text, backgroundColor: palette.surface, borderColor: palette.line, minHeight: props.multiline ? 92 : 50 }, props.multiline ? { textAlignVertical: 'top', paddingTop: 13 } : null]}
        {...props}
      />
    </View>
  );
}

// شريط بحث مع أيقونة.
export function SearchBar({ value, onChangeText, palette, placeholder = 'بحث', autoFocus = false }: {
  value: string; // نص البحث الحالي
  onChangeText: (value: string) => void; // عند تغيّر النص
  palette: Palette; // الألوان
  placeholder?: string; // النص الإرشادي
  autoFocus?: boolean; // فتح لوحة المفاتيح مباشرة
}) {
  return (
    <View style={[styles.searchBar, { backgroundColor: palette.soft }]}>
      <View style={{ marginHorizontal: 9 }}><Icon name="search" size={18} color={palette.muted} /></View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        autoFocus={autoFocus}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        style={{ flex: 1, color: palette.text, fontSize: 14, textAlign: 'right', paddingVertical: 10 }}
      />
    </View>
  );
}

// صف شخص: صورة + اسم + نص حالة، مع مربع اختيار اختياري (لتحديد الأعضاء).
export function PersonRow({ person, palette, onPress, subtitle, trailing, selected, checkbox = false }: {
  person: Person; // الشخص
  palette: Palette; // الألوان
  onPress: () => void; // عند الضغط
  subtitle?: string; // نص بديل عن الحالة
  trailing?: ReactNode; // عنصر على الطرف الآخر (مثل وسم المشرف)
  selected?: boolean; // هل هو محدد
  checkbox?: boolean; // إظهار مربع الاختيار
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.personRow, { borderBottomColor: palette.line }]}>
      {checkbox ? (
        <View style={[styles.checkbox, { borderColor: selected ? palette.primary : palette.line, backgroundColor: selected ? palette.primary : 'transparent' }]}>
          {selected ? <Icon name="checkmark" size={14} color="#FFFFFF" /> : null}
        </View>
      ) : trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      <View style={styles.personCopy}>
        <AppText palette={palette} bold size={15}>{person.name}</AppText>
        <AppText palette={palette} size={12} color={palette.muted} numberOfLines={1}>{subtitle ?? person.status}</AppText>
      </View>
      <Avatar initials={person.initials} color={person.color} size={48} label={person.name} />
    </Pressable>
  );
}

// صف محادثة في قائمة المحادثات: يدعم المثبّتة والمكتومة وشارة غير المقروء.
export function ConversationRow({ name, initials, color, preview, time, unread, pinned, muted, palette, onPress }: {
  name: string; // اسم المحادثة
  initials: string; // حرف الصورة
  color: string; // لون الصورة
  preview: string; // معاينة آخر رسالة
  time: string; // وقت آخر رسالة
  unread?: number; // عدد غير المقروء
  pinned?: boolean; // مثبتة
  muted?: boolean; // مكتومة
  palette: Palette; // الألوان
  onPress: () => void; // عند الضغط
}) {
  return (
    <Pressable onPress={onPress} style={[styles.conversationRow, { borderBottomColor: palette.line }]}>
      <View style={styles.conversationMeta}>
        <AppText palette={palette} size={11} color={palette.muted}>{time}</AppText>
        {unread ? (
          <View style={[styles.unreadBadge, { backgroundColor: muted ? palette.muted : palette.primary }]}>
            <Text style={styles.unreadText}>{unread}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.personCopy}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 5 }}>
          <AppText palette={palette} bold size={15} numberOfLines={1}>{name}</AppText>
          {muted ? <Icon name="volume-mute" size={14} color={palette.muted} /> : null}
          {pinned ? <Icon name="pin" size={14} color={palette.muted} /> : null}
        </View>
        <AppText palette={palette} size={12} color={palette.muted} numberOfLines={1}>{preview}</AppText>
      </View>
      <Avatar initials={initials} color={color} size={51} label={name} />
    </Pressable>
  );
}

// فقاعة رسالة: نص + وقت + علامة قراءة للصادرة + اسم المرسل في المجموعات.
export function ChatBubble({ text, time, outgoing, read, palette, size = 15, senderName, senderColor }: {
  text: string; // نص الرسالة
  time: string; // وقت الرسالة
  outgoing: boolean; // صادرة (يمين) أم واردة (يسار)
  read?: boolean; // مقروءة (✓✓ بلون التمييز) أم مرسلة فقط (✓)
  palette: Palette; // الألوان
  size?: number; // حجم الخط (يتغير من شاشة المظهر)
  senderName?: string; // اسم المرسل (المجموعات)
  senderColor?: string; // لون اسم المرسل
}) {
  return (
    <View style={{
      alignSelf: outgoing ? 'flex-end' : 'flex-start', maxWidth: '84%', marginBottom: 9,
      paddingHorizontal: 13, paddingTop: 8, paddingBottom: 5, borderRadius: 16,
      borderTopRightRadius: outgoing ? 5 : 16, borderTopLeftRadius: outgoing ? 16 : 5,
      backgroundColor: outgoing ? palette.outgoing : palette.surface,
    }}>
      {senderName ? <AppText palette={palette} size={12} bold color={senderColor}>{senderName}</AppText> : null}
      <AppText palette={palette} size={size}>{text}</AppText>
      <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 4, marginTop: 1 }}>
        {outgoing ? <Icon name={read ? 'checkmark-done' : 'checkmark'} size={14} color={read ? palette.primary : palette.muted} /> : null}
        <AppText palette={palette} size={10} color={palette.muted}>{time}</AppText>
      </View>
    </View>
  );
}

// شارة وسط الشاشة: فاصل التاريخ أو رسالة النظام.
export function CenterChip({ text, palette }: { text: string; palette: Palette }) {
  return (
    <View style={{ alignSelf: 'center', marginVertical: 10, borderRadius: 20, paddingHorizontal: 17, paddingVertical: 4, backgroundColor: palette.surface }}>
      <AppText palette={palette} size={11} color={palette.muted}>{text}</AppText>
    </View>
  );
}

// شريط كتابة الرسالة وزر الإرسال؛ يحتفظ بالنص محلياً ويفرّغه بعد الإرسال.
export function MessageComposer({ palette, onSend, placeholder = 'رسالة' }: {
  palette: Palette; // الألوان
  onSend: (text: string) => void; // عند إرسال رسالة غير فارغة
  placeholder?: string; // النص الإرشادي
}) {
  // النص الذي يكتبه المستخدم الآن.
  const [draft, setDraft] = useState('');
  // ينفّذ الإرسال إذا كان النص غير فارغ ثم يفرّغ الحقل.
  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
  };
  return (
    <View style={[styles.composer, { backgroundColor: palette.surface, borderTopColor: palette.line }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="إرسال" onPress={submit} style={[styles.sendButton, { backgroundColor: draft.trim() ? palette.primary : palette.line }]}>
        <Icon name="send" size={18} color="#FFFFFF" />
      </Pressable>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        multiline
        style={{ flex: 1, maxHeight: 100, color: palette.text, backgroundColor: palette.soft, borderRadius: 21, paddingHorizontal: 15, paddingVertical: 9, fontSize: 15, textAlign: 'right' }}
      />
    </View>
  );
}

// خيط المحادثة الكامل (يُستخدم في الشاشتين 8 و12): رسائل + فواصل أيام + شريط كتابة.
export function ChatThread({ messages, palette, textSize, onSend, showSenders = false }: {
  messages: ChatMessage[]; // رسائل المحادثة
  palette: Palette; // الألوان
  textSize: number; // حجم خط الرسائل
  onSend: (text: string) => void; // عند إرسال رسالة جديدة
  showSenders?: boolean; // إظهار اسم المرسل (للمجموعات)
}) {
  // مرجع للتمرير إلى آخر رسالة.
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // كلما زاد عدد الرسائل نمرّر إلى الأسفل.
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView ref={scrollRef} style={{ flex: 1, backgroundColor: palette.chatBackground }} contentContainerStyle={styles.threadContent} keyboardShouldPersistTaps="handled">
        {messages.map((message, index) => {
          // هل اليوم مختلف عن الرسالة السابقة؟ (لإظهار فاصل التاريخ)
          const newDay = index === 0 || messages[index - 1].day !== message.day;
          // مرسل الرسالة (للمجموعات فقط وللرسائل الواردة).
          const sender = showSenders && !message.outgoing ? findPerson(message.senderId) : undefined;
          return (
            <React.Fragment key={message.id}>
              {newDay ? <CenterChip text={message.day} palette={palette} /> : null}
              {message.system ? (
                <CenterChip text={message.text} palette={palette} />
              ) : (
                <ChatBubble text={message.text} time={message.time} outgoing={message.outgoing} read={message.read} palette={palette} size={textSize} senderName={sender?.name} senderColor={sender?.color} />
              )}
            </React.Fragment>
          );
        })}
      </ScrollView>
      <MessageComposer palette={palette} onSend={onSend} />
    </KeyboardAvoidingView>
  );
}

// عنوان قسم صغير بلون التمييز.
export function SectionTitle({ title, palette }: { title: string; palette: Palette }) {
  return (
    <View style={styles.sectionHeading}>
      <AppText palette={palette} bold size={14} color={palette.primary}>{title}</AppText>
    </View>
  );
}

// بطاقة بيضاء بحواف مدوّرة لتجميع المحتوى.
export function InfoCard({ children, palette, style }: { children: ReactNode; palette: Palette; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.line }, style]}>{children}</View>;
}

// الشريط السفلي: المحادثات / جهات الاتصال / الإعدادات.
export function BottomTabs({ active, palette, onNavigate }: {
  active: ScreenName; // الشاشة الحالية
  palette: Palette; // الألوان
  onNavigate: (screen: ScreenName) => void; // عند اختيار تبويب
}) {
  // قائمة التبويبات.
  const tabs: { screen: ScreenName; label: string; glyph: keyof typeof Ionicons.glyphMap }[] = [
    { screen: 'chats', label: 'المحادثات', glyph: 'chatbubbles' },
    { screen: 'contacts', label: 'جهات الاتصال', glyph: 'person-circle' },
    { screen: 'settings', label: 'الإعدادات', glyph: 'settings' },
  ];
  return (
    <View style={[styles.tabs, { backgroundColor: palette.surface, borderTopColor: palette.line }]}>
      {tabs.map((tab) => {
        // لون التبويب: مميّز إذا كان نشطاً.
        const color = active === tab.screen ? palette.primary : palette.muted;
        return (
          <Pressable key={tab.screen} accessibilityRole="button" onPress={() => onNavigate(tab.screen)} style={styles.tabItem}>
            <Icon name={tab.glyph} size={22} color={color} />
            <Text style={{ color, fontSize: 10, marginTop: 2 }}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// جسم الصفحة القابل للتمرير.
export function PageBody({ children, contentStyle }: { children: ReactNode; contentStyle?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.bodyContent, contentStyle]} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

// صف إعداد: عنوان + نص ثانوي + عنصر جانبي (سهم أو مفتاح).
export function SettingRow({ title, subtitle, palette, onPress, trailing }: {
  title: string; // العنوان
  subtitle?: string; // نص ثانوي
  palette: Palette; // الألوان
  onPress?: () => void; // عند الضغط
  trailing?: ReactNode; // عنصر جانبي (الافتراضي سهم)
}) {
  return (
    <Pressable disabled={!onPress} onPress={onPress} style={[styles.settingRow, { borderBottomColor: palette.line }]}>
      {trailing ?? <Icon name="chevron-back" size={18} color={palette.muted} />}
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <AppText palette={palette} size={14}>{title}</AppText>
        {subtitle ? <AppText palette={palette} size={11} color={palette.muted}>{subtitle}</AppText> : null}
      </View>
    </Pressable>
  );
}

// أنماط ثابتة تستخدمها المكوّنات أعلاه.
const styles = StyleSheet.create({
  header: { minHeight: 58, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  backButton: { width: 38, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerText: { flex: 1, alignItems: 'flex-end', paddingHorizontal: 7 },
  headerAction: { minWidth: 36, alignItems: 'center', justifyContent: 'center' },
  headerSpacer: { width: 28 },
  iconButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  primaryButton: { minHeight: 50, borderRadius: 13, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  fieldWrap: { marginBottom: 15 },
  field: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, writingDirection: 'rtl' },
  searchBar: { minHeight: 44, borderRadius: 24, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center' },
  personRow: { minHeight: 72, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 8, gap: 10 },
  personCopy: { flex: 1, alignItems: 'flex-end' },
  trailing: { minWidth: 28, alignItems: 'center', justifyContent: 'center' },
  checkbox: { width: 22, height: 22, borderWidth: 1.5, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginHorizontal: 8 },
  conversationRow: { minHeight: 82, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, gap: 11 },
  conversationMeta: { width: 49, alignItems: 'center', justifyContent: 'center', gap: 7 },
  unreadBadge: { minWidth: 21, height: 21, borderRadius: 11, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 9, paddingHorizontal: 10, paddingVertical: 8, borderTopWidth: StyleSheet.hairlineWidth },
  sendButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  threadContent: { padding: 14, paddingBottom: 8 },
  sectionHeading: { minHeight: 34, justifyContent: 'center', marginTop: 8, marginBottom: 3 },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 17, padding: 15, marginBottom: 12 },
  tabs: { minHeight: 62, paddingHorizontal: 4, flexDirection: 'row-reverse', borderTopWidth: StyleSheet.hairlineWidth },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bodyContent: { padding: 16, paddingBottom: 26 },
  settingRow: { minHeight: 54, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
});
