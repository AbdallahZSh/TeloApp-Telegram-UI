// الشاشة 12: محادثة المجموعة — أسماء مرسلين بألوان مميزة، فاصل تاريخ، وشريط كتابة.

import React from 'react';
import { View } from 'react-native';
import { Avatar, ChatThread, PageHeader } from '../components';
import type { Conversation, Palette } from '../types';

export function GroupChatScreen({ palette, conversation, textSize, onBack, onOpenInfo, onSend }: {
  palette: Palette; // ألوان السمة
  conversation: Conversation; // المجموعة المعروضة
  textSize: number; // حجم خط الرسائل
  onBack: () => void; // الرجوع
  onOpenInfo: () => void; // فتح معلومات المجموعة عند الضغط على الرأس
  onSend: (text: string) => void; // إضافة رسالة محلياً
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader
        title={conversation.name}
        subtitle={`${conversation.members?.length ?? 0} أعضاء`}
        palette={palette}
        onBack={onBack}
        onTitlePress={onOpenInfo}
        action={<Avatar initials={conversation.initials} color={conversation.color} size={38} label={conversation.name} />}
      />
      <ChatThread messages={conversation.messages} palette={palette} textSize={textSize} onSend={onSend} showSenders />
    </View>
  );
}
