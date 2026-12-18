/* "Where the target link was hiding": a small Wikipedia-like article in the middle,
   the missed target link on its left, the link clicked instead on its right.
   Each bar starts next to the part of the page it talks about. Animation: growColors (grow_bars.js). */
(() => {
  const box = document.getElementById('articleBars');
  if (!box) return;

  const LEFT = 'Position of the target link (when missed)', RIGHT = 'Where players clicked instead';
  // left / right = % of the games, height = of this part of the drawing (px), lines = number of text lines drawn
  const PARTS = [
    {name: 'List + introduction', left: 12, right: 55, color: '#4a6fa5', height: 64, lines: 3},
    {name: '1st section',         left: 9,  right: 11, color: '#8cb6e0', height: 60, lines: 2},
    {name: '2nd section',         left: 7,  right: 7,  color: '#c9dcef', height: 60, lines: 2},
    {name: 'The rest',            left: 72, right: 27, color: '#dfaa24', height: 96, lines: 6}
  ];
  const TIMES = [1100, 800, 700, 1100];                  // ms given to each color
  const LONGEST = 72;                                    // the longest bar takes all the space of its side
  const LINE_WIDTHS = [100, 94, 98, 90, 97];             // %, the last line of a part is shorter

  const bar = (part, side, title) => {
    const color = `<i data-t="${title}<br>${part.name}: ${part[side]}%" style="background:${part.color}"></i>`, number = `<b>${part[side]}%</b>`;
    return `<div class="ab-bar ${side}">${side === 'left' ? number + color : color + number}</div>`;
  };
  const text = part => Array.from({length: part.lines}, (_, k) =>
    `<u style="background:${part.color};width:${k === part.lines - 1 ? 62 : LINE_WIDTHS[k]}%"></u>`).join('');

  box.innerHTML = `<div class="ab-head left">${LEFT}</div><div class="ab-page top"><h4>Article</h4></div><div class="ab-head">${RIGHT}</div>` +
    PARTS.map(part => bar(part, 'left', LEFT) +
      `<div class="ab-page" style="height:${part.height}px"><strong>${part.name}</strong>${text(part)}</div>` +
      bar(part, 'right', RIGHT)).join('');
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', [[LEFT, 'left'], [RIGHT, 'right']].map(([title, side]) =>
    `${title}: ` + PARTS.map(part => `${part.name} ${part[side]}%`).join(', ')).join('. '));
  bindTips('#articleBars');                              // tooltips of story.js

  const sides = ['left', 'right'].map(side => [...box.querySelectorAll('.ab-bar.' + side)]);
  growColors(box, TIMES, grown => sides.forEach((bars, s) => bars.forEach((b, j) => {
    const share = PARTS[j][s ? 'right' : 'left'] * grown[j] / LONGEST;
    b.querySelector('i').style.width = `calc((100% - var(--room)) * ${share})`;       // --room = space kept for the number
    b.querySelector('b').style.opacity = grown[j] >= 1 ? 1 : 0;
  })));
})();
