import { useEffect, useState } from 'react';

const C = '#1fb5a0';

const css = `
.dg-intro{position:fixed;inset:0;z-index:100;background:#020807;display:flex;flex-direction:column;gap:32px;align-items:center;justify-content:center;cursor:pointer;-webkit-mask:radial-gradient(circle,transparent var(--dg-r),#000 calc(var(--dg-r) + 2px));mask:radial-gradient(circle,transparent var(--dg-r),#000 calc(var(--dg-r) + 2px));animation:dg-hole .9s ease-in 3.6s forwards}
@property --dg-r{syntax:'<length>';inherits:false;initial-value:0px}
@keyframes dg-hole{to{--dg-r:120vmax}}
.dg-intro svg{width:min(90vw,640px);filter:drop-shadow(0 0 18px ${C});overflow:visible}
.dg-eye{transform-box:fill-box;transform-origin:center;transform:scaleY(.03);animation:dg-open 1.6s ease-out .4s forwards}
@keyframes dg-open{40%{transform:scaleY(.35)}55%{transform:scaleY(.08)}100%{transform:scaleY(1)}}
.dg-pupil{animation:dg-look 1.8s ease-in-out 1.7s forwards}
@keyframes dg-look{25%{transform:translateX(-30px)}70%{transform:translateX(30px)}100%{transform:none}}
.dg-bug{position:absolute;top:24%;left:-10%;font-size:34px;animation:dg-crawl 1.6s linear 1.7s forwards}
@keyframes dg-crawl{85%{opacity:1}to{left:80%;opacity:0;transform:scale(2) rotate(180deg)}}
.dg-text{color:${C};font:600 clamp(16px,4vw,26px) monospace;letter-spacing:3px;text-align:center;opacity:0;animation:dg-in .5s 2.8s forwards}
@keyframes dg-in{to{opacity:1;text-shadow:0 0 14px ${C}}}
.dg-ember{position:fixed;bottom:-10px;width:5px;height:5px;border-radius:50%;background:${C};box-shadow:0 0 10px ${C};pointer-events:none;z-index:1;opacity:0;animation:dg-rise linear infinite}
@keyframes dg-rise{15%{opacity:.7}to{transform:translate(40px,-105vh);opacity:0}}
@media (prefers-reduced-motion:reduce){.dg-ember,.dg-bg{animation:none}}
.dg-bg{position:fixed;inset:0;pointer-events:none;z-index:1;background:radial-gradient(circle at 0% 15%,${C}30,transparent 40%),radial-gradient(circle at 100% 85%,${C}30,transparent 40%);animation:dg-pulse 7s ease-in-out infinite alternate}
@keyframes dg-pulse{from{opacity:.5}to{opacity:1}}
`;

const Eye = () => (
  <g className="dg-eye">
    <radialGradient id="dgIris" cx="55%" cy="55%" r="60%">
      <stop offset="0" stopColor="#eafff6" />
      <stop offset=".35" stopColor={C} />
      <stop offset="1" stopColor="#03231d" />
    </radialGradient>
    <path d="M4 22 L58 30 Q122 40 186 82 Q140 108 88 96 Q40 80 4 22Z" fill="url(#dgIris)" stroke={C} strokeWidth="2" />
    <path className="dg-pupil" d="M108 40 Q122 68 108 100 Q96 68 108 40Z" fill="#000" />
    <path d="M-6 -4 L40 14 L52 2 L76 24 L94 16 L116 36 L138 34 L192 80 Q120 38 56 30 L4 22Z" fill="#0b3a32" stroke={C} strokeWidth="1.5" />
    <path d="M24 66 L52 88 M50 100 L86 110 M112 114 L150 106" stroke={C} strokeWidth="3" strokeLinecap="round" opacity=".5" fill="none" />
  </g>
);

const DragonIntro = () => {
  const [show, setShow] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 4600);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{css}</style>
      <div className="dg-bg" aria-hidden="true" />
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="dg-ember" aria-hidden="true"
          style={{ left: `${(i * 37) % 100}%`, animationDuration: `${7 + (i % 5) * 2}s`, animationDelay: `${(i % 8) * 0.9}s` }} />
      ))}
      {show && (
        <div className="dg-intro" onClick={() => setShow(false)} aria-hidden="true">
          <svg viewBox="0 0 420 130">
            <g transform="translate(5 5)"><Eye /></g>
            <g transform="translate(415 5) scale(-1 1)"><Eye /></g>
          </svg>
          <span className="dg-bug">🐛</span>
          <p className="dg-text">BUGS CAN'T HIDE.</p>
        </div>
      )}
    </>
  );
};

export default DragonIntro;
