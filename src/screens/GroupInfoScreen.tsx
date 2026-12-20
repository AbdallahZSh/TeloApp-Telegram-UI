// الشاشة 13: معلومات المجموعة — الصورة والاسم والوصف وعدد الأعضاء وقائمتهم مع تمييز المشرف.

import React from 'react';
import { View } from 'react-native';
import { AppText, Avatar, InfoCard, PageBody, PageHeader, PersonRow, PrimaryButton, SectionTitle } from '../components';
import type { Conversation, Palette, Person } from '../types';
import { findPerson } from '../utils';

export function GroupInfoScreen({ palette, conversation, onBack, onOpenMedia, onOpenMember }: {
  palette: Palette; // ألوان السمة
  conversation: Conversation; // المجموعة المعروضة
  onBack: () => void; // الرجوع
  onOpenMedia: () => void; // فتح وسائط المجموعة
  onOpenMember: (person: Person) => void; // فتح ملف عضو
}) {
  // أعضاء المجموعة كأشخاص (نتجاهل المعرفات غير الموجودة).
  const members = (conversation.members ?? []).map(findPerson).filter((p): p is Person => !!p);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="معلومات المجموعة" palette={palette} onBack={onBack} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 14 }}>
          <Avatar initials={conversation.initials} color={conversation.color} size={104} label={conversation.name} />
          <AppText palette={palette} size={22} bold style={{ marginTop: 12, textAlign: 'center' }}>{conversation.name}</AppText>
          <AppText palette={palette} size={13} color={palette.muted} style={{ textAlign: 'center' }}>{members.length} أعضاء</AppText>
        </View>
        <InfoCard palette={palette}>
          <AppText palette={palette} size={12} color={palette.muted}>الوصف</AppText>
          <AppText palette={palette}>{conversation.description || 'لا يوجد وصف.'}</AppText>
        </InfoCard>
        <PrimaryButton title="الوسائط والملفات والروابط" palette={palette} onPress={onOpenMedia} secondary />
        <SectionTitle title={`الأعضاء (${members.length})`} palette={palette} />
        {members.map((person) => (
          <PersonRow
            key={person.id}
            person={person}
            palette={palette}
            onPress={() => person.id !== 'me' && onOpenMember(person)}
            subtitle={person.id === 'me' ? 'أنت' : person.status}
            trailing={person.id === conversation.adminId ? <AppText palette={palette} size={11} color={palette.primary} bold>مشرف</AppText> : undefined}
          />
        ))}
      </PageBody>
    </View>
  );
}
