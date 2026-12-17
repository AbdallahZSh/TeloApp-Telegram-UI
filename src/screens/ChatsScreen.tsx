// الشاشة 4: قائمة المحادثات — مثبّتة، مكتومة، شارة غير مقروء، مع البحث والإنشاء والتبويبات.

import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText, BottomTabs, ConversationRow, Icon, IconButton } from '../components';
import type { Conversation, Palette, ScreenName } from '../types';

export function ChatsScreen({ palette, conversations, mutedIds, onOpen, onSearch, onCompose, onNavigate }: {
  palette: Palette; // ألوان السمة
  conversations: Conversation[]; // كل المحادثات
  mutedIds: string[]; // معرفات المحادثات المكتومة
  onOpen: (conversation: Conversation) => void; // فتح محادثة
  onSearch: () => void; // فتح البحث العام
  onCompose: () => void; // فتح شاشة الرسالة الجديدة
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // المحادثات المثبّتة تظهر أولاً ثم بقية المحادثات بنفس ترتيبها.
  const sorted = [...conversations.filter((c) => c.pinned), ...conversations.filter((c) => !c.pinned)];
  return (
    <View style={{ flex: 1, backgroundColor: palette.surface }}>
      <View style={{ minHeight: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, backgroundColor: palette.surface, borderBottomWidth: 0.5, borderBottomColor: palette.line }}>
        <IconButton glyph="search" palette={palette} onPress={onSearch} label="بحث" />
        <View style={{ flex: 1 }}>
          <AppText palette={palette} size={19} bold style={{ textAlign: 'center' }}>Telo</AppText>
        </View>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 14 }}>
        {sorted.map((conversation) => {
          // هل المحادثة مكتومة؟
          const muted = mutedIds.includes(conversation.id);
          return (
            <ConversationRow
              key={conversation.id}
              name={conversation.name}
              initials={conversation.initials}
              color={conversation.color}
              preview={conversation.preview}
              time={conversation.time}
              unread={conversation.unread}
              pinned={conversation.pinned}
              muted={muted}
              palette={palette}
              onPress={() => onOpen(conversation)}
            />
          );
        })}
      </ScrollView>

      <Pressable accessibilityRole="button" accessibilityLabel="رسالة جديدة" onPress={onCompose} style={{ position: 'absolute', left: 18, bottom: 80, width: 56, height: 56, borderRadius: 28, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center', elevation: 5 }}>
        <Icon name="create" size={24} color="#FFFFFF" />
      </Pressable>
      <BottomTabs active="chats" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
