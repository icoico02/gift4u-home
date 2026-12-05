// 主面板上的项目列表。加新项目只改这里，然后重新部署：
//   git add -A && git commit -m "..." && git push（GitHub Pages 自动更新）
// status: "live" 可以点进去；"soon" 显示「即将上线」，不能点。
// art: 有预览图就填 image；没有就用 glyph + 渐变色。
window.GIFT4U_PROJECTS = [
  {
    id: "tree",
    status: "live",
    title: "送你一棵圣诞树",
    tag: "圣诞限定",
    desc: "星星点亮圣诞树，雪花飘落、烟花升起。写上名字和祝福，生成一棵只属于 TA 的树。",
    url: "https://xmtree.gift4u.qd.je",
    image: "img/tree.jpg",
    extra: { label: "日本語版", url: "https://xmtree.jp.gift4u.qd.je" },
  },
  {
    id: "letter",
    status: "live",
    title: "一封会燃烧的情书",
    tag: "表白 · 纪念日",
    desc: "拆开信、读完它，看它燃成火焰，余烬升起，聚成一朵发光的玫瑰。",
    url: "https://special-letter.pages.dev",
    image: "img/letter.jpg",
  },
  {
    id: "career",
    status: "live",
    title: "职业方向探索",
    tag: "前 5 题免费",
    desc: "36 道生活情境题，看清职业兴趣、优势和工作偏好，给出可以先尝试的方向。",
    url: "https://career.gift4u.qd.je",
    glyph: "🧭",
    colors: ["#1e3a5f", "#3b82a0", "#7cc4b8"],
  },
  {
    id: "card",
    status: "soon",
    title: "在线贺卡",
    tag: "即将上线",
    desc: "一张会动的电子贺卡，写好祝福直接发给 TA。",
    glyph: "✉️",
    colors: ["#4a1d3a", "#9b3d5e", "#e0a26b"],
  },
];
