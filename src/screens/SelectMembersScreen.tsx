// الشاشة 14: مجموعة جديدة — اختيار الأعضاء: قائمة قابلة للبحث، علامات اختيار، وعدّاد.

import React, { useState } from 'react';
import { View } from 'react-native';
import { AppText, PageBody, PageHeader, PersonRow, PrimaryButton, SearchBar } from '../components';
import { PEOPLE } from '../data';
import type { Palette } from '../types';
import { groupByLetter } from '../utils';

export function SelectMembersScreen({ palette, selectedIds, onToggle, onNext, onBack }: {
  palette: Palette; // ألوان السمة
  selectedIds: string[]; // معرفات الأعضاء المحددين
  onToggle: (id: string) => void; // تحديد/إلغاء تحديد عضو
  onNext: () => void; // الانتقال إلى تفاصيل المجموعة
  onBack: () => void; // الرجوع
}) {
  // نص البحث.
  const [query, setQuery] = useState('');
  // جهات الاتصال بعد تطبيق البحث.
  const filtered = PEOPLE.filter((person) => person.name.includes(query.trim()));
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="مجموعة جديدة" subtitle={`${selectedIds.length} محدد من ${PEOPLE.length}`} palette={palette} onBack={onBack} />
      <PageBody>
        <SearchBar value={query} onChangeText={setQuery} palette={palette} placeholder="ابحث في جهات الاتصال" />
        {groupByLetter(filtered).map((group) => (
          <View key={group.letter}>
            <AppText palette={palette} bold size={14} color={palette.primary} style={{ marginTop: 10 }}>{group.letter}</AppText>
            {group.items.map((person) => (
              <PersonRow key={person.id} person={person} palette={palette} checkbox selected={selectedIds.includes(person.id)} onPress={() => onToggle(person.id)} />
            ))}
          </View>
        ))}
      </PageBody>
      <View style={{ padding: 14, backgroundColor: palette.surface }}>
        <PrimaryButton title={`التالي (${selectedIds.length})`} palette={palette} onPress={onNext} disabled={selectedIds.length < 1} />
      </View>
    </View>
  );
}
