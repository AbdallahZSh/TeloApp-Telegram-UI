// الشاشة 19: الإعدادات — بيانات المستخدم الحالي وأقسام معنونة، مع ربط "مظهر المحادثات" بالشاشة 20.

import React from 'react';
import { View } from 'react-native';
import { AppText, Avatar, BottomTabs, InfoCard, PageBody, PageHeader, SectionTitle, SettingRow } from '../components';
import { ME } from '../data';
import type { Palette, ScreenName } from '../types';

export function SettingsScreen({ palette, phone, onOpenAppearance, onNavigate }: {
  palette: Palette; // ألوان السمة
  phone: string; // رقم الهاتف الذي سُجّل به الدخول
  onOpenAppearance: () => void; // فتح شاشة مظهر المحادثات
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="الإعدادات" palette={palette} onBack={() => onNavigate('chats')} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 12 }}>
          <Avatar initials={ME.initials} color={ME.color} size={92} label={ME.name} />
          <AppText palette={palette} size={21} bold style={{ marginTop: 10, textAlign: 'center' }}>{ME.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center' }}>{phone}  ·  {ME.username}</AppText>
        </View>

        <SectionTitle title="الحساب" palette={palette} />
        <InfoCard palette={palette}>
          <SettingRow title="رقم الهاتف" subtitle={phone} palette={palette} trailing={<View />} />
          <SettingRow title="اسم المستخدم" subtitle={ME.username} palette={palette} trailing={<View />} />
        </InfoCard>

        <SectionTitle title="الإعدادات" palette={palette} />
        <InfoCard palette={palette}>
          <SettingRow title="مظهر المحادثات" subtitle="السمة، اللون، حجم النص" palette={palette} onPress={onOpenAppearance} />
          <SettingRow title="الإشعارات والأصوات" palette={palette} />
          <SettingRow title="الخصوصية والأمان" palette={palette} />
        </InfoCard>

        <SectionTitle title="المساعدة" palette={palette} />
        <InfoCard palette={palette}>
          <SettingRow title="اسأل سؤالاً" palette={palette} />
          <SettingRow title="الأسئلة الشائعة" palette={palette} />
        </InfoCard>
      </PageBody>
      <BottomTabs active="settings" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
