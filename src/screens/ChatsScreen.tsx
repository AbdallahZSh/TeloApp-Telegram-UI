// الشاشة 4: قائمة المحادثات — بحسب تصميم تيليغرام (أندرويد): شعار، بحث، بطاقة، أرشيف، محادثات.

import React, { useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import type Ionicons from 'react-native-vector-icons/Ionicons';
import { AppText, BottomTabs, ConversationRow, Icon } from '../components';
import type { Conversation, Palette, ScreenName } from '../types';

// شعار تيليغرام المحلي.
const logo = require('../../assets/telegram-logo.png');

// صف خاص (المحادثات المؤرشفة / الرسائل المحفوظة): أيقونة دائرية + عنوان + معاينة.
function SpecialRow({ glyph, color, title, preview, time, badge, palette }: {
  glyph: keyof typeof Ionicons.glyphMap; // أيقونة الدائرة
  color: string; // لون الدائرة
  title: string; // العنوان
  preview: string; // معاينة
  time?: string; // الوقت
  badge?: string; // شارة رمادية (عدد)
  palette: Palette; // الألوان
}) {
  return (
    <View style={{ minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ width: 49, alignItems: 'center', gap: 7 }}>
        {time ? <AppText palette={palette} size={12} color={palette.muted}>{time}</AppText> : null}
        {badge ? <View style={{ minWidth: 24, height: 24, borderRadius: 12, backgroundColor: '#B0B7C2', alignItems: 'center', justifyContent: 'center' }}><AppText palette={palette} size={12} color="#FFFFFF" bold>{badge}</AppText></View> : null}
      </View>
      <View style={{ flex: 1, alignItems: 'flex-end' }}>
        <AppText palette={palette} bold size={15}>{title}</AppText>
        <AppText palette={palette} size={13} color={palette.muted} numberOfLines={1}>{preview}</AppText>
      </View>
      <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={glyph} size={26} color="#FFFFFF" />
      </View>
    </View>
  );
}

export function ChatsScreen({ palette, conversations, mutedIds, onOpen, onSearch, onCompose, onNavigate }: {
  palette: Palette; // ألوان السمة
  conversations: Conversation[]; // كل المحادثات
  mutedIds: string[]; // معرفات المحادثات المكتومة
  onOpen: (conversation: Conversation) => void; // فتح محادثة
  onSearch: () => void; // فتح البحث العام
  onCompose: () => void; // فتح شاشة الرسالة الجديدة
  onNavigate: (screen: ScreenName) => void; // التنقل بين التبويبات
}) {
  // هل أُغلقت بطاقة "إضافة يوم ميلادك"؟
  const [birthdayClosed, setBirthdayClosed] = useState(false);
  // المحادثات المثبّتة تظهر أولاً ثم بقية المحادثات بنفس ترتيبها.
  const sorted = [...conversations.filter((c) => c.pinned), ...conversations.filter((c) => !c.pinned)];
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingTop: 10, paddingBottom: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Image source={logo} style={{ width: 34, height: 34 }} />
          <AppText palette={palette} size={21} bold color={palette.primary} style={{ writingDirection: 'ltr' }}>Telegram</AppText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="lock-open-outline" size={22} color={palette.text} />
          <Icon name="ellipsis-vertical" size={20} color={palette.text} />
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="search" onPress={onSearch} style={{ height: 40, borderRadius: 20, backgroundColor: palette.soft, flexDirection: 'row-reverse', alignItems: 'center', paddingHorizontal: 16, gap: 10, marginTop: 6, marginBottom: 10 }}>
          <Icon name="search" size={19} color={palette.muted} />
          <AppText palette={palette} size={14} color={palette.muted}>Search Chats</AppText>
        </Pressable>

        {!birthdayClosed ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: palette.surface, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 9, marginBottom: 8 }}>
            <Pressable accessibilityRole="button" accessibilityLabel="إغلاق" onPress={() => setBirthdayClosed(true)} style={{ padding: 6 }}>
              <Icon name="close" size={22} color={palette.muted} />
            </Pressable>
            <View style={{ flex: 1 }}>
              <AppText palette={palette} bold size={14}>إضافة يوم ميلادك! 🎂</AppText>
              <AppText palette={palette} size={12} color={palette.muted}>إعلام جهات اتصالك عند احتفالك!</AppText>
            </View>
          </View>
        ) : null}

        <SpecialRow glyph="archive" color="#B0BEC9" title="المحادثات المؤرشفة" preview="قناة منوعات، مجموعة قديمة…" badge="٩" palette={palette} />
        <SpecialRow glyph="bookmark-outline" color={palette.primary} title="الرسائل المحفوظة" preview="تذكير: موعد تسليم المشروع" time="الأحد" palette={palette} />

        {sorted.map((conversation) => (
          <ConversationRow
            key={conversation.id}
            name={conversation.name}
            initials={conversation.initials}
            color={conversation.color}
            preview={conversation.preview}
            time={conversation.time}
            unread={conversation.unread}
            pinned={conversation.pinned}
            muted={mutedIds.includes(conversation.id)}
            palette={palette}
            onPress={() => onOpen(conversation)}
          />
        ))}
      </ScrollView>

      <View style={{ position: 'absolute', left: 18, bottom: 92, alignItems: 'center', gap: 12 }}>
        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: palette.surface, alignItems: 'center', justifyContent: 'center', elevation: 3 }}>
          <Icon name="camera-outline" size={20} color={palette.text} />
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="رسالة جديدة" onPress={onCompose} style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: palette.primary, alignItems: 'center', justifyContent: 'center', elevation: 5 }}>
          <MaterialCommunityIcons name="message-plus" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
      <BottomTabs active="chats" palette={palette} onNavigate={onNavigate} />
    </View>
  );
}
