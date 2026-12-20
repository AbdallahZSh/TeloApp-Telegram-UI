// الشاشة 5: البحث العام — يفلتر البيانات المحلية أثناء الكتابة ويجمع النتائج إلى محادثات ورسائل.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, Avatar, PageBody, PageHeader, SearchBar, SectionTitle } from '../components';
import type { Conversation, Palette } from '../types';

export function SearchScreen({ palette, conversations, onBack, onOpen }: {
  palette: Palette; // ألوان السمة
  conversations: Conversation[]; // كل المحادثات المحلية
  onBack: () => void; // الرجوع
  onOpen: (conversation: Conversation) => void; // فتح المحادثة المطابقة
}) {
  // نص البحث.
  const [query, setQuery] = useState('');
  // نص البحث بعد إزالة الفراغات الزائدة.
  const q = query.trim();
  // المحادثات التي يطابق اسمها النص.
  const chatResults = q ? conversations.filter((c) => c.name.includes(q)) : [];
  // الرسائل التي يطابق نصها النص (مع محادثتها).
  const messageResults = q
    ? conversations.flatMap((c) => c.messages.filter((m) => !m.system && m.text.includes(q)).map((m) => ({ conversation: c, message: m })))
    : [];

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader title="بحث" palette={palette} onBack={onBack} />
      <PageBody>
        <SearchBar value={query} onChangeText={setQuery} palette={palette} placeholder="ابحث في المحادثات والرسائل" autoFocus />

        {!q ? <AppText palette={palette} color={palette.muted} style={{ textAlign: 'center', marginTop: 40 }}>اكتب للبحث في المحادثات والرسائل.</AppText> : null}
        {q && chatResults.length === 0 && messageResults.length === 0 ? <AppText palette={palette} color={palette.muted} style={{ textAlign: 'center', marginTop: 40 }}>لا توجد نتائج.</AppText> : null}

        {chatResults.length > 0 ? <SectionTitle title="المحادثات" palette={palette} /> : null}
        {chatResults.map((c) => (
          <Pressable key={c.id} onPress={() => onOpen(c)} style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
            <Avatar initials={c.initials} color={c.color} size={46} label={c.name} />
            <View style={{ flex: 1 }}>
              <AppText palette={palette} bold>{c.name}</AppText>
              <AppText palette={palette} size={12} color={palette.muted} numberOfLines={1}>{c.preview}</AppText>
            </View>
          </Pressable>
        ))}

        {messageResults.length > 0 ? <SectionTitle title="الرسائل" palette={palette} /> : null}
        {messageResults.map(({ conversation, message }) => (
          <Pressable key={message.id} onPress={() => onOpen(conversation)} style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
            <Avatar initials={conversation.initials} color={conversation.color} size={46} label={conversation.name} />
            <View style={{ flex: 1 }}>
              <AppText palette={palette} bold>{conversation.name}</AppText>
              <AppText palette={palette} size={12} color={palette.muted} numberOfLines={1}>{message.text}</AppText>
            </View>
            <AppText palette={palette} size={11} color={palette.muted}>{message.time}</AppText>
          </Pressable>
        ))}
      </PageBody>
    </View>
  );
}
