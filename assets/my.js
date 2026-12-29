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


/* =========================================================
   获取 http://127.0.0.1/_jxc/wap/?js=i 中数据 并赋给 ID  jxcMs
   ========================================================= */
(function () {
  var apiUrl = 'http://127.0.0.1/_jxc/wap/?js=i';
  var target = document.getElementById('jxcMs');
  var loading = false;

  function readByScript() {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      var oldWrite = document.write;
      var oldWriteln = document.writeln;
      var result = '';
      // 拦截接口里的 document.write("102.147 MS")
      document.write = function () {
        result += Array.prototype.join.call(arguments, '');
      };
      document.writeln = function () {
        result += Array.prototype.join.call(arguments, '') + '\n';
      };
      function finish(error) {
        document.write = oldWrite;
        document.writeln = oldWriteln;
        script.remove();
        if (error) {
          reject(error);
        } else {
          resolve(result.trim());
        }
      }
      script.onload = function () {
        finish();
      };
      script.onerror = function () {
        finish(new Error('接口加载失败'));
      };
      // 加时间戳，避免浏览器使用缓存
      script.src = apiUrl + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }
  async function refresh() {
    if (loading) return;
    loading = true;
    try {
      var text = await readByScript();
      // 从 document.write("102.147 MS") 中提取引号里的内容
      var match = text.match(/["']([^"']+)["']/);
      target.textContent = match ? match[1] : text;
      target.textContent = ' • ' +target.textContent;
    } catch (error) {
      target.textContent = '读取失败';
      console.error(error);
    } finally {
      loading = false;
    }
  }
  // 打开页面立即读取一次
  refresh();

})();

