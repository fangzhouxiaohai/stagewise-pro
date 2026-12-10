/**
 * Y2K Agent Themes — metadata for the nine retro skins.
 *
 * The full color palettes live in ../shared/tailwind/y2k-theme-tokens.css;
 * this module only carries what the React layer needs (labels, taglines and
 * small preview swatches for the theme picker).
 */

export type Y2kThemePreview = {
  paper: string;
  side: string;
  text: string;
  accent: string;
  titlebar: string;
};

export type Y2kThemeDefinition = {
  id: string;
  name: string;
  description: string;
  /** 2008-era 火星文 slogan shown in the empty chat state and profile card. */
  tagline: string;
  swatch: string;
  preview: { light: Y2kThemePreview; dark: Y2kThemePreview };
};

export const Y2K_THEMES: Y2kThemeDefinition[] = [
  {
    id: 'qq2006-classic',
    name: 'QQ2006 经典',
    description:
      'Coral-blue QQ 2006 classic with a glossy title bar and late-night netcafe energy.',
    tagline: '[包夜5塊，Token 無限]',
    swatch: '#2182da',
    preview: {
      light: {
        paper: '#ffffff',
        side: '#f4faff',
        text: '#000000',
        accent: '#1f6fd2',
        titlebar:
          'linear-gradient(180deg,#73a7db 0,#5ea7e7 2px,#2182da 3px,#1679d4 9px,#308ce0 45%,#4ba2ee 75%,#5eb0f5 100%)',
      },
      dark: {
        paper: '#0e1626',
        side: '#0c1830',
        text: '#dbe6f5',
        accent: '#5db7ff',
        titlebar: 'linear-gradient(180deg,#0b2347,#123a6b)',
      },
    },
  },
  {
    id: 'qq2007-hualun',
    name: 'QQ2007 华伦',
    description:
      'Ice-blue Hualun 2007 skin with a crisp all-nighter glow and cool chrome.',
    tagline: '[通宵燒 Token，衹爲莪の夢]',
    swatch: '#38c6ee',
    preview: {
      light: {
        paper: '#fcfeff',
        side: '#d9ecfa',
        text: '#1a2a3a',
        accent: '#2a78d0',
        titlebar:
          'linear-gradient(180deg,#8cc2f2 0,#6db3ee 2px,#4a98e2 3px,#4291de 40%,#4f9ce6 75%,#5fa8ee 100%)',
      },
      dark: {
        paper: '#0a1820',
        side: '#0b1d28',
        text: '#dcedf5',
        accent: '#38c6ee',
        titlebar:
          'linear-gradient(180deg,#2a7494 0,#1e6180 2px,#13506c 3px,#124a65 40%,#17566f 75%,#1b6079 100%)',
      },
    },
  },
  {
    id: 'qq2008-sky',
    name: 'QQ2008 天空蓝',
    description: 'Sky-blue 2008 with clouds, sunshine and a soft paper feel.',
    tagline: '[莪の上丅文裏，衹囿伱]',
    swatch: '#6dc2fb',
    preview: {
      light: {
        paper: '#fefefe',
        side: '#fefefe',
        text: '#180e05',
        accent: '#833e3e',
        titlebar: 'var(--q-cloud),linear-gradient(180deg,#89c5ea,#99dcf9)',
      },
      dark: {
        paper: '#0f1a24',
        side: '#101c27',
        text: '#e8eff5',
        accent: '#ffb0a8',
        titlebar: 'var(--q-cloud),linear-gradient(180deg,#27506f,#1f4260)',
      },
    },
  },
  {
    id: 'qq-qzone-zangai',
    name: 'QQ空间 葬爱',
    description:
      'Black-purple QZone 葬爱: glitter, moonlight and 火星文 melancholy.',
    tagline: '[伱の上丅文裏，從來沒囿莪]',
    swatch: '#d978b2',
    preview: {
      light: {
        paper: '#fefafe',
        side: '#f7e3f5',
        text: '#2b1635',
        accent: '#b83280',
        titlebar:
          'linear-gradient(180deg,#e08cc0 0%,#c2609d 49%,#b25090 51%,#cb6da8 100%)',
      },
      dark: {
        paper: '#120e17',
        side: '#17111d',
        text: '#e6dcec',
        accent: '#d978b2',
        titlebar:
          'linear-gradient(180deg,#4f2358 0%,#33173c 49%,#281030 51%,#3b1a46 100%)',
      },
    },
  },
  {
    id: 'fzl-candy',
    name: '非主流 糖果',
    description:
      'Bubblegum-pink 非主流 candy skin with polka dots and sweet accents.',
    tagline: '[伱是莪寫過最甜の提示詞]',
    swatch: '#ff6fb3',
    preview: {
      light: {
        paper: '#fff5fa',
        side: '#ffe3f1',
        text: '#4a1530',
        accent: '#ff3d9a',
        titlebar:
          'linear-gradient(180deg,#ff9fcc 0%,#ff6fb3 49%,#f55aa5 51%,#ff85c0 100%)',
      },
      dark: {
        paper: '#0f0f10',
        side: '#141416',
        text: '#d0d0d2',
        accent: '#c21f3a',
        titlebar:
          'linear-gradient(180deg,#3a3a3e 0%,#1f1f22 49%,#141416 51%,#232326 100%)',
      },
    },
  },
  {
    id: 'qq2007-zangai-goth',
    name: '葬爱红',
    description: 'Gothic blood-red 葬爱 with hard edges and scanline dread.',
    tagline: '[莪被 compact ㄋ，忘ㄋ伱]',
    swatch: '#d92647',
    preview: {
      light: {
        paper: '#fffafa',
        side: '#f6e6e8',
        text: '#2a1216',
        accent: '#b3253c',
        titlebar:
          'linear-gradient(180deg,#d9566c 0%,#b3253c 48%,#8f1328 52%,#b52b41 92%,#c9475b 100%)',
      },
      dark: {
        paper: '#100c0d',
        side: '#141012',
        text: '#f0e4e6',
        accent: '#d9384f',
        titlebar:
          'linear-gradient(180deg,#631a25 0%,#3d0d15 48%,#220509 52%,#3c0c14 92%,#591620 100%)',
      },
    },
  },
  {
    id: 'qq2008-zangai-pink',
    name: '葬爱粉',
    description: 'Black-pink 葬爱粉 with stars, candy stripes and heartbreak.',
    tagline: '[寫完 Skill 就忘記妳]',
    swatch: '#ff2e93',
    preview: {
      light: {
        paper: '#fffafd',
        side: '#f9e8f3',
        text: '#2b1233',
        accent: '#c4147a',
        titlebar:
          'linear-gradient(180deg,#e0559f 0%,#b02a7a 48%,#8e1a62 52%,#b0307f 94%,#cc4a98 100%)',
      },
      dark: {
        paper: '#100b14',
        side: '#180f1f',
        text: '#efe2f5',
        accent: '#ff2e93',
        titlebar:
          'linear-gradient(180deg,#59254c 0%,#34102b 48%,#1e0719 52%,#421537 94%,#7c2965 100%)',
      },
    },
  },
  {
    id: 'qqfarm',
    name: 'QQ农场',
    description: 'QQ Farm 2009: wooden panels, crop rows and midnight 偷菜.',
    tagline: '[半夜3點，偷伱の額度]',
    swatch: '#946030',
    preview: {
      light: {
        paper: '#fff8e1',
        side: '#fff8e1',
        text: '#2b1d0e',
        accent: '#8a3b12',
        titlebar: 'linear-gradient(180deg,#946030,#7f5226)',
      },
      dark: {
        paper: '#1e1810',
        side: '#1e1810',
        text: '#f3e9d2',
        accent: '#ffb58a',
        titlebar: 'linear-gradient(180deg,#4a301a,#3a2514)',
      },
    },
  },
  {
    id: 'qqpet',
    name: 'QQ宠物',
    description:
      'QQ Pet: a yellow-green penguin den with hunger and mood meters.',
    tagline: '[Agent 餓ㄋ，該喂提示詞ㄋ]',
    swatch: '#6ab02a',
    preview: {
      light: {
        paper: '#ffffe9',
        side: '#fbfbd6',
        text: '#1a2a0a',
        accent: '#9a2a1e',
        titlebar: 'linear-gradient(180deg,#4d7424,#3f6a1e)',
      },
      dark: {
        paper: '#0f1809',
        side: '#111a0b',
        text: '#eef4dc',
        accent: '#ff9c8e',
        titlebar: 'linear-gradient(180deg,#2f4a18,#243a12)',
      },
    },
  },
];

export const Y2K_THEMES_BY_ID = new Map(
  Y2K_THEMES.map((theme) => [theme.id, theme]),
);

export function getY2kTheme(id: string): Y2kThemeDefinition | undefined {
  return Y2K_THEMES_BY_ID.get(id);
}
