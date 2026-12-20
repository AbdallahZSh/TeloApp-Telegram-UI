// الشاشة 2: رقم الهاتف — اختيار الدولة (يغيّر رمز الاتصال) وحقل الرقم وزر المتابعة.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, Icon, PageBody, PageHeader, PrimaryButton, TextField } from '../components';
import { COUNTRIES } from '../data';
import type { Country, Palette } from '../types';

export function PhoneScreen({ palette, country, phone, onSelectCountry, onChangePhone, onContinue, onBack }: {
  palette: Palette; // ألوان السمة
  country: Country; // الدولة المختارة
  phone: string; // الرقم المكتوب
  onSelectCountry: (country: Country) => void; // عند اختيار دولة جديدة
  onChangePhone: (phone: string) => void; // عند تعديل الرقم
  onContinue: () => void; // الانتقال إلى شاشة التحقق
  onBack: () => void; // الرجوع
}) {
  // هل قائمة الدول مفتوحة؟
  const [open, setOpen] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="رقم الهاتف" palette={palette} onBack={onBack} />
      <PageBody>
        <AppText palette={palette} size={14} color={palette.muted} style={{ marginBottom: 18 }}>
          اختر دولتك وأدخل رقم هاتفك لنرسل لك رمز التحقق.
        </AppText>

        <Pressable accessibilityRole="button" onPress={() => setOpen(!open)} style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', minHeight: 50, borderWidth: 1, borderColor: palette.line, borderRadius: 13, paddingHorizontal: 14, backgroundColor: palette.surface, marginBottom: 12 }}>
          <AppText palette={palette}>{country.flag}  {country.name}</AppText>
          <Icon name={open ? 'chevron-up' : 'chevron-down'} size={18} color={palette.muted} />
        </Pressable>

        {open ? (
          <View style={{ borderWidth: 1, borderColor: palette.line, borderRadius: 13, backgroundColor: palette.surface, marginBottom: 12 }}>
            {COUNTRIES.map((item) => (
              <Pressable key={item.code} onPress={() => { onSelectCountry(item); setOpen(false); }} style={{ flexDirection: 'row-reverse', justifyContent: 'space-between', padding: 13, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
                <AppText palette={palette} color={item.code === country.code ? palette.primary : palette.text}>{item.flag}  {item.name}</AppText>
                <AppText palette={palette} color={palette.muted}>{item.dial}</AppText>
              </Pressable>
            ))}
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextField palette={palette} value={phone} onChangeText={onChangePhone} keyboardType="phone-pad" placeholder="رقم الهاتف" containerStyle={{ flex: 1, marginBottom: 0 }} />
          <View style={{ width: 82, height: 50, borderWidth: 1, borderColor: palette.line, borderRadius: 13, backgroundColor: palette.surface, alignItems: 'center', justifyContent: 'center' }}>
            <AppText palette={palette} bold style={{ textAlign: 'center' }}>{country.dial}</AppText>
          </View>
        </View>

        <PrimaryButton title="متابعة" palette={palette} onPress={onContinue} disabled={phone.trim().length < 5} style={{ marginTop: 24 }} />
      </PageBody>
    </View>
  );
}
