// links-data.js 常用网址配置
// 结构：categoryTitle 分组名 / categoryEn 英文名 / items 链接项
// 每项：icon 图标、title 名称、desc 说明、href 地址、blank 是true否false新窗口打开  index:true 首页显示
const linksConfig = [
  {
    categoryTitle: "常用网址",
    categoryEn: "Popular Sites",
    items: [
      { icon: "💰", title: "黑龙江省电子税务局", desc: "申报、缴税、开票，个企都用得上", href: "https://etax.heilongjiang.chinatax.gov.cn:8443/", blank: true ,index:true},
      { icon: "🔗", title: "政企商家网址", desc: "执照年检，一网通办，旅馆信息", href: "article.html?id=%E6%94%BF%E4%BC%81%E5%95%86%E5%AE%B6%E7%BD%91%E5%9D%80", blank:true,index:true },
      { icon: "🛍", title: "京东（JD.COM）", desc: "正品低价、品质保障、配送及时", href: "https://www.jd.com/", blank: true,index:true },
      { icon: "🛒", title: "淘宝网（已买到）", desc: "超多好物，淘你喜欢. 购物就选淘宝", href: "https://buyertrade.taobao.com/trade/itemlist/list_bought_items.htm?spm=a21bo.jianhua/a.bought.1.5af92a89JfVbru", blank: true,index:true }

    ]
  },

  {
    categoryTitle: "影音娱乐",
    categoryEn: "Media & Entertainment",
    items: [
      { icon: "🎵", title: "舒客 MP3 播放器", desc: "本站自制的小工具，网页里直接听歌", href: "mp3/", blank: true,index:true},
      { icon: "🎧", title: "36DJ 网", desc: "车载 DJ 舞曲、慢摇串烧下载", href: "https://www.36dj.com/", blank: true },
      { icon: "📺", title: "CCTV 直播", desc: "CCTV 在线直播及中央电视台节目表", href: "https://tv.cctv.com/live/", blank: true}

    ]
  },

  {
    categoryTitle: "实用工具",
    categoryEn: "Useful Tools",
    items: [
{ icon: "🛠", title: "工具哇！", desc: "在线工具大全，无需下载，打开即用", href: "https://toolwa.com/", blank: true },
{ icon: "❄️", title: "在线工具", desc: "420个在线工具软件，打开即用", href: "https://www.lddgo.net/index", blank: true },


{ icon: "🖨️", title: "打印机驱动网", desc: "各品牌打印机、扫描仪驱动下载", href: "https://www.dyjqd.com/", blank: true,index:true },
{ icon: "🖥", title: "测速网", desc: "网速测试、宽带提速、游戏测速", href: "https://www.speedtest.cn/", blank: true },
{ icon: "🎬", title: "视频下载", desc: "视频下载，免费解析去水印工具", href: "http://www.hellotik.app/zh", blank: true }







    ]
  },




];

