// ==========================================================================
// Custom Scripts
//
// FixIt 主题自动加载此文件（每页末尾执行）。
// ==========================================================================

// ————————————————————————————————————————————————————————————
// 页脚随机古诗词（今日诗词 API：https://v1.jinrishici.com/）
// 动态插入到 .footer-container 最尾部，接口失败时移除节点
// ————————————————————————————————————————————————————————————
(function () {
  var container = document.querySelector(".footer-container");
  if (!container) return;

  var el = document.createElement("div");
  el.className = "footer-poem";
  el.setAttribute("aria-hidden", "true");
  container.appendChild(el);

  fetch("https://v1.jinrishici.com/all")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (d) {
      if (!d || !d.content) {
        el.remove();
        return;
      }
      el.textContent = "「" + d.content + "」 —— " + d.author + "《" + d.origin + "》";
    })
    .catch(function () {
      el.remove();
    });
})();
