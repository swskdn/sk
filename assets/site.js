/* =========================================================
   舒客电脑官网 · 全站公共数据（改这里，所有页面一起变）
   ========================================================= */
window.SITE = {
  // ---- 品牌 ----
  brand: {
    name: "舒客电脑",
    fullName: "孙吴县舒客电脑耗材商店",
    logo: "assets/img/sk.png",
    slogan: "用着「舒」心 • 顾「客」放心",
    domain: "Www.Skdn.Cn"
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

  // ---- 页脚导航（新增栏目在这里加一条，全站生效）----
  nav_footer: [
    { href: "https://v6.51.la/s/tQq3SVmqIJj1RSv",    label: "51La统计" },
    { href: "https://1814880687.share.123pan.cn/123pan/Ew3eVv-or6vd?notoken=1",    label: "123网盘" },
    { href: "https://pan.baidu.com/s/1wO6gxWnNY5DZy3eI35pwJw?pwd=skdn&_at_=1798418155873#list/path=%2F&vmode=list",    label: "百度网盘" },
    { href: "https://skdn.lanzoul.com/b058oi2mf",    label: "蓝奏云( 密skdn )" }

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
    copyright: "<a href='http://skdn.cn' target='_blank'>舒客电脑</a>&nbsp;•&nbsp;<a href='https://github.com' target='_blank'>GitHub 托管</a>&nbsp;•&nbsp;"
+"<img src='assets/img/备案图标.png'/><a target='_blank' href='http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=23112402231132'>黑公网安备 23112402231132号</a>&nbsp;•&nbsp;"
+"<a href='https://beian.miit.gov.cn/#/Integrated/index' target='_blank'>黑ICP备20000555号</a>"

  }
};







