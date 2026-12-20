// الشاشة 7: رسالة جديدة — مجموعة جديدة، قناة جديدة، وقائمة جهات الاتصال.

import React from 'react';
import { Pressable, View } from 'react-native';
import type Ionicons from 'react-native-vector-icons/Ionicons';
import { AppText, Icon, PageBody, PageHeader, PersonRow } from '../components';
import { PEOPLE } from '../data';
import type { Palette, Person } from '../types';
import { groupByLetter } from '../utils';

// صف إجراء (مجموعة/قناة) بأيقونة دائرية ملونة.
function ActionRow({ icon, title, palette, onPress }: {
  icon: keyof typeof Ionicons.glyphMap; // اسم الأيقونة
  title: string; // نص الإجراء
  palette: Palette; // ألوان السمة
  onPress: () => void; // عند الضغط
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 14, minHeight: 58, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={22} color="#FFFFFF" />
      </View>
      <AppText palette={palette} bold>{title}</AppText>
    </Pressable>
  );
}

export function NewMessageScreen({ palette, onBack, onNewGroup, onNewChannel, onOpenContact }: {
  palette: Palette; // ألوان السمة
  onBack: () => void; // الرجوع
  onNewGroup: () => void; // الانتقال لاختيار أعضاء المجموعة
  onNewChannel: () => void; // الانتقال لإنشاء قناة
  onOpenContact: (person: Person) => void; // فتح محادثة مع جهة اتصال
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="رسالة جديدة" palette={palette} onBack={onBack} />
      <PageBody>
        <ActionRow icon="people" title="مجموعة جديدة" palette={palette} onPress={onNewGroup} />
        <ActionRow icon="megaphone" title="قناة جديدة" palette={palette} onPress={onNewChannel} />
        <AppText palette={palette} bold size={14} color={palette.primary} style={{ marginTop: 16 }}>جهات الاتصال</AppText>
        {groupByLetter(PEOPLE).flatMap((group) => group.items).map((person) => (
          <PersonRow key={person.id} person={person} palette={palette} onPress={() => onOpenContact(person)} />
        ))}
      </PageBody>
    </View>
  );
}
