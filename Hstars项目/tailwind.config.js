/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // 全局响应式断点；基础样式默认按移动端单栏编写。
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
      },
      colors: {
        canvas: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        ink: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          subtle: 'var(--color-text-subtle)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          strong: 'var(--accent-strong)',
          soft: 'var(--accent-soft)',
        },
        line: 'var(--color-border)',
        placeholder: {
          DEFAULT: 'var(--color-placeholder)',
          strong: 'var(--color-placeholder-strong)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-sans)'],
      },
      maxWidth: {
        container: 'var(--container-width)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        lightbox: 'var(--shadow-lightbox)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
