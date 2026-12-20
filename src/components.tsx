import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { ME } from './data';
import type { ChatMessage, Palette, Person, ScreenName } from './types';
import { findPerson, lighten } from './utils';

export function AppText({
  children, palette, size = 15, bold = false, color, style, numberOfLines,
}: {
  children: ReactNode; 
  palette: Palette; 
  size?: number; 
  bold?: boolean; 
  color?: string;
  style?: StyleProp<TextStyle>; 
  numberOfLines?: number;
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{ color: color ?? palette.text, fontSize: size, fontWeight: bold ? '700' : '400', textAlign: 'right', writingDirection: 'rtl', lineHeight: size * 1.5 }, style]}
    >
      {children}
    </Text>
  );
}

export function Icon({ name, size = 22, color }: {
  name: string; 
  size?: number; 
  color: string; 
}) {
  return <Ionicons name={name} size={size} color={color} />;
}

export function Avatar({ initials, color, size = 54, label }: {
  initials: string;
  color: string; 
  size?: number; 
  label?: string;  
}) {
  return (
    <LinearGradient
      accessibilityLabel={label}
      colors={[lighten(color, 0.3), color]}
      style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }}
    >
      <Text style={{ color: '#FFFFFF', fontSize: size * (initials.length > 1 ? 0.36 : 0.44), fontWeight: '600' }}>{initials}</Text>
    </LinearGradient>
  );
}

export function CircleButton({ glyph, palette, onPress, label }: {
  glyph: keyof typeof Ionicons.glyphMap;
  palette: Palette; 
  onPress?: () => void;  
  label: string; 
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={[styles.circleButton, { backgroundColor: palette.surface }]}>
      <Icon name={glyph} size={22} color={palette.text} />
    </Pressable>
  );
}

export function PillButtons({ palette, items }: {
  palette: Palette;
  items: { glyph: keyof typeof Ionicons.glyphMap; label: string; onPress?: () => void }[];
}) {
  return (
    <View style={[styles.pill, { backgroundColor: palette.surface }]}>
      {items.map((item) => (
        <Pressable key={item.label} accessibilityRole="button" accessibilityLabel={item.label} onPress={item.onPress} style={styles.pillItem}>
          <Icon name={item.glyph} size={22} color={palette.text} />
        </Pressable>
      ))}
    </View>
  );
}

export function SquareIcon({ glyph, color, size = 46 }: {
  glyph: keyof typeof Ionicons.glyphMap;
  color: string;
  size?: number;
}) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.3, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={glyph} size={size * 0.52} color="#FFFFFF" />
    </View>
  );
}

export function PageHeader({ title, palette, onBack, action, subtitle, onTitlePress }: {
  title: string;
  palette: Palette;
  onBack: () => void; 
  action?: ReactNode;
  subtitle?: string;
  onTitlePress?: () => void;
}) {
  const titleBlock = (
    <>
      <AppText palette={palette} size={17} bold numberOfLines={1}>{title}</AppText>
      {subtitle ? <AppText palette={palette} size={11} color={palette.muted}>{subtitle}</AppText> : null}
    </>
  );
  return (
    <View style={[styles.header, { backgroundColor: palette.surface, borderBottomColor: palette.line }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="رجوع" onPress={onBack} style={styles.backButton}>
        <Icon name="chevron-back" size={26} color={palette.primary} />
      </Pressable>
      {onTitlePress ? (
        <Pressable accessibilityRole="button" onPress={onTitlePress} style={styles.headerText}>{titleBlock}</Pressable>
      ) : (
        <View style={styles.headerText}>{titleBlock}</View>
      )}
      {action ? <View style={styles.headerAction}>{action}</View> : <View style={styles.headerSpacer} />}
    </View>
  );
}

export function IconButton({ glyph, palette, onPress, label }: {
  glyph: keyof typeof Ionicons.glyphMap;
  palette: Palette; 
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.iconButton}>
      <Icon name={glyph} size={23} color={palette.primary} />
    </Pressable>
  );
}

export function PrimaryButton({ title, palette, onPress, disabled = false, secondary = false, style }: {
  title: string;
  palette: Palette;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const background = secondary ? palette.soft : palette.primary;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.primaryButton, { backgroundColor: disabled ? palette.line : background, opacity: pressed ? 0.82 : 1 }, style]}
    >
      <Text style={{ color: secondary ? palette.primary : '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' }}>{title}</Text>
    </Pressable>
  );
}

