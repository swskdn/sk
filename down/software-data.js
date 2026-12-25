/* ============================================================
 * 软件下载页 · 数据配置文件（维护只改这里）
 * ------------------------------------------------------------
 * 以后新增 / 修改 / 删除软件，只需要编辑本文件，不用动 download.html。
 *
 * 结构说明：
 *   categories  —— 分类数组，每个分类一组卡片
 *     title       分类标题（中文）
 *     en          分类标题后的英文小字
 *     desc        分类下面的说明文字
 *     extraClass  分类区块附加样式（一般留空；需要浅底区块填 "soft"）
 *     items       该分类下的软件卡片数组
 *       title     软件名称
 *       desc      软件说明文字
 *       links     卡片上的按钮数组（一个软件可以有多个按钮）
 *         text      按钮文字
 *         href      链接地址（官网完整网址，或 down/ 开头的本地文件路径）
 *         blank     true = 新标签页打开；false = 当前页打开
 * ============================================================ */

window.SOFTWARE_DATA = {
  categories: [
  
  
  
    {
      title: "常用软件",
      en: "Common Software",
      desc: "装机必备常用软件，官网安全下载。",
      extraClass: "",
      items: [
        {
          title: "微信电脑版",
          icon: "down/icon/wx.jpg",
          desc: "扫码登录，聊天记录可与手机同步",
          links: [
            { text: "官网下载", href: "https://pc.weixin.qq.com/", blank: true }
          ]
        },
        {
          title: "QQ 电脑版",
          icon: "down/icon/qq.jpg",
          desc: "官方下载页，所有版本都在这里",
          links: [
            { text: "官网下载", href: "https://im.qq.com/index/#/windows", blank: true }
          ]
        },
        {
          title: "谷歌浏览器 Chrome",
          icon: "down/icon/google.jpg",
          desc: "国内可用的下载入口，网页兼容性最好",
          links: [
            { text: "官网下载", href: "https://www.google.cn/intl/zh-CN/chrome/", blank: true }
          ]
        },
        {
          title: "鲁大师 去广告单文件版",
          icon: "down/icon/lds.jpg",
          desc: "鲁大师 5.15.18.2001去广告单文件版",
          links: [
            { text: "本站下载 卷1", href: "down/鲁大师 5.15.18.2001去广告单文件版.z01", blank: true },
            { text: "本站下载 卷2", href: "down/鲁大师 5.15.18.2001去广告单文件版.zip", blank: true }
          ]
        },
        {
          title: "GEEK 卸载器",
          icon: "down/icon/geek.jpg",
          desc: "强制移除，清除残留，垃圾软件克星",
          links: [
            { text: "本站下载", href: "down/GEEK卸载器.exe", blank: true }
          ]
        },
        {
          title: "舒客常用软件",
          icon: "down/icon/skdown.jpg",
          desc: "装机必备，安全下载，一键安装",
          links: [
            { text: "本站下载", href: "down/舒客常用软件.exe", blank: true }
          ]
        }

      ]
    },
	
	
	
	
	
	
	
	
    {
      title: "游戏娱乐",
      en: "Games",
      desc: "下班放松用的平台与游戏。",
      extraClass: "soft",
      items: [
        {
          title: "波克城市",
          icon: "down/icon/bk.jpg",
          desc: "休闲棋牌游戏平台，注册后可直接开玩",
          links: [
            { text: "进入官网下载", href: "https://www.pook.com/bkddz/ks/bkddz071601.html", blank: true }
          ]
        },
        {
          title: "Steam 客户端",
          icon: "down/icon/steam.jpg",
          desc: "安装后可在商店购买与运行游戏",
          links: [
            { text: "进入官网下载", href: "https://store.steampowered.com/about/", blank: true }
          ]
        },
        {
          title: "WeGame 客户端",
          icon: "down/icon/wegame.jpg",
          desc: "WeGame 一起更好玩",
          links: [
            { text: "进入官网下载", href: "https://www.wegame.com.cn/home/", blank: true }
          ]
        }
		
		
		
		
		
      ]
    },
	
	
	
	
	
	
	
    {
      title: "系统与办公",
      en: "System & Office",
      desc: "系统软件及单位和个体户常用的税务客户端。",
      extraClass: "",
      items: [
	    {
          title: "Windows激活工具",
          icon: "down/icon/jh.jpg",
          desc: "激活前请先关闭杀毒软件，并以管理员身份运行激活软件",
          links: [
            { text: "Win7下载", href: "down/Win7秘密武器.zip", blank: true },
			{ text: "Win10/11下载", href: "down/Win10-11秘密武器.zip", blank: true }
          ]
        },
        {
          title: "自然人电子税务局扣缴端",
          icon: "down/icon/kjd.jpg",
          desc: "黑龙江省税务局官方页面，用于个人所得税扣缴申报，下载前请看清版本说明",
          links: [
            { text: "官方下载页", href: "http://heilongjiang.chinatax.gov.cn/art/2021/11/23/art_7660_292465.html", blank: true }
          ]
        },
        {
          title: "找不到要用的软件？",
          icon: "down/icon/cz.jpg",
          desc: "各行业专用软件，可以到店里说一声，我们帮你找官方安装包并装好",
          links: [
            { text: "联系门店", href: "contact.html", blank: false }
          ]
        }
      ]
    }
	
	
	
  ]
};
//（注：内容由AI生成）
