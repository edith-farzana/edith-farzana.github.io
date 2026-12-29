// The spoken hello at the top. The words appear as they are said.
(() => {
  const LINES = [[0.15, "Hi, I’m Farzana, a software engineer,"], [2.44, "and every picture here opens a story."], [4.85, "At BEL, I taught a model"], [5.96, "to spot faults in machines."], [8.1, "With FARIS, I did the same"], [9.28, "for customers about to leave."], [11.62, "FuzzBuzz goes the other way,"], [13.0, "and finds new ones in job ads."], [15.38, "Our BMTC app works out"], [16.74, "where buses are needed most."], [18.63, "Now I work on Safe-Net,"], [20.18, "to help keep families safe."], [21.9, "Off screen, I lead TEDx,"], [23.32, "where big ideas need a crew."], [25.45, "On screen, I’m mostly Python."], [27.35, "So that’s me."], [28.43, "Come and say hello."]];
  const btn = $('#hello'), words = btn.querySelector('.words'), idle = words.innerHTML; let audio, frame = 0, line = -1;
  const label = on => btn.setAttribute('aria-label', on ? 'Stop my spoken introduction' : 'Play my spoken introduction, 30 seconds');
  function rest(note) { cancelAnimationFrame(frame); btn.classList.remove('on'); btn.style.removeProperty('--p'); line = -1; label(false); words.innerHTML = idle; if (note) words.querySelector('i').textContent = note; }
  function follow() {
    const t = audio.currentTime; let n = -1; while (n + 1 < LINES.length && LINES[n + 1][0] <= t) n++;
    btn.style.setProperty('--p', (t / (audio.duration || 30)).toFixed(4));
    if (n !== line && n >= 0) { line = n; words.textContent = LINES[n][1]; }
    frame = requestAnimationFrame(follow);
  }
  btn.addEventListener('click', () => {
    if (btn.classList.contains('on')) { rest(); audio.pause(); audio.currentTime = 0; return; }
    if (!audio) { audio = new Audio('assets/hello.mp3'); audio.addEventListener('ended', () => rest()); audio.addEventListener('pause', () => { if (btn.classList.contains('on') && !audio.ended) rest(); }); }
    btn.classList.add('on'); label(true); audio.currentTime = 0;
    audio.play().then(() => { cancelAnimationFrame(frame); if (btn.classList.contains('on')) follow(); }).catch(() => { if (btn.classList.contains('on')) rest('It could not play, please try again'); });
  });
})();
