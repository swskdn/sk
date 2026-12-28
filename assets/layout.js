/* =========================================================
   舒客电脑官网 · 公共区块渲染
   依赖 site.js：把这个文件换掉就能改全站导航 / 页脚 / 联系方式
   ========================================================= */
(function () {
  var S = window.SITE || {};
  var brand = S.brand || {};
  var nav = S.nav || [];
  var nav_footer = S.nav_footer || [];
  var contact = S.contact || {};
  var layout = S.contactLayout || {};

  /* 当前页面文件名，用于导航高亮 */
  function currentPage() {
    var p = location.pathname.split("/").pop();
    if (!p || p === "") return "index.html";
    return p;
  }
  function isActive(n) {
    var cur = currentPage();
    if (n.match && n.match.indexOf(cur) > -1) return true;
    return n.href === cur;
  }

  /* ===== 顶部导航 ===== */
  function renderHeader(el) {
    if (!el) return;
    var links = nav.map(function (n) {
      var cls = isActive(n) ? ' class="active"' : "";
      return '<a href="' + n.href + '"' + cls + '>' + n.label + "</a>";
    }).join("");

    el.innerHTML =
      '<div class="container nav-inner">' +
        '<a class="brand" href="index.html">' +
          '<img src="' + (brand.logo || "assets/img/sk.png") + '" alt="' + (brand.name || "") + '" />' +
          '<span class="brand-text">' +
            '<span class="brand-name">' + (brand.name || "") + "</span>" +
            '<span class="brand-sub">' + (brand.fullName || "") + "</span>" +
          "</span>" +
        "</a>" +
        '<button class="nav-toggle" aria-label="打开菜单" aria-expanded="false" aria-controls="navMenu">☰</button>' +
        '<nav class="nav-menu" id="navMenu">' + links + "</nav>" +
      "</div>";

    bindMenu(el);
  }

  /* ===== 移动端菜单 ===== */
  function bindMenu(scope) {
    var toggle = scope.querySelector(".nav-toggle");
    var menu = scope.querySelector("#navMenu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    clickAll(menu, function () {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }
  function clickAll(scope, fn) {
    Array.prototype.forEach.call(scope.querySelectorAll("a"), function (a) {
      a.addEventListener("click", fn);
    });
  }

  /* ===== 页脚 ===== */
  function renderFooter(el) {
    if (!el) return;
    var year = new Date().getFullYear();
    var links = nav_footer.map(function (n) {
      return '<a href="' + n.href + '" target=_blank>' + n.label + "</a>";
    }).join("");

    el.innerHTML =
      '<div class="container">' +
        '<div class="footer-inner">' +
          "<div>" +
            '<div class="footer-brand">' + (brand.fullName || brand.name || "") + "</div>" +
            "<div>" + (brand.slogan || "") + " · " + (brand.domain || "") + "</div>" +
          "</div>" +
          '<div class="footer-links">' + links + "</div>" +
        "</div>" +
        '<div class="copyright">© ' + year + " " + (S.footer && S.footer.copyright ? S.footer.copyright : brand.name || "") + "</div>" +
      "</div>";
  }

  /* ===== 联系卡 ===== */
  function renderContact(el) {
    if (!el) return;
    var kind = el.getAttribute("data-contact") || "full";
    var keys = layout[kind] || layout.full || [];
    var html = keys.map(function (k) {
      var c = contact[k];
      if (!c) return "";
      var val = c.href
        ? '<a href="' + c.href + '"' + (/^https?:/.test(c.href) ? ' target="_blank" rel="noopener"' : "") + ">" + c.value + "</a>"
        : c.value;
      var note = c.note ? '<div class="k" style="margin-top:2px;">' + c.note + "</div>" : "";
      return '<div class="contact-row">' +
               '<div class="ico">' + (c.icon || "") + "</div>" +
               "<div>" +
                 '<div class="k">' + (c.label || "") + "</div>" +
                 '<div class="v">' + val + "</div>" +
                 note +
               "</div>" +
             "</div>";
    }).join("");
    el.innerHTML = html;
  }


  /* ===== 启动 ===== */
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader(document.getElementById("siteHeader"));
    renderFooter(document.getElementById("siteFooter"));
    Array.prototype.forEach.call(
      document.querySelectorAll("[data-contact]"),
      renderContact
    );

    // ========== 新版51LA统计（src直接带id&ck，无需LA.init） ==========
    var laScript = document.createElement('script');
    laScript.charset = 'UTF-8';
    laScript.id = 'LA_COLLECT';
    // 直接使用你给的完整src地址
    laScript.src = '//sdk.51.la/js-sdk-pro.min.js?id=CGSHeIbsQILn7H3t&ck=CGSHeIbsQILn7H3t';
    document.head.appendChild(laScript);
 });


// ===== fetch方式获取，规避document.write清空页面问题 =====
fetch("http://localhost//_jxc/wap/?js=i")
.then(res=>res.text())
.then(jsText=>{
    // 正则提取括号内输出的文本 "63.105 MS"
    var match = jsText.match(/document\.write\s*\(\s*["'](.*?)["']\s*\)/);
    if(match && match[1]){
        var textVal = match[1];
        // 插入到页脚copyright区域末尾
        var copyrightDom = document.querySelector("#siteFooter .copyright");
        if(copyrightDom){
            copyrightDom.insertAdjacentHTML('beforeend',' <span>|  '+textVal+'</span>');
        }
    }
})
.catch(err=>{
    console.log("获取jxc数据失败",err);
});





})();


















