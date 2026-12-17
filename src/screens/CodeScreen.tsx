// الشاشة 3: رمز التحقق — يعرض الرقم المُدخل، صناديق الرمز، وخيار تعديل الرقم.

import React, { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { AppText, PageBody, PageHeader, PrimaryButton } from '../components';
import { DEMO_CODE } from '../data';
import type { Palette } from '../types';

export function CodeScreen({ palette, phoneDisplay, onVerified, onEditNumber }: {
  palette: Palette; // ألوان السمة
  phoneDisplay: string; // الرقم كما أُدخل في الشاشة السابقة
  onVerified: () => void; // عند إدخال الرمز التجريبي الصحيح
  onEditNumber: () => void; // العودة لتعديل الرقم
}) {
  // الرمز الذي يكتبه المستخدم.
  const [code, setCode] = useState('');
  // هل الرمز المكتوب خاطئ؟
  const [error, setError] = useState(false);
  // مرجع حقل الإدخال الحقيقي (المخفي فوق الصناديق).
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  // عند اكتمال خمس خانات: إن كان الرمز صحيحاً ننتقل مباشرة، وإلا نظهر خطأ.
  useEffect(() => {
    if (code.length < DEMO_CODE.length) {
      setError(false);
      return;
    }
    if (code === DEMO_CODE) onVerified();
    else setError(true);
  }, [code]);

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="رمز التحقق" palette={palette} onBack={onEditNumber} />
      <PageBody>
        <AppText palette={palette} size={14} color={palette.muted} style={{ textAlign: 'center' }}>أرسلنا رمز التحقق إلى الرقم</AppText>
        <AppText palette={palette} size={20} bold style={{ textAlign: 'center', marginVertical: 8 }}>{phoneDisplay}</AppText>
        <Pressable onPress={onEditNumber}>
          <AppText palette={palette} color={palette.primary} style={{ textAlign: 'center', marginBottom: 28 }}>تعديل الرقم</AppText>
        </Pressable>

        <Pressable onPress={() => inputRef.current?.focus()} style={{ flexDirection: 'row', justifyContent: 'center', gap: 10 }}>
          {Array.from({ length: DEMO_CODE.length }).map((_, index) => (
            <View key={index} style={{ width: 50, height: 58, borderRadius: 13, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.surface, borderColor: error ? '#DD5D62' : code.length === index ? palette.primary : palette.line }}>
              <AppText palette={palette} size={24} bold style={{ textAlign: 'center' }}>{code[index] ?? ''}</AppText>
            </View>
          ))}
          <TextInput ref={inputRef} value={code} onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, DEMO_CODE.length))} keyboardType="number-pad" autoFocus caretHidden style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0 }} />
        </Pressable>

        {error ? <AppText palette={palette} color="#DD5D62" style={{ textAlign: 'center', marginTop: 14 }}>الرمز غير صحيح، حاول مرة أخرى.</AppText> : null}
        <AppText palette={palette} size={12} color={palette.muted} style={{ textAlign: 'center', marginTop: 18 }}>الرمز التجريبي: {DEMO_CODE}</AppText>
        <PrimaryButton title="تأكيد" palette={palette} onPress={() => { if (code === DEMO_CODE) onVerified(); }} disabled={code !== DEMO_CODE} style={{ marginTop: 22 }} />
      </PageBody>
    </View>
  );
}
