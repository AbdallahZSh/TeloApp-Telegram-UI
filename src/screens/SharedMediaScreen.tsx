// الشاشة 10: الوسائط المشتركة — ثلاثة تبويبات: وسائط (شبكة)، ملفات، روابط.

import React, { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { AppText, Icon, InfoCard, PageBody, PageHeader } from '../components';
import { MEDIA_ITEMS, SHARED_FILES, SHARED_LINKS } from '../data';
import type { Palette } from '../types';

// أسماء التبويبات الثلاثة.
type Tab = 'media' | 'files' | 'links';

export function SharedMediaScreen({ palette, title, onBack, onOpenImage }: {
  palette: Palette; // ألوان السمة
  title: string; // اسم المحادثة صاحبة الوسائط
  onBack: () => void; // الرجوع
  onOpenImage: (index: number) => void; // فتح الصورة في عارض الوسائط
}) {
  // التبويب النشط.
  const [tab, setTab] = useState<Tab>('media');
  // بيانات أزرار التبويبات.
  const tabs: { id: Tab; label: string }[] = [
    { id: 'media', label: 'الوسائط' },
    { id: 'files', label: 'الملفات' },
    { id: 'links', label: 'الروابط' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="الوسائط المشتركة" subtitle={title} palette={palette} onBack={onBack} />
      <View style={{ flexDirection: 'row-reverse', backgroundColor: palette.surface, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
        {tabs.map((item) => (
          <Pressable key={item.id} onPress={() => setTab(item.id)} style={{ flex: 1, alignItems: 'center', paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: tab === item.id ? palette.primary : 'transparent' }}>
            <AppText palette={palette} bold color={tab === item.id ? palette.primary : palette.muted}>{item.label}</AppText>
          </Pressable>
        ))}
      </View>
      <PageBody contentStyle={{ padding: tab === 'media' ? 2 : 16 }}>
        {tab === 'media' ? (
          <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 2 }}>
            {MEDIA_ITEMS.map((item, index) => (
              <Pressable key={item.id} accessibilityRole="imagebutton" onPress={() => onOpenImage(index)} style={{ width: '32.8%', aspectRatio: 1 }}>
                <Image source={item.source} style={{ width: '100%', height: '100%' }} />
              </Pressable>
            ))}
          </View>
        ) : null}
        {tab === 'files' ? SHARED_FILES.map((file) => (
          <InfoCard key={file.id} palette={palette} style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Icon name="document-text" size={30} color={palette.primary} />
            <View style={{ flex: 1 }}>
              <AppText palette={palette} bold numberOfLines={1}>{file.name}</AppText>
              <AppText palette={palette} size={12} color={palette.muted}>{file.size} · {file.date}</AppText>
            </View>
          </InfoCard>
        )) : null}
        {tab === 'links' ? SHARED_LINKS.map((link) => (
          <InfoCard key={link.id} palette={palette} style={{ marginBottom: 8 }}>
            <AppText palette={palette} bold>{link.title}</AppText>
            <AppText palette={palette} size={12} color={palette.muted}>{link.description}</AppText>
            <AppText palette={palette} size={12} color={palette.primary} style={{ writingDirection: 'ltr', textAlign: 'left', marginTop: 4 }}>{link.url}</AppText>
          </InfoCard>
        )) : null}
      </PageBody>
    </View>
  );
}
