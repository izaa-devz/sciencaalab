@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-serif: "Libre Baskerville", serif;
  --font-display: "Playfair Display", serif;
  --font-mono: "JetBrains Mono", monospace;
}

@layer base {
  body {
    @apply bg-[#f4f1ea] text-[#1a1a1a] font-serif selection:bg-[#d4cfc3];
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-display font-black tracking-tight uppercase;
  }
}

/* Newspaper Layout Utilities */
.newspaper-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
}

.column-rule {
  @apply border-l border-[#2a2a2a]/20 pl-6;
}

.paper-texture {
  background-image: url("https://www.transparenttextures.com/patterns/paper-fibers.png");
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #2a2a2a;
}

/* Markdown Styles for Newspaper */
.markdown-body {
  @apply text-inherit leading-relaxed;
}

.markdown-body h1 { @apply text-2xl font-black mb-4 mt-6 border-b-2 border-[#1a1a1a] pb-2; }
.markdown-body h2 { @apply text-xl font-bold mb-3 mt-5; }
.markdown-body p { @apply mb-4 text-justify; }
.markdown-body ul { @apply list-disc pl-6 mb-4; }
.markdown-body strong { @apply font-bold; }
.markdown-body blockquote { @apply border-l-4 border-[#1a1a1a] pl-4 italic my-4; }

/* Drop Cap Utility */
.drop-cap::first-letter {
  @apply text-6xl font-black float-left mr-3 mt-1 leading-[0.8];
  font-family: var(--font-display);
}

/* Breaking News Ticker Animation */
@keyframes ticker {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

.animate-ticker {
  animation: ticker 30s linear infinite;
}

/* Scanline Effect */
.scanline {
  position: relative;
  overflow: hidden;
}

.scanline::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    rgba(18, 16, 16, 0) 50%,
    rgba(0, 0, 0, 0.05) 50%
  ),
  linear-gradient(
    90deg,
    rgba(255, 0, 0, 0.02),
    rgba(0, 255, 0, 0.01),
    rgba(0, 0, 255, 0.02)
  );
  background-size: 100% 4px, 3px 100%;
  pointer-events: none;
  z-index: 20;
}

/* Image Magnify Hover */
.img-magnify {
  @apply transition-transform duration-700 ease-in-out;
}

.img-magnify:hover {
  @apply scale-110;
}

/* Page Flip Animation Classes */
.page-enter {
  transform: rotateY(-10deg);
  opacity: 0;
}

.page-enter-active {
  transform: rotateY(0deg);
  opacity: 1;
  transition: transform 0.5s, opacity 0.5s;
}
