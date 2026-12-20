// دوال مساعدة صغيرة يستخدمها التطبيق.

import { DARK_BASE, LIGHT_BASE, ME, PEOPLE } from './data';
import type { Palette, Person, ThemeMode } from './types';

// يبحث عن شخص (جهة اتصال أو المستخدم الحالي) بمعرفه.
export function findPerson(id?: string): Person | undefined {
  if (!id) return undefined;
  if (id === ME.id) return ME;
  return PEOPLE.find((person) => person.id === id);
}

// ترتيب الحروف العربية لاستخدامه في الفرز الأبجدي.
const ARABIC_LETTERS = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';

// يرجع الحرف الأول من الاسم بعد توحيد أشكال الألف (أ إ آ → ا).
function firstLetter(name: string): string {
  const letter = name.trim().charAt(0);
  return 'أإآ'.includes(letter) ? 'ا' : letter;
}

// يجمع جهات الاتصال حسب أول حرف ويرتب الحروف والأسماء أبجدياً.
export function groupByLetter(people: Person[]): { letter: string; items: Person[] }[] {
  // نسخة مرتبة: أولاً حسب ترتيب الحرف الأول، ثم حسب الاسم.
  const sorted = [...people].sort((a, b) => {
    const rankA = ARABIC_LETTERS.indexOf(firstLetter(a.name));
    const rankB = ARABIC_LETTERS.indexOf(firstLetter(b.name));
    if (rankA !== rankB) return rankA - rankB;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });
  // المجموعات الناتجة، كل مجموعة لها حرف وقائمة أشخاص.
  const groups: { letter: string; items: Person[] }[] = [];
  sorted.forEach((person) => {
    const letter = firstLetter(person.name);
    const last = groups[groups.length - 1];
    if (last && last.letter === letter) last.items.push(person);
    else groups.push({ letter, items: [person] });
  });
  return groups;
}

// يحوّل رقماً كبيراً إلى صيغة مختصرة (1240 → 1.2 ألف).
export function formatCount(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, '')} ألف`;
  return String(value);
}

// يرجع الوقت الحالي بصيغة HH:MM لاستخدامه في الرسائل المرسلة.
export function currentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// يبني لوحة الألوان من السمة ولون التمييز؛ الرسائل الصادرة تأخذ لون التمييز بشفافية.
export function buildPalette(mode: ThemeMode, accent: string): Palette {
  const base = mode === 'dark' ? DARK_BASE : LIGHT_BASE;
  return { ...base, primary: accent, outgoing: `${accent}${mode === 'dark' ? '66' : '33'}` };
}

// يفتّح لوناً سداسياً (#RRGGBB) بخلطه مع الأبيض؛ يُستخدم لتدرّج الصور الرمزية.
export function lighten(hex: string, amount: number): string {
  // مكوّنات اللون الثلاثة (أحمر، أخضر، أزرق) كأرقام.
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  // كل مكوّن بعد الخلط مع 255 (الأبيض) بنسبة amount.
  const mixed = channels.map((c) => Math.round(c + (255 - c) * amount));
  return `#${mixed.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}
