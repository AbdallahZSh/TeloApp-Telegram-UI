// الشاشة 17: معلومات القناة — الصورة والاسم والوصف والرابط العام والمشتركون ومفتاح الإشعارات.

import React from 'react';
import { Switch, View } from 'react-native';
import { AppText, Avatar, InfoCard, PageBody, PageHeader, PrimaryButton, SettingRow } from '../components';
import type { Conversation, Palette } from '../types';
import { formatCount } from '../utils';

export function ChannelInfoScreen({ palette, conversation, notificationsOn, onToggleNotifications, onBack, onReturnToFeed }: {
  palette: Palette; // ألوان السمة
  conversation: Conversation; // القناة المعروضة
  notificationsOn: boolean; // هل إشعارات القناة مفعّلة
  onToggleNotifications: (on: boolean) => void; // تبديل الإشعارات
  onBack: () => void; // الرجوع
  onReturnToFeed: () => void; // العودة إلى موجز القناة
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="معلومات القناة" palette={palette} onBack={onBack} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 14 }}>
          <Avatar initials={conversation.initials} color={conversation.color} size={104} label={conversation.name} />
          <AppText palette={palette} size={22} bold style={{ marginTop: 12, textAlign: 'center' }}>{conversation.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center' }}>{formatCount(conversation.subscribers ?? 0)} مشترك</AppText>
        </View>
        <InfoCard palette={palette}>
          <AppText palette={palette} size={12} color={palette.muted}>الوصف</AppText>
          <AppText palette={palette}>{conversation.description || 'لا يوجد وصف.'}</AppText>
        </InfoCard>
        <InfoCard palette={palette}>
          <SettingRow title="الرابط العام" subtitle={conversation.link} palette={palette} trailing={<View />} />
          <SettingRow title="الإشعارات" subtitle={notificationsOn ? 'مفعّلة' : 'مكتومة'} palette={palette} trailing={<Switch value={notificationsOn} onValueChange={onToggleNotifications} trackColor={{ true: palette.primary }} />} />
        </InfoCard>
        <PrimaryButton title="العودة إلى القناة" palette={palette} onPress={onReturnToFeed} />
      </PageBody>
    </View>
  );
}
