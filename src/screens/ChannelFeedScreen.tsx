// الشاشة 16: موجز القناة — منشور نصي ومنشور بصورة، مع الوقت والمشاهدات وأزرار التفاعل.

import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { Avatar, AppText, Icon, InfoCard, PageBody, PageHeader } from '../components';
import { MEDIA_ITEMS } from '../data';
import type { Conversation, Palette } from '../types';
import { formatCount } from '../utils';

export function ChannelFeedScreen({ palette, conversation, onBack, onOpenInfo, onToggleReaction }: {
  palette: Palette; // ألوان السمة
  conversation: Conversation; // القناة المعروضة
  onBack: () => void; // الرجوع
  onOpenInfo: () => void; // فتح معلومات القناة عند الضغط على الرأس
  onToggleReaction: (messageId: string, emoji: string) => void; // تبديل تفاعل على منشور
}) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <PageHeader
        title={conversation.name}
        subtitle={`${formatCount(conversation.subscribers ?? 0)} مشترك`}
        palette={palette}
        onBack={onBack}
        onTitlePress={onOpenInfo}
        action={<Avatar initials={conversation.initials} color={conversation.color} size={38} label={conversation.name} />}
      />
      <PageBody>
        {conversation.messages.map((post) => (
          <InfoCard key={post.id} palette={palette} style={{ padding: 0, overflow: 'hidden' }}>
            {post.imageIndex !== undefined ? <Image source={MEDIA_ITEMS[post.imageIndex].source} style={{ width: '100%', aspectRatio: 1.3 }} /> : null}
            <View style={{ padding: 14 }}>
              <AppText palette={palette} bold size={13} color={palette.primary}>{conversation.name}</AppText>
              <AppText palette={palette} style={{ marginTop: 4 }}>{post.text}</AppText>
              <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {(post.reactions ?? []).map((reaction) => (
                  <Pressable key={reaction.emoji} accessibilityRole="button" onPress={() => onToggleReaction(post.id, reaction.emoji)} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 11, paddingVertical: 5, borderRadius: 16, backgroundColor: reaction.mine ? palette.primary : palette.soft }}>
                    <AppText palette={palette} size={13}>{reaction.emoji}</AppText>
                    <AppText palette={palette} size={12} bold color={reaction.mine ? '#FFFFFF' : palette.text}>{reaction.count}</AppText>
                  </Pressable>
                ))}
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 }}>
                <Icon name="eye-outline" size={15} color={palette.muted} />
                <AppText palette={palette} size={11} color={palette.muted}>{formatCount(post.views ?? 0)}</AppText>
                <AppText palette={palette} size={11} color={palette.muted}>·  {post.time}</AppText>
              </View>
            </View>
          </InfoCard>
        ))}
      </PageBody>
    </View>
  );
}
