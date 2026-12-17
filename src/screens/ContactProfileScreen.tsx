// الشاشة 9: ملف جهة الاتصال — الصورة والاسم والحالة واسم المستخدم والإشعارات.

import React from 'react';
import { Switch, View } from 'react-native';
import { AppText, Avatar, InfoCard, PageBody, PageHeader, PrimaryButton, SettingRow } from '../components';
import type { Palette, Person } from '../types';

export function ContactProfileScreen({ palette, person, notificationsOn, onToggleNotifications, onBack, onReturnToChat, onOpenMedia }: {
  palette: Palette; // ألوان السمة
  person: Person; // جهة الاتصال المعروضة
  notificationsOn: boolean; // هل إشعارات هذه المحادثة مفعّلة
  onToggleNotifications: (on: boolean) => void; // تبديل الإشعارات
  onBack: () => void; // الرجوع
  onReturnToChat: () => void; // العودة إلى المحادثة
  onOpenMedia: () => void; // فتح الوسائط المشتركة
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="المعلومات" palette={palette} onBack={onBack} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 14 }}>
          <Avatar initials={person.initials} color={person.color} size={104} label={person.name} />
          <AppText palette={palette} size={22} bold style={{ marginTop: 12, textAlign: 'center' }}>{person.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center' }}>{person.status}</AppText>
        </View>
        <InfoCard palette={palette}>
          <SettingRow title="اسم المستخدم" subtitle={person.username} palette={palette} />
          <SettingRow title="رقم الهاتف" subtitle={person.phone} palette={palette} />
          <SettingRow
            title="الإشعارات"
            subtitle={notificationsOn ? 'مفعّلة' : 'مكتومة'}
            palette={palette}
            trailing={<Switch value={notificationsOn} onValueChange={onToggleNotifications} trackColor={{ true: palette.primary }} />}
          />
        </InfoCard>
        <PrimaryButton title="الوسائط والملفات والروابط" palette={palette} onPress={onOpenMedia} secondary style={{ marginBottom: 10 }} />
        <PrimaryButton title="العودة إلى المحادثة" palette={palette} onPress={onReturnToChat} />
      </PageBody>
    </View>
  );
}
