// نقطة البداية: تحتفظ بحالة التطبيق (التنقل، المحادثات، المظهر) وتعرض الشاشة الحالية.

import React, { useEffect, useState } from 'react';
import { BackHandler, SafeAreaView, StatusBar } from 'react-native';
import { COUNTRIES, DEMO_PHONE, INITIAL_CONVERSATIONS } from './src/data';
import type { ChatMessage, Conversation, Country, Person, Route, ScreenName, ThemeMode } from './src/types';
import { buildPalette, currentTime, findPerson } from './src/utils';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { PhoneScreen } from './src/screens/PhoneScreen';
import { CodeScreen } from './src/screens/CodeScreen';
import { ChatsScreen } from './src/screens/ChatsScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { ContactsScreen } from './src/screens/ContactsScreen';
import { NewMessageScreen } from './src/screens/NewMessageScreen';
import { PrivateChatScreen } from './src/screens/PrivateChatScreen';
import { ContactProfileScreen } from './src/screens/ContactProfileScreen';
import { SharedMediaScreen } from './src/screens/SharedMediaScreen';
import { MediaViewerScreen } from './src/screens/MediaViewerScreen';
import { GroupChatScreen } from './src/screens/GroupChatScreen';
import { GroupInfoScreen } from './src/screens/GroupInfoScreen';
import { SelectMembersScreen } from './src/screens/SelectMembersScreen';
import { GroupDetailsScreen } from './src/screens/GroupDetailsScreen';
import { ChannelFeedScreen } from './src/screens/ChannelFeedScreen';
import { ChannelInfoScreen } from './src/screens/ChannelInfoScreen';
import { CreateChannelScreen } from './src/screens/CreateChannelScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { ChatAppearanceScreen } from './src/screens/ChatAppearanceScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';

