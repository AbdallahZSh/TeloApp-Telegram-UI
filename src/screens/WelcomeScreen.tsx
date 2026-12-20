// الشاشة 1: الترحيب — الشعار ونص تعريفي وزر "ابدأ المراسلة".

import React from 'react';
import { Image, View } from 'react-native';
import { AppText, PrimaryButton } from '../components';
import type { Palette } from '../types';

// شعار تيليغرام المحلي (ملف داخل assets).
const logo = require('../../assets/telegram-logo.png');

export function WelcomeScreen({ palette, onStart }: {
  palette: Palette; // ألوان السمة
  onStart: () => void; // الانتقال إلى شاشة رقم الهاتف
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.surface, padding: 28, justifyContent: 'center', alignItems: 'center' }}>
      <Image source={logo} style={{ width: 150, height: 150, marginBottom: 30 }} />
      <AppText palette={palette} size={28} bold style={{ textAlign: 'center' }}>تيليغرام</AppText>
      <AppText palette={palette} size={15} color={palette.muted} style={{ textAlign: 'center', marginTop: 10, marginBottom: 40 }}>
        تطبيق المراسلة الأسرع والأكثر أماناً، متاح لك على أجهزتك جميعاً.
      </AppText>
      <PrimaryButton title="ابدأ المراسلة" palette={palette} onPress={onStart} style={{ alignSelf: 'stretch' }} />
    </View>
  );
}
