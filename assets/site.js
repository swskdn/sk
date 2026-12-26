/* =========================================================
   舒客电脑官网 · 全站公共数据（改这里，所有页面一起变）
   ========================================================= */
window.SITE = {
  // ---- 品牌 ----
  brand: {
    name: "舒客电脑",
    fullName: "孙吴县舒客电脑耗材商店",
    logo: "assets/img/sk.png",
    slogan: "用着舒心，顾客放心",
    domain: "www.skdn.cn"
  },

  // ---- 导航（新增栏目在这里加一条，全站生效）----
  nav: [
    { href: "index.html",    label: "首页" },
    { href: "about.html",    label: "关于我们" },
    { href: "links.html",    label: "常用网址" },
    { href: "download.html", label: "软件下载" },
    { href: "articles.html", label: "电脑技术", match: ["articles.html", "article.html"] },
    { href: "contact.html",  label: "联系我们" }
  ],

  // ---- 联系方式（改一次，首页 / 联系页 / 页脚同时更新）----
  contact: {
    phone: {
      icon: "📞", label: "联系电话",
      value: "0456-8424789", href: "tel:04568424789",
      note: "接听时间 08:00 — 18:00"
    },
    qq: {
      icon: "💬", label: "QQ（微信同步）",
      value: "286010",
      note: "加好友请备注来意"
    },
    address: {
      icon: "📍", label: "门店地址",
      value: "黑龙江省黑河市孙吴县中央大街 215 号"
    },
    website: {
      icon: "🌐", label: "网站",
      value: "www.skdn.cn", href: "http://www.skdn.cn"
    },
    hours: "每天 08:00 — 18:00"
  },

  // 各页面联系卡要展示哪几项
  contactLayout: {
    brief: ["phone", "qq", "address"],
    full:  ["phone", "qq", "address", "website"]
  },

  // ---- 页脚 ----
  footer: {
    copyright: "<a href='http://skdn.cn' target='_blank'>舒客电脑</a> · 由 <a href='https://github.com/swskdn' target='_blank'>GitHub Pages</a> 托管"
  }
};