export default function App() {
  // الشاشة الحالية (تبدأ بالترحيب).
  const [route, setRoute] = useState<Route>({ screen: 'welcome' });
  // سجل الشاشات السابقة لزر الرجوع.
  const [history, setHistory] = useState<Route[]>([]);
  // الدولة المختارة في شاشة رقم الهاتف.
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  // رقم الهاتف المُدخل.
  const [phone, setPhone] = useState(DEMO_PHONE);
  // كل المحادثات (محلية، تتغير عند إرسال الرسائل أو الإنشاء).
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  // معرفات المحادثات المكتومة (القيمة الابتدائية من البيانات).
  const [mutedIds, setMutedIds] = useState<string[]>(INITIAL_CONVERSATIONS.filter((c) => c.muted).map((c) => c.id));
  // معرفات جهات الاتصال المحددة لمجموعة جديدة.
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  // السمة الحالية.
  const [theme, setTheme] = useState<ThemeMode>('light');
  // لون التمييز.
  const [accent, setAccent] = useState('#2196F3');
  // حجم نص الرسائل.
  const [textSize, setTextSize] = useState(15);

  // لوحة الألوان الناتجة عن السمة ولون التمييز.
  const palette = buildPalette(theme, accent);
  // الرقم كما يُعرض للمستخدم (رمز الدولة + الرقم).
  const fullPhone = `${country.dial} ${phone}`;
  // المحادثة المرتبطة بالمسار الحالي (إن وُجدت).
  const conversation = conversations.find((c) => c.id === route.conversationId);
  // جهة الاتصال المرتبطة بالمسار الحالي (إن وُجدت).
  const contact = findPerson(route.contactId);

  // ينتقل إلى شاشة جديدة ويحفظ الحالية في السجل.
  const go = (next: Route) => {
    setHistory((items) => [...items, route]);
    setRoute(next);
  };

  // يرجع إلى الشاشة السابقة؛ يرجع false إذا لم يكن هناك سجل.
  const back = (): boolean => {
    if (history.length === 0) return false;
    setRoute(history[history.length - 1]);
    setHistory((items) => items.slice(0, -1));
    return true;
  };

  // ينتقل إلى شاشة رئيسية (تبويب) ويمسح السجل.
  const navigateRoot = (screen: ScreenName) => {
    setHistory([]);
    setRoute({ screen });
  };

  // يعرض شاشة بعد الإنشاء ويجعل الرجوع منها يعود إلى قائمة المحادثات.
  const resetTo = (next: Route) => {
    setHistory([{ screen: 'chats' }]);
    setRoute(next);
  };

  // زر الرجوع في أندرويد: يرجع في السجل، أو يخرج من التطبيق في الشاشات الرئيسية.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', back);
    return () => subscription.remove();
  });

  // يفتح المحادثة المناسبة حسب نوعها ويصفّر عدّاد غير المقروء.
  const openConversation = (target: Conversation) => {
    setConversations((items) => items.map((c) => (c.id === target.id ? { ...c, unread: undefined } : c)));
    if (target.kind === 'private') go({ screen: 'privateChat', conversationId: target.id, contactId: target.contactId });
    else if (target.kind === 'group') go({ screen: 'groupChat', conversationId: target.id });
    else go({ screen: 'channelFeed', conversationId: target.id });
  };

  // يفتح محادثة خاصة مع جهة اتصال (تُنشأ فعلياً عند إرسال أول رسالة).
  const openContact = (person: Person) => {
    go({ screen: 'privateChat', conversationId: `private-${person.id}`, contactId: person.id });
  };

  // يضيف رسالة صادرة محلياً؛ وينشئ المحادثة الخاصة إن لم تكن موجودة.
  const sendMessage = (conversationId: string, text: string) => {
    // الرسالة الجديدة.
    const message: ChatMessage = { id: `msg-${Date.now()}`, text, outgoing: true, time: currentTime(), day: 'اليوم', read: false };
    setConversations((items) => {
      if (items.some((c) => c.id === conversationId)) {
        return items.map((c) => (c.id === conversationId ? { ...c, preview: text, time: message.time, messages: [...c.messages, message] } : c));
      }
      // محادثة خاصة جديدة مع جهة الاتصال.
      const person = findPerson(conversationId.replace('private-', ''));
      if (!person) return items;
      const created: Conversation = { id: conversationId, name: person.name, initials: person.initials, color: person.color, kind: 'private', preview: text, time: message.time, contactId: person.id, messages: [message] };
      return [created, ...items];
    });
  };

  // يبدّل تفاعلاً (reaction) على منشور في قناة.
  const toggleReaction = (conversationId: string, messageId: string, emoji: string) => {
    setConversations((items) => items.map((c) => c.id !== conversationId ? c : {
      ...c,
      messages: c.messages.map((m) => m.id !== messageId ? m : {
        ...m,
        reactions: (m.reactions ?? []).map((r) => r.emoji !== emoji ? r : { ...r, mine: !r.mine, count: r.count + (r.mine ? -1 : 1) }),
      }),
    }));
  };

  // يفعّل/يكتم إشعارات محادثة.
  const setNotifications = (id: string, on: boolean) => {
    setMutedIds((ids) => (on ? ids.filter((x) => x !== id) : [...ids, id]));
  };

  // يحدد/يلغي تحديد عضو في المجموعة الجديدة.
  const toggleMember = (id: string) => {
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  };

  // ينشئ مجموعة بالاسم المُدخل والأعضاء المحددين (وأنت المشرف) ثم يفتحها.
  const createGroup = (name: string) => {
    // رسالة النظام الأولى.
    const intro: ChatMessage = { id: `sys-${Date.now()}`, text: `أنشأت المجموعة «${name}»`, outgoing: false, time: currentTime(), day: 'اليوم', system: true };
    // المجموعة الجديدة.
    const group: Conversation = {
      id: `group-${Date.now()}`, name, initials: name.charAt(0), color: '#2D89CB', kind: 'group',
      preview: intro.text, time: intro.time, members: [...selectedIds, 'me'], adminId: 'me',
      description: 'مجموعة جديدة.', messages: [intro],
    };
    setConversations((items) => [group, ...items]);
    setSelectedIds([]);
    resetTo({ screen: 'groupChat', conversationId: group.id });
  };

  // ينشئ قناة بالاسم والوصف المُدخلين ثم يفتح موجزها.
  const createChannel = (name: string, description: string) => {
    // منشور ترحيبي أول.
    const welcome: ChatMessage = {
      id: `post-${Date.now()}`, text: `أهلاً بكم في قناة «${name}».`, outgoing: false, time: currentTime(), day: 'اليوم', views: 1,
      reactions: [{ emoji: '👍', count: 0, mine: false }, { emoji: '❤️', count: 0, mine: false }, { emoji: '🔥', count: 0, mine: false }],
    };
    // القناة الجديدة.
    const channel: Conversation = {
      id: `channel-${Date.now()}`, name, initials: name.charAt(0), color: '#9371CD', kind: 'channel',
      preview: welcome.text, time: welcome.time, description, subscribers: 1,
      link: `t.me/channel_${String(Date.now()).slice(-6)}`, messages: [welcome],
    };
    setConversations((items) => [channel, ...items]);
    resetTo({ screen: 'channelFeed', conversationId: channel.id });
  };

  // يبني الشاشة الحالية.
  const renderScreen = () => {
    switch (route.screen) {
      case 'welcome':
        return <WelcomeScreen palette={palette} onStart={() => go({ screen: 'phone' })} />;
      case 'phone':
        return <PhoneScreen palette={palette} country={country} phone={phone} onSelectCountry={setCountry} onChangePhone={setPhone} onContinue={() => go({ screen: 'code' })} onBack={back} />;
      case 'code':
        return <CodeScreen palette={palette} phoneDisplay={fullPhone} onVerified={() => navigateRoot('chats')} onEditNumber={back} />;
      case 'chats':
        return <ChatsScreen palette={palette} conversations={conversations} mutedIds={mutedIds} onOpen={openConversation} onSearch={() => go({ screen: 'search' })} onCompose={() => go({ screen: 'newMessage' })} onNavigate={navigateRoot} />;
      case 'search':
        return <SearchScreen palette={palette} conversations={conversations} onBack={back} onOpen={openConversation} />;
      case 'contacts':
        return <ContactsScreen palette={palette} onOpenContact={openContact} onSearch={() => go({ screen: 'search' })} onNavigate={navigateRoot} />;
      case 'newMessage':
        return <NewMessageScreen palette={palette} onBack={back} onNewGroup={() => { setSelectedIds([]); go({ screen: 'selectMembers' }); }} onNewChannel={() => go({ screen: 'createChannel' })} onOpenContact={openContact} />;
      case 'privateChat':
        return contact && route.conversationId ? (
          <PrivateChatScreen palette={palette} person={contact} messages={conversation?.messages ?? []} textSize={textSize} onBack={back} onOpenProfile={() => go({ screen: 'contactProfile', contactId: contact.id })} onSend={(text) => sendMessage(route.conversationId!, text)} />
        ) : null;
      case 'contactProfile':
        return contact ? (
          <ContactProfileScreen
            palette={palette}
            person={contact}
            notificationsOn={!mutedIds.includes(`private-${contact.id}`)}
            onToggleNotifications={(on) => setNotifications(`private-${contact.id}`, on)}
            onBack={back}
            onReturnToChat={() => {
              // إن جئنا من نفس المحادثة نرجع إليها، وإلا نفتحها.
              const previous = history[history.length - 1];
              if (previous?.screen === 'privateChat' && previous.contactId === contact.id) back();
              else openContact(contact);
            }}
            onOpenMedia={() => go({ screen: 'sharedMedia', contactId: contact.id })}
          />
        ) : null;
      case 'sharedMedia':
        return <SharedMediaScreen palette={palette} title={contact?.name ?? conversation?.name ?? ''} onBack={back} onOpenImage={(index) => go({ ...route, screen: 'mediaViewer', mediaIndex: index })} />;
      case 'mediaViewer':
        return <MediaViewerScreen palette={palette} index={route.mediaIndex ?? 0} onChangeIndex={(index) => setRoute({ ...route, mediaIndex: index })} onBack={back} />;
      case 'groupChat':
        return conversation ? (
          <GroupChatScreen palette={palette} conversation={conversation} textSize={textSize} onBack={back} onOpenInfo={() => go({ screen: 'groupInfo', conversationId: conversation.id })} onSend={(text) => sendMessage(conversation.id, text)} />
        ) : null;
      case 'groupInfo':
        return conversation ? (
          <GroupInfoScreen palette={palette} conversation={conversation} onBack={back} onOpenMedia={() => go({ screen: 'sharedMedia', conversationId: conversation.id })} onOpenMember={(person) => go({ screen: 'contactProfile', contactId: person.id })} />
        ) : null;
      case 'selectMembers':
        return <SelectMembersScreen palette={palette} selectedIds={selectedIds} onToggle={toggleMember} onNext={() => go({ screen: 'groupDetails' })} onBack={back} />;
      case 'groupDetails':
        return <GroupDetailsScreen palette={palette} memberIds={selectedIds} onCreate={createGroup} onBack={back} />;
      case 'channelFeed':
        return conversation ? (
          <ChannelFeedScreen palette={palette} conversation={conversation} onBack={back} onOpenInfo={() => go({ screen: 'channelInfo', conversationId: conversation.id })} onToggleReaction={(messageId, emoji) => toggleReaction(conversation.id, messageId, emoji)} />
        ) : null;
      case 'channelInfo':
        return conversation ? (
          <ChannelInfoScreen palette={palette} conversation={conversation} notificationsOn={!mutedIds.includes(conversation.id)} onToggleNotifications={(on) => setNotifications(conversation.id, on)} onBack={back} onReturnToFeed={back} />
        ) : null;
      case 'createChannel':
        return <CreateChannelScreen palette={palette} onCreate={createChannel} onBack={back} />;
      case 'settings':
        return <SettingsScreen palette={palette} phone={fullPhone} onOpenAppearance={() => go({ screen: 'chatAppearance' })} onNavigate={navigateRoot} />;
      case 'profile':
        return <ProfileScreen palette={palette} phone={fullPhone} onNavigate={navigateRoot} />;
      case 'chatAppearance':
        return <ChatAppearanceScreen palette={palette} theme={theme} accent={accent} textSize={textSize} onThemeChange={setTheme} onAccentChange={setAccent} onTextSizeChange={setTextSize} onBack={back} />;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.surface }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={palette.surface} />
      {renderScreen()}
    </SafeAreaView>
  );
}
