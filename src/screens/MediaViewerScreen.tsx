// الشاشة 11: عارض الوسائط — صورة بالحجم الكامل مع المرسل والتاريخ والتعليق، وتنقّل بين الصور.

import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { AppText, Icon } from '../components';
import { MEDIA_ITEMS } from '../data';
import type { Palette } from '../types';

export function MediaViewerScreen({ palette, index, onChangeIndex, onBack }: {
  palette: Palette; // ألوان السمة (تُستخدم للنصوص فقط)
  index: number; // رقم الصورة الحالية
  onChangeIndex: (index: number) => void; // الانتقال إلى صورة أخرى
  onBack: () => void; // العودة إلى المعرض
}) {
  // الصورة الحالية.
  const item = MEDIA_ITEMS[index];
  // هل توجد صورة سابقة؟
  const hasPrev = index > 0;
  // هل توجد صورة تالية؟
  const hasNext = index < MEDIA_ITEMS.length - 1;
  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <View style={{ minHeight: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="رجوع" onPress={onBack} style={{ width: 40, height: 44, justifyContent: 'center' }}>
          <Icon name="chevron-back" size={28} color="#FFFFFF" />
        </Pressable>
        <View style={{ flex: 1, paddingHorizontal: 8 }}>
          <AppText palette={palette} bold color="#FFFFFF">{item.sender}</AppText>
          <AppText palette={palette} size={12} color="#B8C2CC">{item.date}  ·  {index + 1} / {MEDIA_ITEMS.length}</AppText>
        </View>
      </View>

      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Image source={item.source} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
        <Pressable disabled={!hasPrev} onPress={() => onChangeIndex(index - 1)} style={{ position: 'absolute', left: 8, top: '45%', opacity: hasPrev ? 1 : 0.25, backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 22, padding: 8 }}>
          <Icon name="chevron-back" size={26} color="#FFFFFF" />
        </Pressable>
        <Pressable disabled={!hasNext} onPress={() => onChangeIndex(index + 1)} style={{ position: 'absolute', right: 8, top: '45%', opacity: hasNext ? 1 : 0.25, backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 22, padding: 8 }}>
          <Icon name="chevron-forward" size={26} color="#FFFFFF" />
        </Pressable>
      </View>

      {item.caption ? <AppText palette={palette} color="#FFFFFF" style={{ padding: 18 }}>{item.caption}</AppText> : <View style={{ height: 18 }} />}
    </View>
  );
}
