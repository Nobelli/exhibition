/* ============================================================
   角色数据（你主要编辑这个文件即可）
   ------------------------------------------------------------
   每个角色是一个对象，字段说明：

   id         唯一标识（英文/拼音，用于详情页跳转，不要重复）
   name       角色名
   subtitle   一句话简介 / 称号
   cover      索引页小卡片的封面图
   avatar     详情页头像
   keywords   搜索关键词 / 标签（索引页搜索用）
   backgrounds 可选背景图列表：{ src: 图片路径, label: 按钮上显示的名字 }
   sections   详情页内容框架（下面详细说明）
   ------------------------------------------------------------
   sections 的 type 支持三种：
   1) list    键值对资料     -> items: [{ label, value }]
   2) text    大段文字       -> content: "段落文字"
   3) gallery 图集           -> items: [{ src, caption }]
   ------------------------------------------------------------
   图片请放在 images/ 目录，路径写相对路径，例如 "images/ailin/cover.jpg"
   ============================================================ */

window.SITE = window.SITE || {};

/* 演示用占位图（渐变 SVG）。正式使用时删掉它，把路径换成真实图片即可 */
function _demoBg(c1, c2) {
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='960' height='640'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
    "<stop offset='0' stop-color='" + c1 + "'/>" +
    "<stop offset='1' stop-color='" + c2 + "'/>" +
    "</linearGradient></defs>" +
    "<rect width='960' height='640' fill='url(#g)'/></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

window.SITE.characters = [

  /* ==================== 格莺斯 ==================== */
  {
    id: "Gerings",
    name: "格莺斯",
    subtitle: "一位……魔女？",
    cover: "images/gerings/cover.png",
    avatar: "images/gerings/avatar2.png",
    keywords: ["魔女","她与群鸟皆过客","魔女回忆录","自由"],
    backgrounds: [
      { src: "images/gerings/background1.png", label: "合照" },
      { src: "images/gerings/background2.png", label: "魔女" },
    ],
    sections: [
      {
        title: "基本资料",
        icon: "📋",
        type: "list",
        items: [
          { label: "名字", value: "格莺斯" },
          { label: "年龄", value: "？" },
          { label: "生日", value: "10.2" },
          { label: "身高", value: "165" },
          { label: "种族", value: "人类？" },
          { label: "职业", value: "魔女" }
        ]
      },
      {
        title: "外貌设定",
        icon: "🎨",
        type: "text",
        content: "——"
      },
      {
        title: "性格",
        icon: "💭",
        type: "text",
        content: "——"
      },
      {
        title: "背景故事",
        icon: "📖",
        type: "text",
        content: "——"
      },
      {
        title: "图集",
        icon: "🖼️",
        type: "gallery",
        items: [
          { src: "images/gerings/gallery1.png", caption: "说明" },
          { src: "images/gerings/gallery2.png", caption: "同上" },
          { src: "images/gerings/gallery3.png", caption: "同上2" },
          { src: "images/gerings/gallery4.png", caption: "同上3" },
          { src: "images/gerings/gallery5.png", caption: "同上4" },
          { src: "images/gerings/gallery6.png", caption: "同上5" },
          { src: "images/gerings/gallery7.png", caption: "同上6" },
          { src: "images/gerings/gallery8.png", caption: "同上7" },
          { src: "images/gerings/gallery9.png", caption: "同上8" },
          { src: "images/gerings/gallery10.png", caption: "同上9" },
          { src: "images/gerings/gallery11.png", caption: "同上1" }
        ]
      }
    ]
  },

  /* ==================== 阿诺维奇 ==================== */
  {
    id: "Amemiya",
    name: "阿诺维奇·梅拉",
    subtitle: "Daughter of the Ocean…？",
    cover: "images/Amemiya/cover.png",
    avatar: "images/Amemiya/avatar.png",
    keywords: ["God of the Indian Ocean", "Sirens' Patron saint", "〔What the hell that is fucking CRaZy〕"],
    backgrounds: [
      { src: "images/Amemiya/background1.png", label: "背景名称" },
    ],
    sections: [
      {
        title: "基本资料",
        icon: "📋",
        type: "list",
        items: [
          { label: "名字", value: "阿诺维奇·梅拉（Ανόβιτς Μελά）" },
          { label: "年龄", value: "705" },
          { label: "生日", value: "10.24" },
          { label: "身高", value: "1.89m（含章鱼尾全长3.1m）" },
          { label: "种族", value: "亚欧人种/蓝环章鱼" },
          { label: "职业", value: "印度洋孕育出的保护神 海妖的支配者与引路人" }
        ]
      },
      {
        title: "外貌设定",
        icon: "🎨",
        type: "text",
        content: "- 眼睛：金眸白瞳下垂眼\n- 眉毛：上挑柳叶眉\n- 鼻子：左侧有金色鼻钉\n- 嘴唇：常涂口蓝 非天生\n- 肤色：棕黑色皮肤\n- 面部特殊标记：右眼角有蓝色泪痣 眼下有金色纹路\n-发型发色：深蓝长直发\n-身材体型：梨形微瘦偏矮\n-服饰穿搭：喜欢穿连衣裙，经常在自己身上挂各种丁零当啷的小东西和被水泡坏了的电子玩具\n-肢体细节：右臂是半透明淡蓝色液体构成 有实感"
      },
      {
        title: "性格",
        icon: "💭",
        type: "text",
        content: "-活泼乐观 基本不会因为什么事而难过 即使难过也表现的很彻底 不会藏着掖着 情绪价值高 较为可靠\n-偏执傲慢 自负且享受精神胜利 分享是为了窃见伙伴表现来进行观察学习 但大部分时候很真诚表里如一 说话很直容易让人来不及捂嘴\n-三观倾向：能聊天（单方面也算）的都是朋友 伤害朋友的都是敌人 除此之外前提是完全以自我为中心"
      },
      {
        title: "背景故事",
        icon: "📖",
        type: "text",
        content: "-背景参考：希腊神话\n-出生地：曼德海峡 无具体国籍但拥有半希腊人种\n-从小在热带海洋长大的家伙…果然热情的要死啊喂XXXD\n-极其喜欢交友的人，当然一夜情也很多，会随机在沿海国家的沙滩上调戏小伙子/小姑娘\n-这辈子就没受过什么苦的孩子，心智仍然有些天真"
      },
      {
        title: "图集",
        icon: "🖼️",
        type: "gallery",
        items: [
          { src: "images/Amemiya/gallery1.png", caption: "说明" },
        ]
      }
    ]
  }
];
