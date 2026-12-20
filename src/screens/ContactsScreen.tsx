// الشاشة 6: جهات الاتصال — بطاقتان مدوّرتان؛ الترتيب أبجدي افتراضياً ويمكن التبديل إلى آخر ظهور.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, BottomTabs, Icon, PageBody, PersonRow, PillButtons, SquareIcon } from '../components';
import { PEOPLE } from '../data';
import type { Palette, Person, ScreenName } from '../types';
import { groupByLetter } from '../utils';

export function ContactsScreen({ palette, onOpenContact, onSearch, onNavigate }: {
  palette: Palette; // ألوان السمة
  onOpenContact: (person: Person) => void; // فتح محادثة خاصة مع الشخص
  onSearch: () => void; // فتح البحث العام
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // هل الفرز حسب آخر ظهور؟ (الافتراضي: أبجدي كما يطلب المقرر)
  const [bySeen, setBySeen] = useState(false);
  // جهات الاتصال مرتبة حسب آخر ظهور (الأحدث أولاً).
  const recent = [...PEOPLE].sort((a, b) => a.lastSeenRank - b.lastSeenRank);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, paddingTop: 12, paddingBottom: 8 }}>
        <View style={{ position: 'absolute', right: 14, top: 12 }}>
          <PillButtons palette={palette} items={[
            { glyph: 'search', label: 'بحث', onPress: onSearch },
            { glyph: 'filter', label: 'تغيير الترتيب', onPress: () => setBySeen(!bySeen) },
          ]} />
        </View>
        <AppText palette={palette} size={16} bold style={{ textAlign: 'center', marginTop: 12 }}>جهات الاتصال</AppText>
      </View>

      <PageBody contentStyle={{ paddingBottom: 150, paddingTop: 14 }}>
        <View style={{ backgroundColor: palette.surface, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 4, marginBottom: 12 }}>
          {[{ glyph: 'person-add' as const, color: '#2196F3', title: 'دعوة الأصدقاء' }, { glyph: 'call' as const, color: '#4CAF50', title: 'المكالمات الأخيرة' }].map((row) => (
            <View key={row.title} style={{ minHeight: 52, flexDirection: 'row-reverse', alignItems: 'center', gap: 14 }}>
              <SquareIcon glyph={row.glyph} color={row.color} size={30} />
              <AppText palette={palette} size={14}>{row.title}</AppText>
            </View>
          ))}
        </View>

        <View style={{ backgroundColor: palette.surface, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 12 }}>
          <AppText palette={palette} bold size={13} color={palette.primary} style={{ marginBottom: 4 }}>
            {bySeen ? 'مرتبة حسب تاريخ آخر ظهور' : 'مرتبة حسب الاسم'}
          </AppText>
          {bySeen
            ? recent.map((person) => <PersonRow key={person.id} person={person} palette={palette} borderless onPress={() => onOpenContact(person)} />)
            : groupByLetter(PEOPLE).map((group) => (
                <View key={group.letter}>
                  <AppText palette={palette} size={12} color={palette.muted} style={{ marginTop: 6 }}>{group.letter}</AppText>
                  {group.items.map((person) => <PersonRow key={person.id} person={person} palette={palette} borderless onPress={() => onOpenContact(person)} />)}
                </View>
              ))}
        </View>
      </PageBody>

      <Pressable accessibilityRole="button" accessibilityLabel="إضافة جهة اتصال" style={{ position: 'absolute', left: 18, bottom: 92, width: 50, height: 50, borderRadius: 25, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center', elevation: 5 }}>
        <Icon name="person-add" size={22} color="#FFFFFF" />
      </Pressable>
      <BottomTabs active="contacts" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
