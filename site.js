// Pocket Puzzle site: season wallpaper + living game icons (same timing as the app: puzzle-app src/components/live-icon-spec.ts).
(function () {
  // Season, like the app (lib/season.ts, simplified): Halloween late Oct, Christmas December.
  var d = new Date(), m = d.getMonth() + 1, day = d.getDate();
  var s = m === 12 ? 'christmas' : m === 10 && day >= 15 ? 'halloween' : m <= 2 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'fall';
  var dark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  var hero = document.getElementById('hero');
  if (hero) hero.style.setProperty('--scene', 'url(/img/menu/' + s + '-top-' + (dark ? 'dark' : 'light') + '.webp)');

  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; // Reduce motion = still icons
  var SPEC = {
    'stone-garden': { seq: [0, 1, 2, 3, 4, 4, 4, 4, 4, 3, 2, 1], rest: 2600 },
    crossings: { seq: [0, 1, 2, 3, 4, 4, 4, 4, 3, 2, 1], rest: 2600 },
    minesweeper: { seq: [0, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 8], rest: 2400 },
    sudoku: { seq: [0, 1, 2, 3, 4, 5, 5, 5, 5, 5], rest: 2200 },
    warmer: { seq: [0, 1, 2, 3, 4, 5, 6, 5, 6, 7, 8], rest: 2600 },
    solitaire: { seq: [0, 1, 2, 3, 4, 5, 6, 6, 6, 6, 6, 6, 5, 4, 3, 2, 1], rest: 2200 },
    apollo: { seq: [0, 1, 2, 3, 4, 5, 6, 5, 0, 1, 2, 3, 4, 5, 6, 5], rest: 2200 },
  };
  var FPS = 7;
  document.querySelectorAll('.live').forEach(function (el, i) {
    var sp = SPEC[el.dataset.game];
    if (!sp) return;
    function play() {
      var k = 0;
      var t = setInterval(function () {
        el.style.setProperty('--f', sp.seq[k]);
        if (++k >= sp.seq.length) { clearInterval(t); el.style.setProperty('--f', 0); setTimeout(play, sp.rest + ((i * 330) % 900)); }
      }, 1000 / FPS);
    }
    setTimeout(play, (i * 650) % 2400);
  });
})();