export function TextField({ label, palette, containerStyle, ...props }: TextInputProps & {
  label?: string;
  palette: Palette;
  containerStyle?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.fieldWrap, containerStyle]}>
      {label ? <AppText palette={palette} size={12} color={palette.muted} style={{ marginBottom: 7 }}>{label}</AppText> : null}
      <TextInput
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        textAlign="right"
        style={[styles.field, { color: palette.text, backgroundColor: palette.surface, borderColor: palette.line, minHeight: props.multiline ? 92 : 50 }, props.multiline ? { textAlignVertical: 'top', paddingTop: 13 } : null]}
        {...props}
      />
    </View>
  );
}

export function SearchBar({ value, onChangeText, palette, placeholder = 'بحث', autoFocus = false }: {
  value: string;
  onChangeText: (value: string) => void; 
  palette: Palette;
  placeholder?: string;
  autoFocus?: boolean; 
}) {
  return (
    <View style={[styles.searchBar, { backgroundColor: palette.soft }]}>
      <View style={{ marginHorizontal: 9 }}><Icon name="search" size={18} color={palette.muted} /></View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        autoFocus={autoFocus}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        style={{ flex: 1, color: palette.text, fontSize: 14, textAlign: 'right', paddingVertical: 10 }}
      />
    </View>
  );
}

export function PersonRow({ person, palette, onPress, subtitle, trailing, selected, checkbox = false, borderless = false }: {
  person: Person;
  palette: Palette; 
  onPress: () => void;
  subtitle?: string;
  trailing?: ReactNode;
  selected?: boolean; 
  checkbox?: boolean;
  borderless?: boolean; 
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.personRow, { borderBottomColor: palette.line, borderBottomWidth: borderless ? 0 : StyleSheet.hairlineWidth }]}>
      {checkbox ? (
        <View style={[styles.checkbox, { borderColor: selected ? palette.primary : palette.line, backgroundColor: selected ? palette.primary : 'transparent' }]}>
          {selected ? <Icon name="checkmark" size={14} color="#FFFFFF" /> : null}
        </View>
      ) : trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      <View style={styles.personCopy}>
        <AppText palette={palette} bold size={borderless ? 15 : 16}>{person.name}</AppText>
        <AppText palette={palette} size={borderless ? 12 : 13} color={palette.muted} numberOfLines={1}>{subtitle ?? person.status}</AppText>
      </View>
      <Avatar initials={person.initials} color={person.color} size={borderless ? 46 : 48} label={person.name} />
    </Pressable>
  );
}

export function ConversationRow({ name, initials, color, preview, time, unread, pinned, muted, palette, onPress }: {
  name: string; 
  initials: string;
  color: string;
  preview: string;
  time: string;
  unread?: number;
  pinned?: boolean;
  muted?: boolean; 
  palette: Palette;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.conversationRow}>
      <View style={styles.conversationMeta}>
        <AppText palette={palette} size={11} color={palette.muted}>{time}</AppText>
        {unread ? (
          <View style={[styles.unreadBadge, { backgroundColor: muted ? palette.muted : palette.primary }]}>
            <Text style={styles.unreadText}>{unread}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.personCopy}>
        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', gap: 5 }}>
          <AppText palette={palette} bold size={15} numberOfLines={1}>{name}</AppText>
          {muted ? <Icon name="volume-mute" size={14} color={palette.muted} /> : null}
          {pinned ? <Icon name="pin" size={14} color={palette.muted} /> : null}
        </View>
        <AppText palette={palette} size={13} color={palette.muted} numberOfLines={1}>{preview}</AppText>
      </View>
      <Avatar initials={initials} color={color} size={52} label={name} />
    </Pressable>
  );
}

