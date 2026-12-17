/* A burst of confetti that starts from an element of the page.
   Used by "Find the target link" (story.js): confetti(theLinkThatWasClicked). */
function confetti(from) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  const COLORS = ['#135029', '#379c89', '#dfaa24', '#e27845', '#8e385e', '#8cb6e0'];
  const COUNT = 140, DURATION = 2800;                    // pieces, ms
  const GRAVITY = 1100, AIR = 1.6;                       // px/s², how much the air slows the pieces

  // a transparent sheet over the window, that lets the clicks through
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:100';
  const scale = window.devicePixelRatio || 1;
  canvas.width = innerWidth * scale;
  canvas.height = innerHeight * scale;
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');

  const r = from.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  const random = (a, b) => a + Math.random() * (b - a);
  const pieces = Array.from({length: COUNT}, (_, i) => {
    const angle = random(-Math.PI * .92, -Math.PI * .08), speed = random(350, 1250);      // upwards, like a fountain
    return {vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, w: random(6, 11), h: random(4, 8),
            turn: random(0, 6), spin: random(-9, 9), flip: random(5, 12), round: i % 4 === 0, color: COLORS[i % COLORS.length]};
  });

  const t0 = performance.now();
  (function step(now) {
    const ms = Math.max(0, now - t0), t = ms / 1000;
    if (ms >= DURATION) { canvas.remove(); return; }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.min(1, (DURATION - ms) / 700);                                  // fades at the end
    const slow = (1 - Math.exp(-AIR * t)) / AIR;
    pieces.forEach(p => {
      const x = x0 + p.vx * slow, y = y0 + p.vy * slow + GRAVITY / AIR * (t - slow);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.turn + p.spin * t);
      ctx.scale(1, Math.cos(p.flip * t));                                                  // the piece flips in the air
      ctx.fillStyle = p.color;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 7); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    requestAnimationFrame(step);
  })(t0);
}
