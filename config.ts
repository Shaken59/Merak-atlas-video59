// Tüm ayarlar ve metinler burada. Videoyu düzenlemek için sadece bu dosyayı değiştirmen yeterli.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_IN_FRAMES = 30 * FPS; // 900 kare = 30 sn
export const TRANSITION_FRAMES = 12; // sahneler arası çapraz geçiş süresi

export const COLORS = {
  bg: "#07040f",
  pink: "#ff2e93",
  orange: "#ff8a3d",
  cyan: "#2ee6ff",
  purple: "#7a2cff",
  accent: "#ffd23f",
  text: "#ffffff",
};

export const FONT_FAMILY =
  '"Arial Black", "Helvetica Neue", Impact, Arial, sans-serif';

// ARKA PLAN MÜZİĞİ
// 1) public/music/bgm.mp3 dosyasını koy
// 2) src'yi aşağıdaki gibi doldur:  src: "music/bgm.mp3"
// null ise müzik eklenmez (video hata vermeden render olur).
export const MUSIC = {
  src: null as string | null,
  volume: 0.6,
  fadeInFrames: 30,
  fadeOutFrames: 45,
};

export type SceneConfig = {
  id: string;
  from: number; // başlangıç karesi
  duration: number; // kare sayısı
  kicker: string; // küçük üst etiket
  lines: string[]; // büyük başlık satırları
  accentLine?: number; // gradient renkli satırın indeksi
  footer?: string;
};

export type Caption = {
  from: number;
  to: number;
  text: string;
  highlight?: string[]; // vurgulanacak kelimeler
};

// Toplam: 90+150+180+180+180+120 = 900 kare
export const SCENES: SceneConfig[] = [
  {
    id: "hook",
    from: 0,
    duration: 90,
    kicker: "30 SANİYEDE",
    lines: ["GTA 6", "NELER", "BİLİYORUZ?"],
    accentLine: 0,
  },
  {
    id: "vice-city",
    from: 90,
    duration: 150,
    kicker: "ŞEHİR",
    lines: ["VICE CITY", "GERİ DÖNÜYOR"],
    accentLine: 0,
  },
  {
    id: "characters",
    from: 240,
    duration: 180,
    kicker: "HİKAYE",
    lines: ["İKİ BAŞROL.", "TEK HİKAYE."],
    accentLine: 1,
  },
  {
    id: "leonida",
    from: 420,
    duration: 180,
    kicker: "LEONIDA",
    lines: ["PLAJLAR.", "BATAKLIKLAR.", "GECE HAYATI."],
    accentLine: 2,
  },
  {
    id: "fans",
    from: 600,
    duration: 180,
    kicker: "HAYRANLAR",
    lines: ["HER KAREYİ", "İNCELİYOR"],
    accentLine: 1,
  },
  {
    id: "cta",
    from: 780,
    duration: 120,
    kicker: "SENCE?",
    lines: ["SEN HAZIR", "MISIN?"],
    accentLine: 1,
    footer: "YORUMLARA YAZ",
  },
];

// Altyazılar mutlak kare numarasıyla çalışır (0-900).
export const CAPTIONS: Caption[] = [
  { from: 8, to: 88, text: "GTA 6 hakkında konuşulacak çok şey var.", highlight: ["GTA", "6"] },
  { from: 96, to: 165, text: "Efsanevi Vice City geri dönüyor.", highlight: ["Vice", "City"] },
  { from: 168, to: 238, text: "Ama bu kez çok daha büyük ve canlı." },
  { from: 246, to: 330, text: "Hikaye iki başrolün etrafında şekilleniyor.", highlight: ["iki"] },
  { from: 336, to: 418, text: "Peki bu ikili neler yaşayacak?" },
  { from: 426, to: 510, text: "Leonida eyaletinde güneş hiç batmıyor gibi.", highlight: ["Leonida"] },
  { from: 516, to: 598, text: "Ama sokaklarda her şey göründüğü gibi değil." },
  { from: 606, to: 690, text: "Hayranlar fragmanın her karesini inceliyor.", highlight: ["her"] },
  { from: 696, to: 778, text: "Gizli detaylar, teoriler, ipuçları..." },
  { from: 786, to: 892, text: "Sen en çok neyi merak ediyorsun? Yorumlara yaz!", highlight: ["merak", "Yorumlara"] },
];