export function ChatBubble({ text, time, outgoing, read, palette, size = 15, senderName, senderColor }: {
  text: string;
  time: string;
  outgoing: boolean;
  read?: boolean;
  palette: Palette;
  size?: number;
  senderName?: string;
  senderColor?: string;
}) {
  return (
    <View style={{
      alignSelf: outgoing ? 'flex-end' : 'flex-start', maxWidth: '84%', marginBottom: 9,
      paddingHorizontal: 13, paddingTop: 8, paddingBottom: 5, borderRadius: 16,
      borderTopRightRadius: outgoing ? 5 : 16, borderTopLeftRadius: outgoing ? 16 : 5,
      backgroundColor: outgoing ? palette.outgoing : palette.surface,
    }}>
      {senderName ? <AppText palette={palette} size={12} bold color={senderColor}>{senderName}</AppText> : null}
      <AppText palette={palette} size={size}>{text}</AppText>
      <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 4, marginTop: 1 }}>
        {outgoing ? <Icon name={read ? 'checkmark-done' : 'checkmark'} size={14} color={read ? palette.primary : palette.muted} /> : null}
        <AppText palette={palette} size={10} color={palette.muted}>{time}</AppText>
      </View>
    </View>
  );
}

export function CenterChip({ text, palette }: { text: string; palette: Palette }) {
  return (
    <View style={{ alignSelf: 'center', marginVertical: 10, borderRadius: 20, paddingHorizontal: 17, paddingVertical: 4, backgroundColor: palette.surface }}>
      <AppText palette={palette} size={11} color={palette.muted}>{text}</AppText>
    </View>
  );
}

export function MessageComposer({ palette, onSend, placeholder = 'رسالة' }: {
  palette: Palette;
  onSend: (text: string) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState('');
  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
  };
  return (
    <View style={[styles.composer, { backgroundColor: palette.surface, borderTopColor: palette.line }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="إرسال" onPress={submit} style={[styles.sendButton, { backgroundColor: draft.trim() ? palette.primary : palette.line }]}>
        <Icon name="send" size={18} color="#FFFFFF" />
      </Pressable>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        selectionColor={palette.primary}
        multiline
        style={{ flex: 1, maxHeight: 100, color: palette.text, backgroundColor: palette.soft, borderRadius: 21, paddingHorizontal: 15, paddingVertical: 9, fontSize: 15, textAlign: 'right' }}
      />
    </View>
  );
}

export function ChatThread({ messages, palette, textSize, onSend, showSenders = false }: {
  messages: ChatMessage[];
  palette: Palette;
  textSize: number;
  onSend: (text: string) => void; 
  showSenders?: boolean; 
}) {
  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView ref={scrollRef} style={{ flex: 1, backgroundColor: palette.chatBackground }} contentContainerStyle={styles.threadContent} keyboardShouldPersistTaps="handled">
        {messages.map((message, index) => {
          const newDay = index === 0 || messages[index - 1].day !== message.day;
          const sender = showSenders && !message.outgoing ? findPerson(message.senderId) : undefined;
          return (
            <React.Fragment key={message.id}>
              {newDay ? <CenterChip text={message.day} palette={palette} /> : null}
              {message.system ? (
                <CenterChip text={message.text} palette={palette} />
              ) : (
                <ChatBubble text={message.text} time={message.time} outgoing={message.outgoing} read={message.read} palette={palette} size={textSize} senderName={sender?.name} senderColor={sender?.color} />
              )}
            </React.Fragment>
          );
        })}
      </ScrollView>
      <MessageComposer palette={palette} onSend={onSend} />
    </KeyboardAvoidingView>
  );
}

export function SectionTitle({ title, palette }: { title: string; palette: Palette }) {
  return (
    <View style={styles.sectionHeading}>
      <AppText palette={palette} bold size={14} color={palette.primary}>{title}</AppText>
    </View>
  );
}

export function InfoCard({ children, palette, style }: { children: ReactNode; palette: Palette; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.line }, style]}>{children}</View>;
}

