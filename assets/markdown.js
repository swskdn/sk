/* =========================================================
   极简 Markdown 渲染器（无依赖，本地 file:// 也能用）
   支持：# ## ### 标题、**加粗**、*斜体*、`代码`、
        [文字](链接)、![图片](地址)、- / 1. 列表、
        > 引用、``` 代码块、--- 分隔线、| 表格 |、段落
   ========================================================= */
(function () {
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* 行内元素 */
  function inline(s) {
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (_, alt, src) {
      return '<img src="' + src + '" alt="' + alt + '" loading="lazy" />';
    });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, txt, href) {
      var ext = /^https?:/.test(href);
      return '<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + txt + "</a>";
    });
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
    return s;
  }

  /* 表格 */
  function isTableSep(line) {
    return /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(line) && line.indexOf("-") > -1;
  }
  function splitRow(line) {
    return line.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map(function (c) {
      return c.trim();
    });
  }

  function render(md) {
    if (!md) return "";
    var lines = String(md).replace(/\r\n/g, "\n").split("\n");
    var out = [];
    var para = [];
    var i = 0;

    function flushPara() {
      if (para.length) {
        out.push("<p>" + inline(para.join(" ")) + "</p>");
        para = [];
      }
    }

    while (i < lines.length) {
      var line = lines[i];

      /* 空行 */
      if (!line.trim()) { flushPara(); i++; continue; }

      /* 代码块 */
      if (/^```/.test(line)) {
        flushPara();
        var lang = line.replace(/^```/, "").trim();
        var buf = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++;
        out.push('<pre><code' + (lang ? ' class="lang-' + lang + '"' : "") + ">" + esc(buf.join("\n")) + "</code></pre>");
        continue;
      }

      /* 标题：页面已有 h1，正文从 h2 起。# 和 ## 都按大标题处理 */
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) {
        flushPara();
        var hashes = h[1].length;
        var lv = hashes <= 2 ? 2 : hashes - 1; /* ## → h2, ### → h3, #### → h4 */
        out.push("<h" + lv + ">" + inline(h[2]) + "</h" + lv + ">");
        i++;
        continue;
      }

      /* 分隔线 */
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
        flushPara();
        out.push("<hr />");
        i++;
        continue;
      }

      /* 表格 */
      if (line.indexOf("|") > -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        flushPara();
        var head = splitRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].indexOf("|") > -1 && lines[i].trim()) {
          rows.push(splitRow(lines[i]));
          i++;
        }
        var th = head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("");
        var tb = rows.map(function (r) {
          return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>";
        }).join("");
        out.push('<div class="table-wrap"><table><thead><tr>' + th + "</tr></thead><tbody>" + tb + "</tbody></table></div>");
        continue;
      }

      /* 引用 */
      if (/^>\s?/.test(line)) {
        flushPara();
        var q = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          q.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        out.push("<blockquote>" + render(q.join("\n")) + "</blockquote>");
        continue;
      }

      /* 无序列表 */
      if (/^\s*[-*+]\s+/.test(line)) {
        flushPara();
        var ul = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          ul.push("<li>" + inline(lines[i].replace(/^\s*[-*+]\s+/, "")) + "</li>");
          i++;
        }
        out.push("<ul>" + ul.join("") + "</ul>");
        continue;
      }

      /* 有序列表 */
      if (/^\s*\d+[.)]\s+/.test(line)) {
        flushPara();
        var ol = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
          ol.push("<li>" + inline(lines[i].replace(/^\s*\d+[.)]\s+/, "")) + "</li>");
          i++;
        }
        out.push("<ol>" + ol.join("") + "</ol>");
        continue;
      }

      para.push(line.trim());
      i++;
    }
    flushPara();
    return out.join("\n");
  }

  window.renderMarkdown = render;
})();
