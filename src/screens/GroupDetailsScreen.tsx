// الشاشة 15: تفاصيل المجموعة — مكان صورة، حقل الاسم، وملخص الأعضاء المحددين.

import React, { useState } from 'react';
import { View } from 'react-native';
import { AppText, Avatar, Icon, InfoCard, PageBody, PageHeader, PrimaryButton, TextField } from '../components';
import type { Palette, Person } from '../types';
import { findPerson } from '../utils';

export function GroupDetailsScreen({ palette, memberIds, onCreate, onBack }: {
  palette: Palette; // ألوان السمة
  memberIds: string[]; // معرفات الأعضاء المحددين
  onCreate: (name: string) => void; // إنشاء المجموعة بالاسم المُدخل
  onBack: () => void; // الرجوع
}) {
  // اسم المجموعة الذي يكتبه المستخدم.
  const [name, setName] = useState('');
  // الأعضاء المحددون كأشخاص.
  const members = memberIds.map(findPerson).filter((p): p is Person => !!p);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="تفاصيل المجموعة" palette={palette} onBack={onBack} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 14 }}>
          <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="camera" size={38} color="#FFFFFF" />
          </View>
        </View>
        <TextField label="اسم المجموعة" palette={palette} value={name} onChangeText={setName} placeholder="اكتب اسم المجموعة" />
        <InfoCard palette={palette}>
          <AppText palette={palette} bold>الأعضاء: {members.length}</AppText>
          <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 14, marginTop: 12 }}>
            {members.map((person) => (
              <View key={person.id} style={{ alignItems: 'center', width: 64 }}>
                <Avatar initials={person.initials} color={person.color} size={44} label={person.name} />
                <AppText palette={palette} size={11} numberOfLines={1} style={{ textAlign: 'center' }}>{person.name.split(' ')[0]}</AppText>
              </View>
            ))}
          </View>
        </InfoCard>
        <PrimaryButton title="إنشاء" palette={palette} onPress={() => onCreate(name.trim())} disabled={name.trim().length === 0} />
      </PageBody>
    </View>
  );
}
