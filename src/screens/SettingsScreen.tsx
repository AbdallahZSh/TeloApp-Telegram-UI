// الشاشة 19: الإعدادات — بحسب تصميم تيليغرام: صورة المستخدم، بطاقات، وقائمة أقسام بأيقونات ملونة.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import type Ionicons from 'react-native-vector-icons/Ionicons';
import { AppText, Avatar, BottomTabs, CircleButton, Icon, PageBody, PillButtons, SquareIcon } from '../components';
import { ME } from '../data';
import type { Palette, ScreenName } from '../types';

// صف إعداد بنص إنجليزي (يسار) وأيقونة ملونة (يمين) كما في تيليغرام.
function MenuRow({ glyph, color, title, subtitle, palette, onPress }: {
  glyph: keyof typeof Ionicons.glyphMap; // أيقونة الصف
  color: string; // لون المربع
  title: string; // العنوان
  subtitle: string; // وصف صغير
  palette: Palette; // الألوان
  onPress?: () => void; // عند الضغط
}) {
  return (
    <Pressable disabled={!onPress} onPress={onPress} style={{ minHeight: 56, flexDirection: 'row-reverse', alignItems: 'center', gap: 14 }}>
      <SquareIcon glyph={glyph} color={color} size={32} />
      <View style={{ flex: 1 }}>
        <AppText palette={palette} size={15} style={{ textAlign: 'left', writingDirection: 'ltr' }}>{title}</AppText>
        <AppText palette={palette} size={12} color={palette.muted} style={{ textAlign: 'left', writingDirection: 'ltr' }}>{subtitle}</AppText>
      </View>
    </Pressable>
  );
}

// بطاقة بيضاء مدوّرة (أكبر من InfoCard) تُستخدم في هذه الشاشة.
function Card({ children, palette }: { children: React.ReactNode; palette: Palette }) {
  return <View style={{ backgroundColor: palette.surface, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 12 }}>{children}</View>;
}

export function SettingsScreen({ palette, phone, onOpenAppearance, onNavigate }: {
  palette: Palette; // ألوان السمة
  phone: string; // رقم الهاتف الذي سُجّل به الدخول
  onOpenAppearance: () => void; // فتح شاشة مظهر المحادثات (الشاشة 20)
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // هل أُغلقت بطاقة تأكيد الرقم؟
  const [confirmed, setConfirmed] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageBody contentStyle={{ paddingBottom: 130 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <CircleButton glyph="qr-code-outline" palette={palette} label="رمز QR" />
          <PillButtons palette={palette} items={[{ glyph: 'search', label: 'بحث' }, { glyph: 'ellipsis-vertical', label: 'المزيد' }]} />
        </View>

        <View style={{ alignItems: 'center', marginTop: 4, marginBottom: 20 }}>
          <View>
            <Avatar initials={ME.initials} color={ME.color} size={92} label={ME.name} />
            <View style={{ position: 'absolute', right: -2, bottom: -2, width: 34, height: 34, borderRadius: 17, backgroundColor: palette.primary, borderWidth: 3, borderColor: palette.background, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="camera" size={16} color="#FFFFFF" />
            </View>
          </View>
          <AppText palette={palette} size={21} bold style={{ textAlign: 'center', marginTop: 8 }}>{ME.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center', writingDirection: 'ltr' }}>{phone} • {ME.username}</AppText>
        </View>

        {!confirmed ? (
          <Card palette={palette}>
            <AppText palette={palette} bold size={15} style={{ textAlign: 'center' }}>هل لا يزال {'\u2066'}{phone}{'\u2069'} رقمك؟</AppText>
            <AppText palette={palette} size={12} style={{ textAlign: 'center', marginTop: 6 }}>يرجى إبقاء رقم هاتفك محدّثًا؛ لضمان قدرتك على تسجيل الدخول إلى تيليغرام.</AppText>
            <View style={{ flexDirection: 'row-reverse', gap: 12, marginTop: 14 }}>
              {['Yes', 'لا'].map((label) => (
                <Pressable key={label} accessibilityRole="button" onPress={() => setConfirmed(true)} style={{ flex: 1, height: 42, borderRadius: 21, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center' }}>
                  <AppText palette={palette} bold size={14} color="#FFFFFF" style={{ textAlign: 'center' }}>{label}</AppText>
                </Pressable>
              ))}
            </View>
          </Card>
        ) : null}

        <Card palette={palette}>
          <AppText palette={palette} bold size={14} color={palette.primary} style={{ textAlign: 'right' }}>Accounts</AppText>
          <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 14, marginTop: 12 }}>
            <Avatar initials={ME.initials} color="#5F8F8B" size={30} label={ME.name} />
            <AppText palette={palette} bold size={15} style={{ flex: 1 }}>{ME.name}</AppText>
            <Icon name="chevron-back" size={20} color={palette.text} />
          </View>
        </Card>

        <AppText palette={palette} bold size={14} color={palette.primary} style={{ marginHorizontal: 14, marginBottom: 6 }}>Settings</AppText>
        <Card palette={palette}>
          <MenuRow glyph="person" color="#2196F3" title="Account" subtitle="Number, Username, Bio" palette={palette} />
          <MenuRow glyph="chatbubble-ellipses" color="#F5A623" title="Chat Settings" subtitle="Wallpaper, Night Mode, Animations" palette={palette} onPress={onOpenAppearance} />
          <MenuRow glyph="key" color="#4CAF50" title="Privacy & Security" subtitle="Last Seen, Devices, Passkeys" palette={palette} />
          <MenuRow glyph="volume-high" color="#E94E5C" title="Notifications" subtitle="Sounds, Calls, Badges" palette={palette} />
          <MenuRow glyph="pie-chart" color="#3F6FE0" title="Data and Storage" subtitle="Network, Auto-Download, Storage" palette={palette} />
          <MenuRow glyph="folder" color="#4DA6E8" title="Chat Folders" subtitle="Sort chats into folders" palette={palette} />
        </Card>

        <AppText palette={palette} bold size={14} color={palette.primary} style={{ marginHorizontal: 14, marginBottom: 6 }}>Help</AppText>
        <Card palette={palette}>
          <MenuRow glyph="help-circle" color="#F5A623" title="Ask a Question" subtitle="Chat with a volunteer" palette={palette} />
          <MenuRow glyph="information-circle" color="#2196F3" title="Telegram FAQ" subtitle="Answers to common questions" palette={palette} />
        </Card>
      </PageBody>
      <BottomTabs active="settings" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
