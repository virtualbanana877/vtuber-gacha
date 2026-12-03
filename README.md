@tailwind base;
@tailwind components;
@tailwind utilities;
body { background:
  radial-gradient(700px 320px at 50% 0%, rgba(95,242,255,.20), transparent 70%),
  radial-gradient(800px 420px at 50% 100%, rgba(255,95,210,.16), transparent 70%),
  #08080c;
  background-attachment: fixed;
  color: #fff; font-family: var(--font-zen), sans-serif; -webkit-tap-highlight-color: transparent; }
.holo-border { background: conic-gradient(from 200deg, #5ff2ff, #ff5fd2, #fff, #5ff2ff); }
.holo-shine { background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.20) 50%, transparent 65%); background-size: 250% 100%; animation: shine 1s ease-out .2s 1 both; }
@keyframes shine { from { background-position: 150% 0; } to { background-position: -50% 0; } }
@media (prefers-reduced-motion: reduce) { .holo-shine { animation: none; } }
button:focus-visible, a:focus-visible { outline: 2px solid #5ff2ff; outline-offset: 3px; }


.logo-grad { background: linear-gradient(90deg, #5ff2ff, #fff 55%, #ff5fd2); -webkit-background-clip: text; background-clip: text; color: transparent; }
/* 10連の結果を少しずつずらして出す(0.3秒の一回きりの動き) */
.ten-item { animation: tenIn .3s ease-out both; }
@keyframes tenIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .ten-item { animation: none; } }
