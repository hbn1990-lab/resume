// ============================================================
// active_config.js — 当前投递公司的配置
// 使用方法：复制 config_母体.js，改名为 active_config.js，修改内容
// ============================================================

var RESUME_CONFIG = {

  // ── 基本信息 ──────────────────────────────────────────────
  targetRole:    "系统策划",       // 意向岗位（显示在侧边栏）
  targetCompany: "我的花园世界",   // 目标公司（用于导出文件命名）

  // ── 编辑器密码 ────────────────────────────────────────────
  // 修改这里即可更换密码，区分大小写
  editorPassword: "111",

  // ── 默认展开哪个经历 ──────────────────────────────────────
  // 可选值：indie | xpu | gap | ddd | ha | xiaogutou | avalon | tencent
  defaultSection: "indie",

  // ── 模块显示开关 ──────────────────────────────────────────
  showGap: true,   // 是否显示 Gap·考公·休整 这条经历

  // ── GemScrew 图片（按顺序：UI大图、编辑器1、编辑器2、Cocos截图）
  gemscrewImages: [
    "images/gemscrew_1.jpg",
    "images/gemscrew_2.jpg",
    "images/gemscrew_3.jpg",
    "images/gemscrew_4.jpg"
  ],

  // ── GemScrew 视频（放在 videos/ 文件夹，没有就填 null）
  gemscrewVideo: "videos/gemscrew_demo.mp4",

  // ── 西普大陆子项目图片 ────────────────────────────────────
  xpuImages: {
    fangzhou: ["images/xpu_fangzhou_1.jpg", "images/xpu_fangzhou_2.jpg"],
    pali:     ["images/xpu_pali_1.jpg",     "images/xpu_pali_2.jpg"],
    yongye:   ["images/xpu_yongye_1.jpg",   "images/xpu_yongye_2.jpg"],
    bingxue:  ["images/xpu_bingxue_1.jpg",  "images/xpu_bingxue_2.jpg"],
    leichong: ["images/xpu_leichong_1.jpg", "images/xpu_leichong_2.jpg"],
    xianding: ["images/xpu_xianding_1.jpg", "images/xpu_xianding_2.jpg"]
  },

  // ── 点点互动图片 ──────────────────────────────────────────
  dddImages: {
    ffo: ["images/ffo_1.jpg","images/ffo_2.jpg","images/ffo_3.jpg","images/ffo_4.jpg"],
    cb:  ["images/cb_1.jpg", "images/cb_2.jpg", "images/cb_3.jpg", "images/cb_4.jpg"],
    ff:  ["images/ff_1.jpg", "images/ff_2.jpg", "images/ff_3.jpg", "images/ff_4.jpg"]
  }

};
