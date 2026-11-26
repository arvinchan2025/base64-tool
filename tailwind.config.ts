import type { Config } from 'tailwindcss';

/**
 * DESIGN.md → Tailwind.
 *
 * - 暖奶油画布（canvas）+ 珊瑚主色（primary）+ 深色产品面板（panel）。
 * - 颜色全部走 CSS 变量（globals.css 的 :root / .dark），并用
 *   `<alpha-value>` 占位，使 bg-primary/10 这类透明度修饰符可用。
 * - 展示标题用衬线（font-display），正文用人文无衬线（font-sans），
 *   代码用等宽（font-mono）。均为本地系统字体栈，零外部字体请求。
 */
const cssvar = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './src/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ---- 语义别名（兼容既有 shadcn 风格类名） ---- */
        border: cssvar('hairline'),
        input: cssvar('hairline'),
        ring: cssvar('primary'),
        background: cssvar('canvas'),
        foreground: cssvar('ink'),
        card: {
          DEFAULT: cssvar('surface-card'),
          foreground: cssvar('ink'),
        },
        popover: {
          DEFAULT: cssvar('canvas'),
          foreground: cssvar('ink'),
        },
        primary: {
          DEFAULT: cssvar('primary'),
          active: cssvar('primary-active'),
          foreground: cssvar('primary-foreground'),
        },
        secondary: {
          DEFAULT: cssvar('surface-card'),
          foreground: cssvar('ink'),
        },
        accent: {
          DEFAULT: cssvar('surface-card'),
          foreground: cssvar('ink'),
        },
        muted: {
          DEFAULT: cssvar('surface-soft'),
          foreground: cssvar('muted-text'),
          soft: cssvar('muted-soft'),
        },

        /* ---- DESIGN.md 具名 tokens ---- */
        canvas: cssvar('canvas'),
        ink: cssvar('ink'),
        body: cssvar('body-text'),
        'body-strong': cssvar('body-strong'),
        hairline: cssvar('hairline'),
        'hairline-soft': cssvar('hairline-soft'),
        'surface-soft': cssvar('surface-soft'),
        'surface-card': cssvar('surface-card'),
        'surface-strong': cssvar('surface-strong'),
        panel: cssvar('panel'),
        'panel-soft': cssvar('panel-soft'),
        'panel-elevated': cssvar('panel-elevated'),
        'on-dark': cssvar('on-dark'),
        'on-dark-soft': cssvar('on-dark-soft'),
        cream: cssvar('cream'),
        'cream-ink': cssvar('cream-ink'),
        footer: cssvar('footer'),

        /* ---- 语义状态色 ---- */
        success: cssvar('success'),
        'success-on-dark': cssvar('success-on-dark'),
        warning: cssvar('warning'),
        danger: cssvar('danger'),
        'danger-on-dark': cssvar('danger-on-dark'),
        teal: cssvar('teal'),
        amber: cssvar('amber'),
      },
      fontFamily: {
        sans: [
          'StyreneB',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        display: [
          'Copernicus',
          '"Tiempos Headline"',
          '"Cormorant Garamond"',
          '"EB Garamond"',
          'Garamond',
          'Georgia',
          '"Songti SC"',
          'STSong',
          '"Noto Serif CJK SC"',
          'SimSun',
          'serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      fontSize: {
        'display-xl': [
          'clamp(2rem, 5.5vw, 4rem)',
          { lineHeight: '1.05', letterSpacing: '-0.024em' },
        ],
        'display-lg': [
          'clamp(1.875rem, 4vw, 3rem)',
          { lineHeight: '1.1', letterSpacing: '-0.021em' },
        ],
        'display-md': [
          'clamp(1.625rem, 3vw, 2.25rem)',
          { lineHeight: '1.15', letterSpacing: '-0.014em' },
        ],
        'display-sm': [
          'clamp(1.5rem, 2.2vw, 1.75rem)',
          { lineHeight: '1.2', letterSpacing: '-0.011em' },
        ],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        /* 设计以“色块优先”建立层级，阴影只用于浮层。 */
        soft: '0 1px 3px rgba(20, 20, 19, 0.08)',
        pop: '0 16px 40px -12px rgba(20, 20, 19, 0.24)',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
    },
    borderRadius: {
      none: '0px',
      DEFAULT: '4px',
      xs: '4px',
      sm: '6px',
      md: '8px',
      lg: '12px',
      xl: '16px',
      '2xl': '24px',
      full: '9999px',
    },
  },
  plugins: [require('tailwindcss-animate') as never],
};

export default config;
