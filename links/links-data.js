// links-data.js 常用网址配置
// 结构：categoryTitle 分组名 / categoryEn 英文名 / items 链接项
// 每项：icon 图标、title 名称、desc 说明、href 地址、blank 是否新窗口打开
const linksConfig = [
  {
    categoryTitle: "办税与驱动",
    categoryEn: "Tax & Drivers",
    items: [
      { icon: "🧾", title: "黑龙江省电子税务局", desc: "申报、缴税、开票，个企都用得上", href: "https://etax.heilongjiang.chinatax.gov.cn:8443/", blank: true ,index:true},
      { icon: "🔗", title: "工商执照年检", desc: "国家企业信用信息公示系统", href: "https://gsxt.hlj.gov.cn/login.jspx", blank: true },
      { icon: "🖨️", title: "打印机驱动网", desc: "各品牌打印机、扫描仪驱动下载", href: "https://www.dyjqd.com/", blank: true,index:true }
    ]
  },
  {
    categoryTitle: "影音与工具",
    categoryEn: "Video & Tools",
    items: [
      { icon: "🎵", title: "舒客 MP3 播放器", desc: "本站自制的小工具，网页里直接听歌", href: "mp3/", blank: true,index:true },
      { icon: "🎧", title: "36DJ 网", desc: "车载 DJ 舞曲、慢摇串烧下载", href: "https://www.36dj.com/", blank: true },
      { icon: "📺", title: "CCTV 直播", desc: "CCTV 在线直播及中央电视台节目表", href: "https://tv.cctv.com/live/", blank: true,index:true },
      { icon: "🛠", title: "工具哇！", desc: "在线工具大全，无需下载，打开即用", href: "https://toolwa.com/", blank: true },
      { icon: "🖥", title: "测速网", desc: "网速测试、宽带提速、游戏测速", href: "https://www.speedtest.cn/", blank: true },
      { icon: "🎬", title: "视频下载", desc: "视频下载，免费解析去水印工具", href: "http://www.hellotik.app/zh", blank: true }
    ]
  }
];

