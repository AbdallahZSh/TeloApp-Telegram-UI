// الشاشة 18: قناة جديدة — مكان صورة، اسم القناة، الوصف، وزر الإنشاء.

import React, { useState } from 'react';
import { View } from 'react-native';
import { Icon, PageBody, PageHeader, PrimaryButton, TextField } from '../components';
import type { Palette } from '../types';

export function CreateChannelScreen({ palette, onCreate, onBack }: {
  palette: Palette; // ألوان السمة
  onCreate: (name: string, description: string) => void; // إنشاء القناة بالاسم والوصف
  onBack: () => void; // الرجوع
}) {
  // اسم القناة.
  const [name, setName] = useState('');
  // وصف القناة.
  const [description, setDescription] = useState('');
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="قناة جديدة" palette={palette} onBack={onBack} />
      <PageBody>
        <View style={{ alignItems: 'center', marginVertical: 14 }}>
          <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="camera" size={38} color="#FFFFFF" />
          </View>
        </View>
        <TextField label="اسم القناة" palette={palette} value={name} onChangeText={setName} placeholder="اكتب اسم القناة" />
        <TextField label="الوصف" palette={palette} value={description} onChangeText={setDescription} placeholder="وصف اختياري للقناة" multiline />
        <PrimaryButton title="إنشاء القناة" palette={palette} onPress={() => onCreate(name.trim(), description.trim())} disabled={name.trim().length === 0} />
      </PageBody>
    </View>
  );
}
