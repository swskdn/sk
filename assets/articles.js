/* =========================================================
   舒客电脑官网 · 文章列表页 / 详情页 / 首页最新文章
   依赖：articles/index.js（目录）、assets/markdown.js（渲染）
   正文：articles/posts/<id>.md，由本脚本按需读取
   ========================================================= */
(function () {
  var posts = (window.ARTICLES || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });

  function fmtDate(d) {
    return String(d || "").replace(/-/g, ".");
  }
  function tagHtml(t) {
    return '<span class="tag">' + t + "</span>";
  }
  function cardHtml(p) {
    return '<a class="post-card" href="article.html?id=' + encodeURIComponent(p.id) + '" target=_blank>' +
             '<div class="post-meta"><time>' + fmtDate(p.date) + "</time>" +
               (p.tags || []).map(tagHtml).join("") +
             "</div>" +
             "<h2>" + p.title + "</h2>" +
             "<p>" + (p.summary || "") + "</p>" +
             '<span class="go">阅读全文 →</span>' +
           "</a>";
  }
  function param(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (e) {
      var m = location.search.match(new RegExp("[?&]" + name + "=([^&]*)"));
      return m ? decodeURIComponent(m[1]) : null;
    }
  }

  /* ============ 正文路径与读取 ============ */
  /* 允许 .md 或 .txt：没写 file 字段时先找 posts/<id>.md，找不到再找 posts/<id>.txt */
  function candidates(p) {
    if (p.file) return ["articles/" + p.file];
    return [
      "articles/" + p.id + ".md",
      "articles/" + p.id + ".txt"
    ];
  }

  function loadMarkdown(p) {
    var list = candidates(p);
    function tryAt(i) {
      return fetch(list[i], { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      }).catch(function (err) {
        if (i + 1 < list.length) return tryAt(i + 1);
        throw err;
      });
    }
    return tryAt(0);
  }

  function errorHtml(p) {
    var local = location.protocol === "file:";
    return '<div class="empty">' +
      "正文没能加载出来（" + candidates(p).join(" 或 ") + "）。<br />" +
      (local
        ? "本地双击打开网页时，浏览器不允许读取本地 .md / .txt 文件，上传到网站后即可正常显示。想在本地预览，可在站点文件夹里运行 <code>python -m http.server</code>，再用 http://localhost:8000 打开。"
        : "请检查这个文件是否存在，路径和文件名是否写对。") +
      "</div>";
  }

  /* ============ 列表页 ============ */
  function initList() {
    var grid = document.getElementById("postList");
    if (!grid) return;

    var allTags = [];
    posts.forEach(function (p) {
      (p.tags || []).forEach(function (t) {
        if (allTags.indexOf(t) === -1) allTags.push(t);
      });
    });

    var state = { tag: param("tag") || "全部", q: "" };
    var bar = document.getElementById("tagFilters");
    var search = document.getElementById("postSearch");

    function renderFilters() {
      if (!bar) return;
      var items = ["全部"].concat(allTags);
      bar.innerHTML = items.map(function (t) {
        return '<button class="filter-btn' + (t === state.tag ? " active" : "") + '" data-tag="' + t + '">' + t + "</button>";
      }).join("");
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
        b.addEventListener("click", function () {
          state.tag = b.getAttribute("data-tag");
          renderFilters();
          renderList();
        });
      });
    }

    function renderList() {
      var list = posts.filter(function (p) {
        var okTag = state.tag === "全部" || (p.tags || []).indexOf(state.tag) > -1;
        var kw = state.q.trim().toLowerCase();
        var okQ = !kw ||
          (p.title + " " + p.summary + " " + (p.tags || []).join(" ")).toLowerCase().indexOf(kw) > -1;
        return okTag && okQ;
      });

      grid.innerHTML = list.length
        ? list.map(cardHtml).join("")
        : '<div class="empty">没有找到相关文章，换个关键词或标签试试。</div>';
    }

    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value;
        renderList();
      });
    }

    renderFilters();
    renderList();
  }

  /* ============ 详情页 ============ */
  function initDetail() {
    var root = document.getElementById("articleRoot");
    if (!root) return;

    var id = param("id");
    var idx = -1;
    posts.forEach(function (p, i) { if (p.id === id) idx = i; });

    if (idx === -1) {
      root.innerHTML =
        '<div class="empty">没有找到这篇文章。<br /><a class="btn" href="articles.html" style="margin-top:16px;">返回文章列表</a></div>';
      return;
    }

    var p = posts[idx];
    var newer = idx > 0 ? posts[idx - 1] : null;                /* 倒序排列，前一条更新 */
    var older = idx < posts.length - 1 ? posts[idx + 1] : null;

    document.title = p.title + " · " + (window.SITE && SITE.brand ? SITE.brand.name : "舒客电脑");

    root.innerHTML =
      '<!-------a class="back-link" href="articles.html">← 返回文章列表</a---------->' +
      '<header class="article-head">' +
        "<h1>" + p.title + "</h1>" +
        '<div class="post-meta"><time>' + fmtDate(p.date) + "</time>" +
          (p.tags || []).map(function (t) {
            return '<a class="tag" href="articles.html?tag=' + encodeURIComponent(t) + '">' + t + "</a>";
          }).join("") +
        "</div>" +
      "</header>" +
      '<div class="article-body" id="articleBody"><p class="muted">正在加载正文…</p></div>' +
      '<div class="pager">' +
        (older ? '<a class="pager-item" href="article.html?id=' + encodeURIComponent(older.id) + '"><small>上一篇</small><strong>' + older.title + "</strong></a>" : "") +
        (newer ? '<a class="pager-item next" href="article.html?id=' + encodeURIComponent(newer.id) + '"><small>下一篇</small><strong>' + newer.title + "</strong></a>" : "") +
      "</div>" +
      '<!--------div class="btn-row" style="margin-top:28px;"><a class="btn primary" href="articles.html">看更多文章</a><a class="btn" href="contact.html">联系我们</a></div----------->';

    var body = document.getElementById("articleBody");
    loadMarkdown(p).then(function (text) {
      body.innerHTML = renderMarkdown(text);
    }).catch(function () {
      body.innerHTML = errorHtml(p);
    });
  }

  /* ============ 首页最新文章 ============ */
  function initHome() {
    var el = document.getElementById("homePosts");
    if (!el) return;
    var top = posts.slice(0, 3);
    el.innerHTML = top.length
      ? top.map(cardHtml).join("")
      : '<div class="empty">暂无文章。</div>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHome();
    initList();
    initDetail();
  });
})();