export function BottomTabs({ active, palette, onNavigate }: {
  active: ScreenName; 
  palette: Palette;
  onNavigate: (screen: ScreenName) => void; 
}) {
  const tabs: { screen: ScreenName; label: string; on: keyof typeof Ionicons.glyphMap; off: keyof typeof Ionicons.glyphMap }[] = [
    { screen: 'chats', label: 'Chats', on: 'chatbubbles', off: 'chatbubbles-outline' },
    { screen: 'contacts', label: 'Contacts', on: 'person-circle', off: 'person-circle-outline' },
    { screen: 'settings', label: 'الإعدادات', on: 'settings', off: 'settings-outline' },
    { screen: 'profile', label: 'Profile', on: 'person', off: 'person' },
  ];
  return (
    <View style={[styles.tabs, { backgroundColor: palette.surface }]}>
      {tabs.map((tab) => {
       
        const isActive = active === tab.screen;
        
        const color = isActive ? palette.primary : palette.text;
        return (
          <Pressable key={tab.screen} accessibilityRole="button" onPress={() => onNavigate(tab.screen)} style={[styles.tabItem, isActive ? { backgroundColor: `${palette.primary}1F` } : null]}>
            {tab.screen === 'profile' ? (
              <Avatar initials={ME.initials} color={ME.color} size={24} label="Profile" />
            ) : (
              <Icon name={isActive ? tab.on : tab.off} size={22} color={color} />
            )}
            <Text style={{ color, fontSize: 11, fontWeight: isActive ? '700' : '400', marginTop: 1 }}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function PageBody({ children, contentStyle }: { children: ReactNode; contentStyle?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.bodyContent, contentStyle]} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

export function SettingRow({ title, subtitle, palette, onPress, trailing }: {
  title: string;
  subtitle?: string;
  palette: Palette;
  onPress?: () => void;
  trailing?: ReactNode;
}) {
  return (
    <Pressable disabled={!onPress} onPress={onPress} style={[styles.settingRow, { borderBottomColor: palette.line }]}>
      {trailing ?? <Icon name="chevron-back" size={18} color={palette.muted} />}
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <AppText palette={palette} size={14}>{title}</AppText>
        {subtitle ? <AppText palette={palette} size={11} color={palette.muted}>{subtitle}</AppText> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { minHeight: 58, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  backButton: { width: 38, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerText: { flex: 1, alignItems: 'flex-end', paddingHorizontal: 7 },
  headerAction: { minWidth: 36, alignItems: 'center', justifyContent: 'center' },
  headerSpacer: { width: 28 },
  iconButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  primaryButton: { minHeight: 50, borderRadius: 13, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  fieldWrap: { marginBottom: 15 },
  field: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, writingDirection: 'rtl' },
  searchBar: { minHeight: 44, borderRadius: 24, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center' },
  personRow: { minHeight: 56, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 5, gap: 10 },
  personCopy: { flex: 1, alignItems: 'flex-end' },
  trailing: { minWidth: 28, alignItems: 'center', justifyContent: 'center' },
  checkbox: { width: 22, height: 22, borderWidth: 1.5, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginHorizontal: 8 },
  conversationRow: { minHeight: 70, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 12 },
  conversationMeta: { width: 49, alignItems: 'center', justifyContent: 'center', gap: 7 },
  unreadBadge: { minWidth: 20, height: 20, borderRadius: 10, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 9, paddingHorizontal: 10, paddingVertical: 8, borderTopWidth: StyleSheet.hairlineWidth },
  sendButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  threadContent: { padding: 14, paddingBottom: 8 },
  sectionHeading: { minHeight: 34, justifyContent: 'center', marginTop: 8, marginBottom: 3 },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 17, padding: 15, marginBottom: 12 },
  tabs: { position: 'absolute', left: 22, right: 22, bottom: 18, height: 58, borderRadius: 29, padding: 4, flexDirection: 'row', elevation: 8, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 3 } },
  tabItem: { flex: 1, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  circleButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  pill: { height: 44, borderRadius: 22, paddingHorizontal: 6, flexDirection: 'row', alignItems: 'center' },
  pillItem: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  bodyContent: { padding: 16, paddingBottom: 26 },
  settingRow: { minHeight: 54, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
});

