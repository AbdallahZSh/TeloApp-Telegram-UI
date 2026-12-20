// تبويب الملف الشخصي (Profile) من الشريط السفلي — بحسب تصميم تيليغرام؛ ليس ضمن الشاشات العشرين.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import type Ionicons from 'react-native-vector-icons/Ionicons';
import { AppText, Avatar, BottomTabs, CircleButton, Icon, PageBody } from '../components';
import { ME } from '../data';
import type { Palette, ScreenName } from '../types';

export function ProfileScreen({ palette, phone, onNavigate }: {
  palette: Palette; // ألوان السمة
  phone: string; // رقم الهاتف
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // التبويب النشط: المنشورات أو المؤرشفة.
  const [tab, setTab] = useState<'posts' | 'archived'>('posts');
  // الأزرار الثلاثة تحت الاسم (من اليمين: الإعدادات، تعديل البيانات، تعيين صورة).
  const actions: { glyph: keyof typeof Ionicons.glyphMap; label: string; onPress?: () => void }[] = [
    { glyph: 'settings-outline', label: 'الإعدادات', onPress: () => onNavigate('settings') },
    { glyph: 'pencil-outline', label: 'تعديل البيانات' },
    { glyph: 'camera-outline', label: 'تعيين صورة' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageBody contentStyle={{ paddingBottom: 160 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <CircleButton glyph="qr-code-outline" palette={palette} label="رمز QR" />
          <CircleButton glyph="ellipsis-vertical" palette={palette} label="المزيد" />
        </View>
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <Avatar initials={ME.initials} color={ME.color} size={88} label={ME.name} />
          <AppText palette={palette} size={20} bold style={{ textAlign: 'center', marginTop: 12 }}>{ME.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center' }}>متصل</AppText>
        </View>

        <View style={{ flexDirection: 'row-reverse', gap: 10, marginBottom: 14 }}>
          {actions.map((action) => (
            <Pressable key={action.label} accessibilityRole="button" onPress={action.onPress} style={{ flex: 1, height: 56, borderRadius: 18, backgroundColor: palette.surface, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <Icon name={action.glyph} size={22} color={palette.text} />
              <AppText palette={palette} size={12} style={{ textAlign: 'center' }}>{action.label}</AppText>
            </Pressable>
          ))}
        </View>

        <View style={{ backgroundColor: palette.surface, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 16 }}>
          <AppText palette={palette} size={15} style={{ writingDirection: 'ltr' }}>{phone}</AppText>
          <AppText palette={palette} size={12} color={palette.muted}>جوال</AppText>
          <AppText palette={palette} size={15} style={{ marginTop: 10, writingDirection: 'ltr' }}>{ME.username}</AppText>
          <AppText palette={palette} size={12} color={palette.muted}>اسم المستخدم</AppText>
        </View>

        <View style={{ alignSelf: 'center', flexDirection: 'row-reverse', backgroundColor: palette.surface, borderRadius: 24, padding: 4, gap: 4 }}>
          {([['posts', 'المنشورات'], ['archived', 'المنشورات المؤرشفة']] as const).map(([id, label]) => (
            <Pressable key={id} onPress={() => setTab(id)} style={{ paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20, backgroundColor: tab === id ? `${palette.primary}26` : 'transparent' }}>
              <AppText palette={palette} bold size={13} color={tab === id ? palette.primary : palette.muted}>{label}</AppText>
            </Pressable>
          ))}
        </View>

        <View style={{ alignItems: 'center', marginTop: 40, paddingHorizontal: 12 }}>
          <AppText palette={palette} size={18} bold style={{ textAlign: 'center' }}>{tab === 'posts' ? 'لا توجد منشورات بعد...' : 'لا توجد منشورات مؤرشفة'}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center', marginTop: 8 }}>نشر الصور والمقاطع المرئية لعرضها على صفحة ملفك الشخصي.</AppText>
        </View>
      </PageBody>

      <Pressable accessibilityRole="button" style={{ position: 'absolute', alignSelf: 'center', bottom: 92, flexDirection: 'row-reverse', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 22, borderRadius: 22, backgroundColor: palette.primary, elevation: 5 }}>
        <Icon name="camera" size={20} color="#FFFFFF" />
        <AppText palette={palette} bold size={14} color="#FFFFFF">إضافة منشور</AppText>
      </Pressable>
      <BottomTabs active="profile" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
