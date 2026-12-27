/* =========================================================
   舒客电脑官网 · 内容区渲染
   数据来源：
     assets/links-data.js  常用网址（linksConfig）——首页快捷区、常用网址页共用
     assets/software-data.js 软件下载（SOFTWARE_DATA.categories）——软件下载页
     articles/index.js     文章（ARTICLES）——首页最新文章
   ========================================================= */
(function () {
  var S = window.SITE || {};

  /* linksConfig 用 const 定义在 links-data.js 里，没加载到就退回空数组 */
  function getLinks() {
    try { return typeof linksConfig !== "undefined" ? linksConfig : []; }
    catch (e) { return []; }
  }

  function isExt(url) {
    return /^https?:/i.test(url || "");
  }
  function hrefOf(item) {
    return item.href || item.url || "#";
  }
  function attr(item) {
    var blank = item.blank === true || (item.blank !== false && isExt(hrefOf(item)));
    return blank ? ' target="_blank" rel="noopener"' : "";
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- 首页：快捷链接（两列纯文字） 网址---------- */
function renderQuickLinks() {
  var el = document.getElementById("quickLinks");
  if (!el) return;

  var items = [];
  getLinks().forEach(function (g) {
    (g.items || []).forEach(function (it) {
      // 只收集 index 为 true 的
      if (it.index === true) {
        items.push(it);
      }
    });
  });

  el.innerHTML = items.map(function (it) {
    return '<a href="' + esc(hrefOf(it)) + '"' + attr(it) +
      ' title="' + esc(it.desc || it.title) + '">' + esc(it.icon || '') +" "+ esc(it.title) + "</a>";
  }).join("");
}



  /* ---------- 首页：最新文章标题列表 ---------- */
  function renderQuickPosts() {
    var el = document.getElementById("quickPosts");
    if (!el || !window.ARTICLES) return;
    var list = window.ARTICLES.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    }).slice(0, 3);

    if (!list.length) {
      el.innerHTML = '<li class="quick-empty">还没有文章。</li>';
      return;
    }
    el.innerHTML = list.map(function (p) {
      var mmdd = String(p.date || "").slice(5);   /* 2026-12-20 → 12-20 */
      return '<li><a href="article.html?id=' + encodeURIComponent(p.id) + '">' +
               "<time><b>" + esc(mmdd) + "</b></time>" +
               "<span>" + esc(p.title) + "</span>" +
             "</a></li>";
    }).join("");
  }

/* ---------- 首页：软件快捷链接，复用网址链接样式（index:true才显示） ---------- */
function renderQuickSoftLinks() {
  var el = document.getElementById("quickSoftLinks");
  if (!el) return;

  var items = [];
  try {
    var softwareData = window.SOFTWARE_DATA;
    if (softwareData && Array.isArray(softwareData.categories)) {
      softwareData.categories.forEach(function(cat) {
        (cat.items || []).forEach(function(soft) {
          // 关键过滤：仅 index 严格等于 true 的软件才纳入首页快捷链接
          if (soft.index !== true) return;

          var firstBtn = Array.isArray(soft.links) ? soft.links[0] : null;
          if (!firstBtn) return;

          items.push({
            title: soft.title,
            desc: soft.desc || "",
            href: firstBtn.href,
            blank: firstBtn.blank,
            icon: soft.icon //把图片路径传递过去
          });
        });
      });
    }
  } catch (e) {
    // SOFTWARE_DATA未加载，静默跳过
  }

el.innerHTML = items.map(function (it) {
  var iconHtml = "";
  if (it.icon) {
    iconHtml = '<img src="' + esc(it.icon) + '" alt="" class="link-icon">';
  }
  return '<a href="' + esc(hrefOf(it)) + '"' + attr(it) +
    ' title="' + esc(it.desc || it.title) + '">'
    + iconHtml
    + '<span class="link-text">' + esc(it.title) + '</span>'
    + '</a>';
}).join("");
}


  document.addEventListener("DOMContentLoaded", function () {
    renderQuickLinks();
    renderQuickPosts();
    renderQuickSoftLinks(); 
  });
})();
