/* 顶部切换条的明暗反转 —— 外链形式，避开 03 页的 CSP 对内联脚本的限制 */
(function () {
  var KEY = 'sw-invert';
  var root = document.documentElement;
  var btn = document.querySelector('.sw-toggle');
  if (!btn) return;

  function apply(on) {
    root.classList.toggle('sw-invert', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.textContent = on ? '\u2600' : '\u263E'; /* ☀ / ☾ */
    btn.title = on ? '切换为浅色' : '切换为深色';
  }

  try {
    if (localStorage.getItem(KEY) === '1') apply(true);
  } catch (e) {}

  btn.addEventListener('click', function () {
    var on = !root.classList.contains('sw-invert');
    apply(on);
    try {
      localStorage.setItem(KEY, on ? '1' : '0');
    } catch (e) {}
  });
})();
