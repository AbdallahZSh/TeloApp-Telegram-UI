// الشاشة 6: جهات الاتصال — مرتبة أبجدياً مع صور وأسماء ونص الحالة.

import React from 'react';
import { View } from 'react-native';
import { AppText, BottomTabs, PageBody, PageHeader, PersonRow } from '../components';
import { PEOPLE } from '../data';
import type { Palette, Person, ScreenName } from '../types';
import { groupByLetter } from '../utils';

export function ContactsScreen({ palette, onOpenContact, onNavigate }: {
  palette: Palette; // ألوان السمة
  onOpenContact: (person: Person) => void; // فتح محادثة خاصة مع الشخص
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // جهات الاتصال مجمّعة حسب الحرف الأول ومرتبة أبجدياً.
  const groups = groupByLetter(PEOPLE);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="جهات الاتصال" palette={palette} onBack={() => onNavigate('chats')} />
      <PageBody>
        {groups.map((group) => (
          <View key={group.letter}>
            <AppText palette={palette} bold size={14} color={palette.primary} style={{ marginTop: 10, marginBottom: 2 }}>{group.letter}</AppText>
            {group.items.map((person) => (
              <PersonRow key={person.id} person={person} palette={palette} onPress={() => onOpenContact(person)} />
            ))}
          </View>
        ))}
      </PageBody>
      <BottomTabs active="contacts" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
