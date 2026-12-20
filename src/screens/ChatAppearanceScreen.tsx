// الشاشة 20: مظهر المحادثات — السمة، لون التمييز، حجم النص، ومعاينة فورية.

import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText, ChatBubble, Icon, InfoCard, PageBody, PageHeader, PrimaryButton, SectionTitle } from '../components';
import { ACCENT_COLORS } from '../data';
import type { Palette, ThemeMode } from '../types';

// أصغر حجم للنص.
const MIN_SIZE = 12;
// أكبر حجم للنص.
const MAX_SIZE = 22;

export function ChatAppearanceScreen({ palette, theme, accent, textSize, onThemeChange, onAccentChange, onTextSizeChange, onBack }: {
  palette: Palette; // ألوان السمة (تتغير فوراً مع الاختيارات)
  theme: ThemeMode; // السمة الحالية
  accent: string; // لون التمييز الحالي
  textSize: number; // حجم النص الحالي
  onThemeChange: (theme: ThemeMode) => void; // تغيير السمة
  onAccentChange: (color: string) => void; // تغيير لون التمييز
  onTextSizeChange: (size: number) => void; // تغيير حجم النص
  onBack: () => void; // الرجوع
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="مظهر المحادثات" palette={palette} onBack={onBack} />
      <PageBody>
        <SectionTitle title="معاينة" palette={palette} />
        <View style={{ borderRadius: 18, padding: 12, backgroundColor: palette.chatBackground, marginBottom: 14 }}>
          <ChatBubble text="مرحباً! كيف كان يومك؟" time="09:41" outgoing={false} palette={palette} size={textSize} />
          <ChatBubble text="كان جميلاً، شكراً لسؤالك." time="09:42" outgoing read palette={palette} size={textSize} />
        </View>

        <SectionTitle title="السمة" palette={palette} />
        <View style={{ flexDirection: 'row-reverse', gap: 10, marginBottom: 12 }}>
          <PrimaryButton title="فاتح" palette={palette} onPress={() => onThemeChange('light')} secondary={theme !== 'light'} style={{ flex: 1 }} />
          <PrimaryButton title="داكن" palette={palette} onPress={() => onThemeChange('dark')} secondary={theme !== 'dark'} style={{ flex: 1 }} />
        </View>

        <SectionTitle title="لون التمييز" palette={palette} />
        <InfoCard palette={palette} style={{ flexDirection: 'row-reverse', justifyContent: 'space-between' }}>
          {ACCENT_COLORS.map((color) => (
            <Pressable key={color.value} accessibilityRole="button" accessibilityLabel={color.name} onPress={() => onAccentChange(color.value)} style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: color.value, alignItems: 'center', justifyContent: 'center' }}>
              {accent === color.value ? <Icon name="checkmark" size={20} color="#FFFFFF" /> : null}
            </Pressable>
          ))}
        </InfoCard>

        <SectionTitle title="حجم النص" palette={palette} />
        <InfoCard palette={palette} style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between' }}>
          <PrimaryButton title="أ+" palette={palette} onPress={() => onTextSizeChange(Math.min(MAX_SIZE, textSize + 1))} disabled={textSize >= MAX_SIZE} style={{ width: 70 }} />
          <AppText palette={palette} size={18} bold>{textSize}</AppText>
          <PrimaryButton title="أ−" palette={palette} onPress={() => onTextSizeChange(Math.max(MIN_SIZE, textSize - 1))} disabled={textSize <= MIN_SIZE} style={{ width: 70 }} />
        </InfoCard>
      </PageBody>
    </View>
  );
}
