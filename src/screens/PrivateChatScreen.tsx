// الشاشة 8: المحادثة الخاصة — فقاعات واردة وصادرة، أوقات، علامات قراءة، وشريط كتابة.

import React from 'react';
import { View } from 'react-native';
import { Avatar, ChatThread, PageHeader } from '../components';
import type { ChatMessage, Palette, Person } from '../types';

export function PrivateChatScreen({ palette, person, messages, textSize, onBack, onOpenProfile, onSend }: {
  palette: Palette; // ألوان السمة
  person: Person; // الشخص الذي نراسله
  messages: ChatMessage[]; // رسائل المحادثة (فارغة إن لم تبدأ بعد)
  textSize: number; // حجم خط الرسائل
  onBack: () => void; // الرجوع
  onOpenProfile: () => void; // فتح الملف الشخصي عند الضغط على الرأس
  onSend: (text: string) => void; // إضافة رسالة محلياً
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader
        title={person.name}
        subtitle={person.status}
        palette={palette}
        onBack={onBack}
        onTitlePress={onOpenProfile}
        action={<Avatar initials={person.initials} color={person.color} size={38} label={person.name} />}
      />
      <ChatThread messages={messages} palette={palette} textSize={textSize} onSend={onSend} />
    </View>
  );
}
