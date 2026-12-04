// ==UserScript==
// @name         吾爱破解论坛 · 暗黑模式
// @namespace    https://www.52pojie.cn/
// @version      1.6.10
// @description  为吾爱破解论坛适配暗黑模式，支持暗色/亮色/跟随系统、颜色自定义与功能开关
// @match        https://www.52pojie.cn/*
// @match        https://52pojie.cn/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  'use strict';

  const CSS = `/* ===== 吾爱破解论坛 · 暗黑模式 ===== */

html[data-pj-theme="dark"] {
  --pj-bg: #3c3c3c;
  --pj-bg-1: #333333;
  --pj-bg-2: #454545;
  --pj-bg-3: #4d4d4d;
  --pj-bg-4: #565656;
  --pj-border: #5f6368;
  --pj-border-soft: #4f4f4f;
  --pj-text: #e8eaed;
  --pj-text-strong: #f1f3f4;
  --pj-text-dim: #bdc1c6;
  --pj-link: #8ab4f8;
  --pj-link-hover: #aecbfa;
  --pj-accent: #1a73e8;
  --pj-hot: #f19790;
  --pj-blue: #f1c4cd;
  color-scheme: dark;
}

/* ---------- 基础 ---------- */
html[data-pj-theme="dark"],
html[data-pj-theme="dark"] body {
  background-color: var(--pj-bg) !important;
  background-image: none !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] body { min-height: 100vh; }

html[data-pj-theme="dark"] a { color: var(--pj-link); }
html[data-pj-theme="dark"] a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] .xi2,
html[data-pj-theme="dark"] .xi2 a,
html[data-pj-theme="dark"] a.xi2 { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .xg1,
html[data-pj-theme="dark"] .xg1 a { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .xg2 { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .pipe { color: #8b8f94 !important; }
html[data-pj-theme="dark"] .xi1,
html[data-pj-theme="dark"] .onerror { color: var(--pj-hot) !important; }
html[data-pj-theme="dark"] a:visited { color: #c58af9; }

html[data-pj-theme="dark"] ::selection { background: var(--pj-link); color: #202124; }
html[data-pj-theme="dark"] ::-webkit-scrollbar { width: 10px; height: 10px; }
html[data-pj-theme="dark"] ::-webkit-scrollbar-track { background: var(--pj-bg-1); }
html[data-pj-theme="dark"] ::-webkit-scrollbar-thumb {
  background: var(--pj-border);
  border-radius: 5px;
  border: 2px solid var(--pj-bg-1);
}
html[data-pj-theme="dark"] ::-webkit-scrollbar-thumb:hover { background: #757b80; }

/* ---------- 表单与按钮 ---------- */
html[data-pj-theme="dark"] .px,
html[data-pj-theme="dark"] .pt,
html[data-pj-theme="dark"] .ps,
html[data-pj-theme="dark"] select,
html[data-pj-theme="dark"] input[type="text"],
html[data-pj-theme="dark"] input[type="password"],
html[data-pj-theme="dark"] input[type="search"],
html[data-pj-theme="dark"] textarea {
  background: var(--pj-bg-1) none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: none !important;
}
html[data-pj-theme="dark"] ::placeholder { color: #9aa0a6 !important; }
html[data-pj-theme="dark"] .pn {
  background: var(--pj-bg-3) none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: none !important;
}
html[data-pj-theme="dark"] a.pn,
html[data-pj-theme="dark"] .pn strong,
html[data-pj-theme="dark"] .pn em,
html[data-pj-theme="dark"] .pn span { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .pnc {
  background: var(--pj-accent) none !important;
  border-color: var(--pj-accent) !important;
}
html[data-pj-theme="dark"] .pnc strong { color: #fff !important; }

/* ---------- 表单细节：光标 / 勾选 / 禁用 / 自动填充 ---------- */
html[data-pj-theme="dark"] input,
html[data-pj-theme="dark"] textarea,
html[data-pj-theme="dark"] select { caret-color: var(--pj-text); }
html[data-pj-theme="dark"] input[type="checkbox"],
html[data-pj-theme="dark"] input[type="radio"] { accent-color: var(--pj-link); }
html[data-pj-theme="dark"] input:disabled,
html[data-pj-theme="dark"] textarea:disabled,
html[data-pj-theme="dark"] select:disabled {
  background: #3a3a3a !important;
  color: #9aa0a6 !important;
}
html[data-pj-theme="dark"] input:-webkit-autofill,
html[data-pj-theme="dark"] textarea:-webkit-autofill,
html[data-pj-theme="dark"] select:-webkit-autofill {
  -webkit-text-fill-color: var(--pj-text) !important;
  -webkit-box-shadow: 0 0 0 1000px var(--pj-bg-1) inset !important;
  box-shadow: 0 0 0 1000px var(--pj-bg-1) inset !important;
  caret-color: var(--pj-text);
}

/* ---------- 顶部工具条 / 头部 / 导航 ---------- */
html[data-pj-theme="dark"] #toptb {
  background: var(--pj-bg-1) !important;
  border-bottom: 1px solid var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] #toptb a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] #toptb a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] #hd { background: transparent !important; }
html[data-pj-theme="dark"] #um,
html[data-pj-theme="dark"] #um a { color: var(--pj-text); }
html[data-pj-theme="dark"] #nv { background: var(--pj-bg-1) none !important; }
html[data-pj-theme="dark"] #nv li { background-image: none !important; }
html[data-pj-theme="dark"] #nv li.a { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] #nv li.a a,
html[data-pj-theme="dark"] #nv li.a a:hover {
  background: transparent none !important;
  background-image: none !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #nv li a { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] #nv li a:hover { background: rgba(255, 255, 255, .08) !important; }
html[data-pj-theme="dark"] #qmenu {
  background-image: none !important;
  background-color: var(--pj-bg-3) !important;
  border: 1px solid var(--pj-border);
  border-radius: 4px;
  box-sizing: border-box;
  line-height: 22px !important;
  height: 24px !important;
  color: var(--pj-text-strong) !important;
}
html[data-pj-theme="dark"] #qmenu.a { background-color: var(--pj-bg-4) !important; }
html[data-pj-theme="dark"] .comiis_nav {
  background: var(--pj-bg-2) none !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .comiis_nav a { color: var(--pj-text); }
html[data-pj-theme="dark"] .comiis_nav a:hover { color: var(--pj-link-hover); }
/* 版块快捷导航的图标是整张白底 JPG，默认隐藏并保留原有 58px 间隔，可在设置中开启 */
html[data-pj-theme="dark"] .comiis_nav ul[class*="nav_ico"] {
  background-image: none !important;
  background-color: transparent !important;
  position: relative;
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico01::before {
  background-image: url(https://static.52pojie.cn/static/image/common/nav_ico01.jpg);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico02::before {
  background-image: url(https://static.52pojie.cn/static/image/common/nav_ico02.jpg);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico03::before {
  background-image: url(https://static.52pojie.cn/static/image/common/nav_ico03.jpg);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico04::before {
  background-image: url(https://static.52pojie.cn/static/image/common/nav_ico04.jpg);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul[class*="nav_ico"]::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 46px;
  height: 50px;
  background-repeat: no-repeat;
  background-position: 0 0;
  filter: grayscale(1) invert(0.73) brightness(1.1) contrast(1.04);
  pointer-events: none;
}
html[data-pj-theme="dark"] #scbar {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .scbar_icon_td {
  background-image: none !important;
  background-color: #333333 !important;
}
html[data-pj-theme="dark"] .scbar_txt_td,
html[data-pj-theme="dark"] .scbar_type_td {
  background-image: none !important;
  background-color: var(--pj-bg-1) !important;
}
html[data-pj-theme="dark"] #scbar_txt {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #scbar_type { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] #scbar_btn {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #scbar_btn strong { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] #scbar_btn:hover strong { color: var(--pj-link-hover) !important; }
html[data-pj-theme="dark"] #scbar_hot strong,
html[data-pj-theme="dark"] #scbar_hot a { color: var(--pj-text-dim) !important; }

/* ---------- 面包屑 / 版块头 ---------- */
html[data-pj-theme="dark"] #pt,
html[data-pj-theme="dark"] #pt .z a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] #pt .z a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] #pt .z em { background-image: none !important; }

/* ---------- 面板 / 通用容器 ---------- */
html[data-pj-theme="dark"] .bm,
html[data-pj-theme="dark"] .bmw,
html[data-pj-theme="dark"] .bm2 .bm2_b {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .bm_h,
html[data-pj-theme="dark"] .bmw .bm_h,
html[data-pj-theme="dark"] .bmn,
html[data-pj-theme="dark"] .fl .bm_h {
  background: var(--pj-bg-3) none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .bm_h a,
html[data-pj-theme="dark"] .bmw .bm_h a,
html[data-pj-theme="dark"] .bm_h h1 a,
html[data-pj-theme="dark"] .bm_h h2 a { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .bm_h a:hover,
html[data-pj-theme="dark"] .bmw .bm_h a:hover { color: var(--pj-link-hover) !important; }
html[data-pj-theme="dark"] .bm_c { background: transparent !important; }
html[data-pj-theme="dark"] .bml .bm_h {
  background: transparent !important;
  border-color: transparent !important;
}
html[data-pj-theme="dark"] .bml .bm_h h1 a { color: var(--pj-text-strong) !important; }

/* ---------- 表格 ---------- */
html[data-pj-theme="dark"] table th {
  background: var(--pj-bg-3) !important;
  color: var(--pj-text-strong) !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] table td { border-color: var(--pj-border-soft) !important; }

/* ---------- 分页 ---------- */
html[data-pj-theme="dark"] .pg a,
html[data-pj-theme="dark"] .pg strong,
html[data-pj-theme="dark"] .pgb a,
html[data-pj-theme="dark"] .pg label {
  background-color: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .pg strong {
  background-color: var(--pj-accent) !important;
  border-color: var(--pj-accent) !important;
  color: #fff !important;
}
html[data-pj-theme="dark"] .pg a:hover,
html[data-pj-theme="dark"] .pgb a:hover {
  border-color: var(--pj-link) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .pg label { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .pg label .px {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
}

/* ---------- 下拉菜单 / 浮层 ---------- */
html[data-pj-theme="dark"] .p_pop,
html[data-pj-theme="dark"] .p_pof,
html[data-pj-theme="dark"] .sllt,
html[data-pj-theme="dark"] .tip {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .45) !important;
}
html[data-pj-theme="dark"] .p_pop a {
  border-bottom-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .p_pop a:hover,
html[data-pj-theme="dark"] .p_pop a.a,
html[data-pj-theme="dark"] .p_pop li.a a,
html[data-pj-theme="dark"] #fjump_menu li.a a {
  background-color: var(--pj-bg-4) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .fwin { background: var(--pj-bg-2) !important; border-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .flb { background: var(--pj-bg-3) !important; color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .flb em a,
html[data-pj-theme="dark"] .flb strong { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .flbc { background-color: transparent !important; }

/* ---------- 头像 / 图片 ---------- */
html[data-pj-theme="dark"] .avt img {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] #hd h2 img {
  filter: brightness(0) invert(1);
}

/* ---------- 首页信息条 / 排行榜模块 ---------- */
html[data-pj-theme="dark"] #chart { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .chart {
  background-image: none !important;
  padding-left: 0 !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] .chart em,
html[data-pj-theme="dark"] #an li em { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .toptitle_7ree { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .toptitle_7ree td { border-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .toptitle_7ree a { color: var(--pj-text-strong); }
/* 分隔线：站点原本的虚线样式，颜色调淡 */
html[data-pj-theme="dark"] .threadline_7ree {
  border-bottom: 1px dashed rgba(182, 187, 193, .45) !important;
}

/* ---------- 热门模块图标：开 / 关 / 1 / 2 / 3 ---------- */
html[data-pj-hot-icons="off"] .boxbg_7ree {
  background-image: none !important;
  padding-left: 0 !important;
}
html[data-pj-hot-icons="1"] .boxbg_7ree,
html[data-pj-hot-icons="2"] .boxbg_7ree,
html[data-pj-hot-icons="3"] .boxbg_7ree {
  background-image: none !important;
  padding-left: 0 !important;
}
html[data-pj-hot-icons="1"] .threadline_7ree,
html[data-pj-hot-icons="2"] .threadline_7ree,
html[data-pj-hot-icons="3"] .threadline_7ree {
  position: relative;
  padding-left: 16px;
}
html[data-pj-hot-icons="1"] .threadline_7ree::before {
  content: "";
  position: absolute;
  left: 3px;
  top: 50%;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  border-radius: 50%;
  background: var(--pj-accent, #1a73e8);
}
html[data-pj-hot-icons="2"] .boxbg_7ree { counter-reset: pj-hot; }
html[data-pj-hot-icons="2"] .threadline_7ree { counter-increment: pj-hot; }
html[data-pj-hot-icons="2"] .threadline_7ree::before {
  content: counter(pj-hot);
  position: absolute;
  left: 0;
  top: 2px;
  width: 14px;
  height: 15px;
  line-height: 15px;
  text-align: center;
  font-size: 10px;
  border-radius: 3px;
  background: var(--pj-bg-4, #565656);
  color: var(--pj-text, #e8eaed);
}
html[data-pj-hot-icons="3"] .threadline_7ree::before {
  content: "";
  position: absolute;
  left: 4px;
  top: 4px;
  bottom: 4px;
  width: 2px;
  border-radius: 1px;
  background: var(--pj-accent, #1a73e8);
}
html[data-pj-theme="dark"] .threadline_7ree a { color: #dadce0; }
html[data-pj-theme="dark"] .threadline_7ree a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] .threadline_7ree:hover { background-color: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .threadline_7ree span { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .tipinfo_7ree,
html[data-pj-theme="dark"] [id="mjs:tip"] {
  background-color: var(--pj-bg-3) !important;
  background-image: none !important;
  background: var(--pj-bg-3) !important;
  border: 1px solid var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .55) !important;
}
html[data-pj-theme="dark"] .tipinfo_7ree strong,
html[data-pj-theme="dark"] [id="mjs:tip"] strong { color: var(--pj-hot) !important; }
html[data-pj-theme="dark"] .tipinfo_7ree br,
html[data-pj-theme="dark"] [id="mjs:tip"] br { color: inherit !important; }

/* ---------- 版块列表 ---------- */
html[data-pj-theme="dark"] .tl .th {
  background: var(--pj-bg-3) none !important;
  border-bottom-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .tl .th th { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] #separatorline,
html[data-pj-theme="dark"] #separatorline > tr,
html[data-pj-theme="dark"] #separatorline td,
html[data-pj-theme="dark"] #separatorline th,
html[data-pj-theme="dark"] .tl .ts td,
html[data-pj-theme="dark"] .tl .ts th {
  background: var(--pj-bg-3) none !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] #separatorline th a,
html[data-pj-theme="dark"] #separatorline .forumrefresh,
html[data-pj-theme="dark"] .tl .ts a { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .tl .tf a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] .tl .s.xst,
html[data-pj-theme="dark"] .tl th a.xst,
html[data-pj-theme="dark"] #threadlisttableid .xst { color: var(--pj-text-strong); }
html[data-pj-theme="dark"] .tl .s.xst:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] .tl .by cite a,
html[data-pj-theme="dark"] .tl .by a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] .tl .by em,
html[data-pj-theme="dark"] .tl .num em,
html[data-pj-theme="dark"] .tl .tps,
html[data-pj-theme="dark"] .tl .tps a,
html[data-pj-theme="dark"] .tl .res-ti { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] #threadlisttableid > tbody:hover { background: var(--pj-bg-3); }
html[data-pj-theme="dark"] .ttp {
  background: transparent !important;
  border-bottom-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .ttp a,
html[data-pj-theme="dark"] .ttp strong {
  background-color: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] .ttp a:hover {
  border-color: var(--pj-link) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .ttp .a a,
html[data-pj-theme="dark"] .ttp .a strong {
  background-color: var(--pj-accent) !important;
  border-color: var(--pj-accent) !important;
  color: #fff !important;
}
html[data-pj-theme="dark"] .ttp .num {
  background: var(--pj-border) !important;
  color: var(--pj-text-strong) !important;
}
html[data-pj-theme="dark"] .tl tr:hover th,
html[data-pj-theme="dark"] .tl tr:hover td { background-color: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .tl .threadpre td,
html[data-pj-theme="dark"] .tl .threadpre:hover td { background-color: var(--pj-bg-2) !important; }
html[data-pj-theme="dark"] .tl #forumnewshow,
html[data-pj-theme="dark"] .newthread tr th,
html[data-pj-theme="dark"] .newthread tr td { background: var(--pj-bg-2) !important; }
html[data-pj-theme="dark"] .tl #forumnewshow a,
html[data-pj-theme="dark"] .newthread .new em,
html[data-pj-theme="dark"] .newthread .new em a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .tps a:hover {
  background-color: var(--pj-bg-4) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .tl th a:visited,
html[data-pj-theme="dark"] .tl td.fn a:visited,
html[data-pj-theme="dark"] #threadlisttableid a.xst:visited { color: #c58af9 !important; }

/* ---------- 悬停标题 / 第三方悬停预览 ---------- */
html[data-pj-theme="dark"] #threadlisttableid tr:hover > th,
html[data-pj-theme="dark"] #threadlisttableid tr:hover > td,
html[data-pj-theme="dark"] .tl tr:hover > th,
html[data-pj-theme="dark"] .tl tr:hover > td {
  background-color: var(--pj-bg-3) !important;
}
html[data-pj-theme="dark"] #threadlisttableid tr:hover,
html[data-pj-theme="dark"] .tl tr:hover { background-color: transparent !important; }
html[data-pj-theme="dark"] a.xst:hover,
html[data-pj-theme="dark"] .tl tr:hover a.xst,
html[data-pj-theme="dark"] .tl tr:hover .xst,
html[data-pj-theme="dark"] #threadlisttableid tr:hover .xst {
  background-color: transparent !important;
  background-image: none !important;
  text-decoration: none !important;
}
html[data-pj-theme="dark"] .tl tr:hover .xst > * { background-color: transparent !important; }

/* 站点提示框 */
html[data-pj-theme="dark"] .tip,
html[data-pj-theme="dark"] .tip_c,
html[data-pj-theme="dark"] #append_parent .tip {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .5) !important;
}
html[data-pj-theme="dark"] .tip a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .tip .tip_horn { background-image: none !important; }

/* 常见悬停预览 / 浮层（兼容第三方增强脚本） */
html[data-pj-theme="dark"] .tippy-box,
html[data-pj-theme="dark"] .tippy-content,
html[data-pj-theme="dark"] .tooltip,
html[data-pj-theme="dark"] .tooltip-inner,
html[data-pj-theme="dark"] .popover,
html[data-pj-theme="dark"] .thread-preview,
html[data-pj-theme="dark"] .thread_preview,
html[data-pj-theme="dark"] .post-preview,
html[data-pj-theme="dark"] .post_preview,
html[data-pj-theme="dark"] .hover-preview,
html[data-pj-theme="dark"] .preview-card,
html[data-pj-theme="dark"] .link-preview,
html[data-pj-theme="dark"] [class*="tooltip" i],
html[data-pj-theme="dark"] [id*="tooltip" i],
html[data-pj-theme="dark"] [class*="popover" i],
html[data-pj-theme="dark"] [id*="popover" i],
html[data-pj-theme="dark"] [class$="-tip" i],
html[data-pj-theme="dark"] [class$="_tip" i] {
  background-color: var(--pj-bg-2) !important;
  background-image: none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .5) !important;
}
html[data-pj-theme="dark"] .tippy-box a,
html[data-pj-theme="dark"] .tippy-content a,
html[data-pj-theme="dark"] .tooltip a,
html[data-pj-theme="dark"] .tooltip-inner a,
html[data-pj-theme="dark"] .popover a,
html[data-pj-theme="dark"] .thread-preview a,
html[data-pj-theme="dark"] .thread_preview a,
html[data-pj-theme="dark"] .post-preview a,
html[data-pj-theme="dark"] .post_preview a,
html[data-pj-theme="dark"] .hover-preview a,
html[data-pj-theme="dark"] .preview-card a,
html[data-pj-theme="dark"] [class*="tooltip" i] a,
html[data-pj-theme="dark"] [id*="tooltip" i] a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .tippy-content *:not(a),
html[data-pj-theme="dark"] .tooltip-inner *:not(a),
html[data-pj-theme="dark"] .thread-preview *:not(a),
html[data-pj-theme="dark"] .post-preview *:not(a),
html[data-pj-theme="dark"] .hover-preview *:not(a),
html[data-pj-theme="dark"] .preview-card *:not(a) { color: var(--pj-text) !important; }

/* 站内帖子预览行 */
html[data-pj-theme="dark"] .threadpre,
html[data-pj-theme="dark"] .threadpre td,
html[data-pj-theme="dark"] .threadpretd,
html[data-pj-theme="dark"] [id^="threadPreview"] {
  background-color: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .fl_row td,
html[data-pj-theme="dark"] .fl_row th { border-top-color: var(--pj-border-soft) !important; }
html[data-pj-theme="dark"] td[style*="border-right"],
html[data-pj-theme="dark"] td[style*="border-bottom"],
html[data-pj-theme="dark"] td[style*="border-top"] { border-color: var(--pj-border-soft) !important; }

/* ---------- 帖子详情 ---------- */
html[data-pj-theme="dark"] .pl,
html[data-pj-theme="dark"] .pl .pct,
html[data-pj-theme="dark"] .pl .pcb,
html[data-pj-theme="dark"] .pl .plc,
html[data-pj-theme="dark"] .pstl,
html[data-pj-theme="dark"] .rate table {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .pls {
  background: var(--pj-bg-3) !important;
  border-right-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .pls .avatar img {
  background: var(--pj-bg-2) !important;
}
html[data-pj-theme="dark"] .pl .pnv .pls {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .pl .pnv .plc { border-bottom-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .ad .pls { background: var(--pj-border) !important; }
html[data-pj-theme="dark"] .ad .plc { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .pl .pi {
  background: var(--pj-bg-3) !important;
  border-bottom-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .pl .pi strong a,
html[data-pj-theme="dark"] .pl .pi .authi a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .pl .pi strong a { border-color: transparent !important; }
html[data-pj-theme="dark"] .pl .pi strong a:hover { border-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .pl .pi .authi em { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .t_f,
html[data-pj-theme="dark"] .t_fsz,
html[data-pj-theme="dark"] .pct .t_f { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .t_f a { color: var(--pj-link); }
html[data-pj-theme="dark"] .t_f a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] blockquote {
  background-color: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: #d3d6da !important;
}
html[data-pj-theme="dark"] .pl .quote,
html[data-pj-theme="dark"] .quote {
  background-color: var(--pj-bg-3) !important;
  color: #c4c7cc !important;
}
html[data-pj-theme="dark"] .blockcode {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .blockcode code,
html[data-pj-theme="dark"] .blockcode pre {
  background: transparent !important;
  color: var(--pj-text) !important;
}
/* 帖子正文里的普通 pre / highlight.js 代码块 */
html[data-pj-theme="dark"] .t_f pre,
html[data-pj-theme="dark"] .plc pre,
html[data-pj-theme="dark"] #postlist pre {
  background: var(--pj-bg-1) !important;
  background-image: none !important;
  border: 1px solid var(--pj-border-soft) !important;
  border-radius: 6px;
  padding: 10px 12px !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .t_f pre code,
html[data-pj-theme="dark"] .t_f pre code.hljs,
html[data-pj-theme="dark"] .plc pre code,
html[data-pj-theme="dark"] #postlist pre code {
  background: transparent !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .t_f pre em.CopyMyCode,
html[data-pj-theme="dark"] .t_f pre em.hideCode {
  filter: brightness(2.1);
}
/* 帖子正文内的表格 */
html[data-pj-theme="dark"] .t_f table,
html[data-pj-theme="dark"] .t_f tbody,
html[data-pj-theme="dark"] .t_f tr,
html[data-pj-theme="dark"] .t_f td {
  background: transparent !important;
  background-color: transparent !important;
}
html[data-pj-theme="dark"] .t_f table th {
  background: var(--pj-bg-3) !important;
}
html[data-pj-theme="dark"] .pl .blockcode ol li:hover {
  background: var(--pj-bg-3) !important;
  color: var(--pj-link) !important;
}
html[data-pj-theme="dark"] .pct .showhide {
  background-color: var(--pj-bg-3) !important;
  border-color: #59404a !important;
}
html[data-pj-theme="dark"] .locked,
html[data-pj-theme="dark"] .attach_nopermission {
  background-color: var(--pj-bg-3) !important;
  border-color: #59404a !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .attach_nopermission { background-image: none !important; }
html[data-pj-theme="dark"] .attach_nopermission div { border-color: var(--pj-bg-2) !important; }
html[data-pj-theme="dark"] .locked strong { color: var(--pj-hot) !important; }
html[data-pj-theme="dark"] .locked a,
html[data-pj-theme="dark"] .attach_nopermission a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .t_f .pstatus { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .tattl,
html[data-pj-theme="dark"] .tattl dt,
html[data-pj-theme="dark"] .tattl dd { color: var(--pj-text); border-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .pct .sign,
html[data-pj-theme="dark"] .sign { color: var(--pj-text-dim) !important; border-color: var(--pj-border-soft) !important; }
html[data-pj-theme="dark"] .pbl a {
  color: var(--pj-link);
  border-color: var(--pj-bg-2);
}
html[data-pj-theme="dark"] .pbl li { border-right-color: var(--pj-border); }
html[data-pj-theme="dark"] .rate dt strong {
  background: var(--pj-bg-3) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .rate dt strong a em { color: var(--pj-hot) !important; }
html[data-pj-theme="dark"] .ratt,
html[data-pj-theme="dark"] .rate .ratt { border-bottom-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .ratl .xw1 .xi1,
html[data-pj-theme="dark"] .icon_ring { background: #3a2f18 !important; }
html[data-pj-theme="dark"] .psth {
  background-color: #2c2413 !important;
  color: #e8d8a6 !important;
}
html[data-pj-theme="dark"] #hiddenpoststip { background: var(--pj-bg-2) !important; }
html[data-pj-theme="dark"] #hiddenpoststip a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .bui {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .45) !important;
}
html[data-pj-theme="dark"] .zoominner { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .attach_preview,
html[data-pj-theme="dark"] .attach_preview img { border-color: var(--pj-border) !important; }

/* ---------- 发帖 / 回复编辑器 ---------- */
html[data-pj-theme="dark"] .tedt {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .tedt .bar {
  background: var(--pj-bg-3) !important;
  border-bottom-color: var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] .tedt .bar a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] .tedt .bar a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] .tedt .area { background: var(--pj-bg-1) !important; }
html[data-pj-theme="dark"] .tedt .pt {
  background: transparent !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .fpd a { filter: invert(1) brightness(.85); }
html[data-pj-theme="dark"] .fpd a:hover { filter: invert(1) brightness(1.1); }

/* ---------- 右侧悬浮工具条 ---------- */
html[data-pj-theme="dark"] #jz52top,
#jz52top {
  display: flex !important;
  flex-direction: column;
  gap: 6px;
}
html[data-pj-theme="dark"] #jz52top > span,
#jz52top > span {
  display: block;
}
html[data-pj-theme="dark"] #jz52top a {
  filter: invert(0.79) brightness(1);
  border-radius: 8px !important;
  border: none !important;
}
html[data-pj-theme="dark"] #jz52top a:hover {
  filter: invert(0.68) brightness(1.02);
}
#jz52top .pj-tool-btn {
  all: unset;
  box-sizing: border-box;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f8f8f8;
  border: 1px solid #cdcdcd;
  color: #787878;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
html[data-pj-theme="dark"] #jz52top .pj-tool-btn {
  background: #3c4043;
  border: none;
  color: #e8eaed;
}
html[data-pj-theme="dark"] #jz52top .pj-tool-btn:hover {
  background: #4a4d51;
}
#jz52top .pj-tool-btn:focus-visible {
  outline: 2px solid #8ab4f8;
  outline-offset: 2px;
}
#jz52top .pj-tool-btn svg {
  width: 20px;
  height: 20px;
  display: block;
  pointer-events: none;
}
html[data-pj-theme="dark"] #jzqrn,
html[data-pj-theme="dark"] #jzwon,
html[data-pj-theme="dark"] #jzfxn {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] #jzqrn p { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] #jzfxn h3 {
  background: var(--pj-bg-3) !important;
  border-bottom-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}

/* ---------- 提示 / 警告 ---------- */
html[data-pj-theme="dark"] .ntc_l {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: #fdd663 !important;
}
html[data-pj-theme="dark"] .alert_error,
html[data-pj-theme="dark"] .alert_info,
html[data-pj-theme="dark"] .alert_right { color: var(--pj-text) !important; }

/* ---------- 页脚 ---------- */
html[data-pj-theme="dark"] #ft {
  background: transparent !important;
  border-top-color: var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] #ft a { color: var(--pj-text-dim); }
html[data-pj-theme="dark"] #ft a:hover { color: var(--pj-link-hover); }
html[data-pj-theme="dark"] hr.l { background: var(--pj-border) !important; }
html[data-pj-theme="dark"] hr.da { border-top-color: var(--pj-border) !important; }

/* ---------- 内容里的深色字体（版规等） ---------- */
html[data-pj-theme="dark"] font[color="#000000"],
html[data-pj-theme="dark"] font[color="#000"],
html[data-pj-theme="dark"] font[color="#111111"],
html[data-pj-theme="dark"] font[color="#222222"],
html[data-pj-theme="dark"] font[color="#333333"],
html[data-pj-theme="dark"] font[color="#333"],
html[data-pj-theme="dark"] font[color="#444444"],
html[data-pj-theme="dark"] font[color="#555555"],
html[data-pj-theme="dark"] font[color="#666666"],
html[data-pj-theme="dark"] font[color="#777777"],
html[data-pj-theme="dark"] font[color="#888888"],
html[data-pj-theme="dark"] font[color="#999999"] { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] font[color="#0000ff"],
html[data-pj-theme="dark"] font[color="#0000FF"],
html[data-pj-theme="dark"] font[color="#00f"],
html[data-pj-theme="dark"] font[color="#000080"],
html[data-pj-theme="dark"] font[color="#00008b"],
html[data-pj-theme="dark"] font[color="blue" i] { color: var(--pj-blue) !important; }
html[data-pj-theme="dark"] font[color="#008000"],
html[data-pj-theme="dark"] font[color="#009900"],
html[data-pj-theme="dark"] font[color="#006400"],
html[data-pj-theme="dark"] font[color="green"] { color: #6fcf97 !important; }
html[data-pj-theme="dark"] font[color="#800000"],
html[data-pj-theme="dark"] font[color="#8b0000"],
html[data-pj-theme="dark"] font[color="darkred" i],
html[data-pj-theme="dark"] font[color="#ff0000" i],
html[data-pj-theme="dark"] font[color="#f00" i],
html[data-pj-theme="dark"] font[color="#ee1b2e" i],
html[data-pj-theme="dark"] font[color="#cc0000" i],
html[data-pj-theme="dark"] font[color="#c00" i],
html[data-pj-theme="dark"] font[color="#a90000" i],
html[data-pj-theme="dark"] font[color="red" i] { color: var(--pj-hot) !important; }
html[data-pj-theme="dark"] font[color="#800080"],
html[data-pj-theme="dark"] font[color="purple"] { color: #d59bff !important; }

/* ---------- 站点写死的红/蓝文字统一配色 ---------- */
/* 大红色系（内联 style）→ 浅粉红 var(--pj-hot) */
html[data-pj-theme="dark"] body [style*="color:red" i],
html[data-pj-theme="dark"] body [style*="color: red" i],
html[data-pj-theme="dark"] body [style*="color:#f00" i],
html[data-pj-theme="dark"] body [style*="color: #f00" i],
html[data-pj-theme="dark"] body [style*="color:#ff0000" i],
html[data-pj-theme="dark"] body [style*="color: #ff0000" i],
html[data-pj-theme="dark"] body [style*="color:#ee1b2e" i],
html[data-pj-theme="dark"] body [style*="color: #ee1b2e" i],
html[data-pj-theme="dark"] body [style*="color:#cc0000" i],
html[data-pj-theme="dark"] body [style*="color: #cc0000" i],
html[data-pj-theme="dark"] body [style*="color:#c00" i],
html[data-pj-theme="dark"] body [style*="color: #c00" i],
html[data-pj-theme="dark"] body [style*="color:#a90000" i],
html[data-pj-theme="dark"] body [style*="color: #a90000" i],
html[data-pj-theme="dark"] body [style*="color:#ff4d4f" i],
html[data-pj-theme="dark"] body [style*="color: #ff4d4f" i],
html[data-pj-theme="dark"] body [style*="color:#f26c4f" i],
html[data-pj-theme="dark"] body [style*="color: #f26c4f" i],
html[data-pj-theme="dark"] body [style*="color:rgb(238,27,46)" i],
html[data-pj-theme="dark"] body [style*="color: rgb(238, 27, 46)" i],
html[data-pj-theme="dark"] body [style*="color:rgb(255,0,0)" i],
html[data-pj-theme="dark"] body [style*="color: rgb(255, 0, 0)" i] { color: var(--pj-hot) !important; }

/* 蓝色（内联 style）→ 浅粉 var(--pj-blue) */
html[data-pj-theme="dark"] body [style*="color:blue" i],
html[data-pj-theme="dark"] body [style*="color: blue" i],
html[data-pj-theme="dark"] body [style*="color:#0000ff" i],
html[data-pj-theme="dark"] body [style*="color: #0000ff" i],
html[data-pj-theme="dark"] body [style*="color:#00f" i],
html[data-pj-theme="dark"] body [style*="color: #00f" i],
html[data-pj-theme="dark"] body [style*="color:#000080" i],
html[data-pj-theme="dark"] body [style*="color: #000080" i],
html[data-pj-theme="dark"] body [style*="color:#00008b" i],
html[data-pj-theme="dark"] body [style*="color: #00008b" i],
html[data-pj-theme="dark"] body [style*="color:rgb(0,0,255)" i],
html[data-pj-theme="dark"] body [style*="color: rgb(0, 0, 255)" i] { color: var(--pj-blue) !important; }

/* 链接型热门标题悬停时稍亮 */
html[data-pj-theme="dark"] body a[style*="color:red" i]:hover,
html[data-pj-theme="dark"] body a[style*="color:#ee1b2e" i]:hover,
html[data-pj-theme="dark"] body a[style*="color: #ee1b2e" i]:hover,
html[data-pj-theme="dark"] body a[style*="color:#ff0000" i]:hover,
html[data-pj-theme="dark"] body a[style*="color:#f26c4f" i]:hover { color: #f6b0a9 !important; }

/* 站点 CSS 里写死红色的类 */
html[data-pj-theme="dark"] .vw .hot,
html[data-pj-theme="dark"] .xlda dd .hot,
html[data-pj-theme="dark"] .unfixed,
html[data-pj-theme="dark"] .tattl strong,
html[data-pj-theme="dark"] .tbx strong,
html[data-pj-theme="dark"] .pls p em,
html[data-pj-theme="dark"] .pls dt em,
html[data-pj-theme="dark"] .sltm li.current,
html[data-pj-theme="dark"] .dr h5 a,
html[data-pj-theme="dark"] .ds .si_1 .point strong,
html[data-pj-theme="dark"] .ih dd strong,
html[data-pj-theme="dark"] .xl label,
html[data-pj-theme="dark"] .xl label a,
html[data-pj-theme="dark"] .cr-digest,
html[data-pj-theme="dark"] .cr-ext1,
html[data-pj-theme="dark"] .rq,
html[data-pj-theme="dark"] .pmfl p .a,
html[data-pj-theme="dark"] .tfm .d em,
html[data-pj-theme="dark"] .vw .s strong { color: var(--pj-hot) !important; }

/* 站点 CSS 里写死蓝色的类 */
html[data-pj-theme="dark"] .cr-ext6,
html[data-pj-theme="dark"] .cr-ext4,
html[data-pj-theme="dark"] .cr-follower,
html[data-pj-theme="dark"] .cr-ext3 { color: var(--pj-blue) !important; }

/* 站内关联词链接：站点写死 color:#444 !important，深色底上几乎看不见 */
html[data-pj-theme="dark"] .relatedlink,
html[data-pj-theme="dark"] .relatedlink:hover {
  color: var(--pj-link) !important;
  border-bottom-color: var(--pj-border) !important;
}

/* ---------- 搜索页 ---------- */
html[data-pj-theme="dark"] .sttl {
  background: var(--pj-bg-3) !important;
  border-bottom-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .subtsm { border-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .pbw p { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .slst p span { color: #6fcf97 !important; }
html[data-pj-theme="dark"] .slst p span a { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .tsm .a a { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .cttp .unfold,
html[data-pj-theme="dark"] .cttp .fold { color: var(--pj-link) !important; }

/* ---------- 个人空间 / 广播页 ---------- */
html[data-pj-theme="dark"] #uhd {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] #uhd .tb { border-bottom-color: var(--pj-border) !important; }
html[data-pj-theme="dark"] .tb a,
html[data-pj-theme="dark"] #uhd .tb a {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .tb .a a,
html[data-pj-theme="dark"] #uhd .tb .a a {
  background: var(--pj-bg-4) !important;
  border-color: var(--pj-border) !important;
  border-bottom-color: var(--pj-bg-4) !important;
  color: var(--pj-text-strong) !important;
}
html[data-pj-theme="dark"] .tb .y a {
  background: transparent !important;
  border-color: transparent !important;
}
html[data-pj-theme="dark"] .tb .o,
html[data-pj-theme="dark"] .tb .o a {
  background-color: var(--pj-accent) !important;
  border-color: var(--pj-accent) !important;
  color: #fff !important;
}
html[data-pj-theme="dark"] .flw_article { border-bottom-color: var(--pj-border-soft) !important; }
html[data-pj-theme="dark"] .flw_readfull {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-link) !important;
}
html[data-pj-theme="dark"] .flw_readfull:hover {
  border-color: var(--pj-link) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .flw_image li { background: var(--pj-bg-2) !important; }
html[data-pj-theme="dark"] .flw_loading,
html[data-pj-theme="dark"] .flw_more a {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .flw_attach li {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
  box-shadow: none !important;
}
html[data-pj-theme="dark"] .flw_attach a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .flw_attach a:hover { background-color: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .flw_attach span { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .flw_author,
html[data-pj-theme="dark"] .flw_author a { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .flw_quote { border-left-color: var(--pj-border) !important; }

/* ---------- 关注动态页（我的关注） ---------- */
html[data-pj-theme="dark"] #ct,
html[data-pj-theme="dark"] #ct.ct2_a,
html[data-pj-theme="dark"] #ct.wp,
html[data-pj-theme="dark"] .mn {
  background: transparent !important;
}
html[data-pj-theme="dark"] #followlist > li {
  border-bottom: 1px solid var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] #followlist .flw_article,
html[data-pj-theme="dark"] #followlist .flw_message {
  color: var(--pj-text) !important;
}
/* ---------- 门户页（portal） ---------- */
html[data-pj-theme="dark"] #diy1 .frame {
  background-color: var(--pj-bg-2) !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] #diy1 .frame .block,
html[data-pj-theme="dark"] #diy1 .module {
  background-color: transparent !important;
}
html[data-pj-theme="dark"] #diy1 .module.xl,
html[data-pj-theme="dark"] #diy1 .module.xl1 {
  background-color: var(--pj-bg-1) !important;
}
html[data-pj-theme="dark"] #diy1 .slidebar li {
  background: rgba(255, 255, 255, .16) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #diy1 .slidebar li.on {
  background: var(--pj-accent) !important;
  color: #fff !important;
}
html[data-pj-theme="dark"] #diy1 .frame .title,
html[data-pj-theme="dark"] #diy1 .module .title {
  color: #fff !important;
}
/* ---------- 版块跳转弹层（#flsrchdiv） ---------- */
html[data-pj-theme="dark"] #flsrchdiv {
  background: var(--pj-bg-2) !important;
  border: 1px solid var(--pj-border) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, .55) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #flsrchdiv .mbm {
  color: var(--pj-text) !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] #flsrchdiv input.px {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl li {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl .bbda {
  background: transparent !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text-strong) !important;
}
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl .xw1 a { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl a:hover,
html[data-pj-theme="dark"] #flsrchdiv .jump_bdl .a a {
  background-color: var(--pj-bg-3) !important;
  color: #fff !important;
}`;
  const MODE_KEY = 'pj-dark-mode-mode';
  const LEGACY_KEY = 'pj-dark-mode';
  const SETTINGS_KEY = 'pj-dark-settings';
  const ATTR = 'data-pj-theme';
  const DARK = 'dark';
  const LIGHT = 'light';
  const AUTO = 'auto';

  const DEFAULTS = {
    bg: '#3c3c3c',
    bg2: '#454545',
    border: '#5f6368',
    text: '#e8eaed',
    textDim: '#bdc1c6',
    link: '#8ab4f8',
    accent: '#1a73e8',
    hot: '#f19790',
    blue: '#f1c4cd',
    hotIcons: '3',
    navIcons: true
  };

  /* GM_* 存储优先，未安装管理器时回退到 localStorage */
  function storeGet(key, fallback) {
    try {
      if (typeof GM_getValue === 'function') {
        const value = GM_getValue(key);
        if (value !== undefined && value !== null) return value;
      }
    } catch (e) { /* 忽略 */ }
    try {
      const value = localStorage.getItem(key);
      if (value !== null) return value;
    } catch (e) { /* 忽略 */ }
    return fallback;
  }

  function storeSet(key, value) {
    try {
      if (typeof GM_setValue === 'function') GM_setValue(key, value);
    } catch (e) { /* 忽略 */ }
    try {
      localStorage.setItem(key, value);
    } catch (e) { /* 忽略 */ }
  }

  function loadSettings() {
    let saved = {};
    try {
      const raw = storeGet(SETTINGS_KEY, '');
      if (raw) saved = JSON.parse(raw) || {};
    } catch (e) { saved = {}; }
    const out = {};
    for (const key in DEFAULTS) {
      const fallback = DEFAULTS[key];
      const value = saved[key];
      if (key === 'hotIcons') {
        out[key] = ['on', 'off', '1', '2', '3'].indexOf(value) >= 0 ? value : fallback;
      } else if (typeof fallback === 'boolean') {
        out[key] = typeof value === 'boolean' ? value : fallback;
      } else if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) {
        out[key] = value;
      } else {
        out[key] = fallback;
      }
    }
    return out;
  }

  let settings = loadSettings();
  function saveSettings() {
    storeSet(SETTINGS_KEY, JSON.stringify(settings));
  }

  let mode = storeGet(MODE_KEY, '');
  if (mode !== DARK && mode !== LIGHT && mode !== AUTO) {
    /* 兼容 1.0 版本的 on/off 设置 */
    mode = storeGet(LEGACY_KEY, 'on') === 'off' ? LIGHT : DARK;
  }

  let isTopFrame = true;
  try {
    isTopFrame = window.top === window.self;
  } catch (e) {
    isTopFrame = false;
  }

  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() {
    return mode === DARK || (mode === AUTO && !!mq && mq.matches);
  }

  function shade(hex, delta) {
    const num = parseInt(hex.slice(1), 16);
    const parts = [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    return '#' + parts.map(function (v) {
      const n = Math.max(0, Math.min(255, v + delta));
      return n.toString(16).padStart(2, '0');
    }).join('');
  }

  function varsCSS() {
    const s = settings;
    return 'html[data-pj-theme="dark"]{' +
      '--pj-bg:' + s.bg + ';' +
      '--pj-bg-1:' + shade(s.bg, -9) + ';' +
      '--pj-bg-2:' + s.bg2 + ';' +
      '--pj-bg-3:' + shade(s.bg2, 8) + ';' +
      '--pj-bg-4:' + shade(s.bg2, 17) + ';' +
      '--pj-border:' + s.border + ';' +
      '--pj-border-soft:' + shade(s.bg2, 10) + ';' +
      '--pj-text:' + s.text + ';' +
      '--pj-text-strong:' + shade(s.text, 9) + ';' +
      '--pj-text-dim:' + s.textDim + ';' +
      '--pj-link:' + s.link + ';' +
      '--pj-link-hover:' + shade(s.link, 18) + ';' +
      '--pj-accent:' + s.accent + ';' +
      '--pj-hot:' + s.hot + ';' +
      '--pj-blue:' + s.blue + ';}';
  }

  let root = document.documentElement;

  /* 尽量在首帧前涂上底色，避免刷新时闪白 */
  if (root && isDark()) {
    root.setAttribute(ATTR, 'dark');
    root.style.backgroundColor = settings.bg;
    root.style.colorScheme = 'dark';
    try {
      if (document.head) {
        const meta = document.createElement('meta');
        meta.name = 'color-scheme';
        meta.content = 'dark';
        document.head.appendChild(meta);
      }
    } catch (e) { /* 忽略 */ }
  }

  /* 注入暗色样式（选择器均以 html[data-pj-theme="dark"] 为前缀，移除属性即可关闭） */
  const style = document.createElement('style');
  style.id = 'pj-dark-theme-style';
  style.textContent = CSS;

  /* 用户自定义变量层，覆盖默认变量 */
  const varsStyle = document.createElement('style');
  varsStyle.id = 'pj-dark-vars';

  /* document-start 过早时 documentElement 可能还不存在，等它出现后补挂样式 */
  function ensureRootArtifacts() {
    if (!document.documentElement) return false;
    root = document.documentElement;
    if (!style.isConnected) root.appendChild(style);
    if (!varsStyle.isConnected) root.appendChild(varsStyle);
    return true;
  }
  ensureRootArtifacts();

  function applyVars() {
    varsStyle.textContent = varsCSS();
  }
  applyVars();

  function applyHotIcons() {
    root = document.documentElement;
    if (!root) return;
    if (settings.hotIcons === 'on') {
      root.removeAttribute('data-pj-hot-icons');
    } else {
      root.setAttribute('data-pj-hot-icons', settings.hotIcons);
    }
  }
  applyHotIcons();

  function applyNavIcons() {
    root = document.documentElement;
    if (!root) return;
    root.setAttribute('data-pj-nav-icons', settings.navIcons ? 'on' : 'off');
  }
  applyNavIcons();

  let syncToggle = null;
  let panelHost = null;
  let panelShadow = null;

  function applyTheme() {
    root = document.documentElement;
    if (!root) return;
    const dark = isDark();
    if (dark) {
      root.setAttribute(ATTR, 'dark');
      root.style.backgroundColor = settings.bg;
      root.style.colorScheme = 'dark';
    } else {
      root.removeAttribute(ATTR);
      root.style.backgroundColor = '';
      root.style.colorScheme = '';
    }
    /* 告知沉浸式翻译等扩展当前页面主题，减少其浅色浮层 */
    try {
      root.setAttribute('data-immersive-translate-page-theme', dark ? 'dark' : 'light');
    } catch (e) { /* 忽略 */ }
    if (syncToggle) syncToggle();
    syncPanelMode();
  }

  function setMode(next) {
    mode = next;
    storeSet(MODE_KEY, mode);
    applyTheme();
  }

  applyTheme();

  /* documentElement 晚于脚本出现时（极早注入）补挂样式并重新应用主题 */
  function bootTheme() {
    if (!ensureRootArtifacts()) return;
    applyVars();
    applyHotIcons();
    applyNavIcons();
    applyTheme();
  }
  bootTheme();
  document.addEventListener('DOMContentLoaded', bootTheme, { once: true });
  document.addEventListener('readystatechange', function () {
    if (document.readyState !== 'loading') bootTheme();
  });
  if (!document.documentElement) {
    const rootWatch = new MutationObserver(function () {
      if (document.documentElement) {
        rootWatch.disconnect();
        bootTheme();
      }
    });
    rootWatch.observe(document, { childList: true, subtree: true });
  }

  /* 跟随系统外观变化实时切换（仅自动模式生效） */
  if (mq) {
    const onSystemChange = function () {
      if (mode === AUTO) applyTheme();
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSystemChange);
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(onSystemChange);
    }
  }

  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  function buildToolSpans() {
    if (!isTopFrame || !document.body) return;

    let toolbar = document.getElementById('jz52top');
    if (!toolbar) {
      toolbar = document.getElementById('pj-tool-dock');
      if (!toolbar) {
        toolbar = document.createElement('div');
        toolbar.id = 'pj-tool-dock';
        toolbar.style.cssText = 'position:fixed;right:5px;bottom:70px;z-index:2147483646;display:flex;flex-direction:column;gap:6px';
        document.body.appendChild(toolbar);
      }
    }

    const oldTheme = document.getElementById('pj-theme-span');
    const oldSettings = document.getElementById('pj-settings-span');
    if (oldTheme && oldSettings && oldTheme.parentNode === toolbar && oldSettings.parentNode === toolbar) return;
    if (oldTheme) oldTheme.remove();
    if (oldSettings) oldSettings.remove();

    const themeSpan = document.createElement('span');
    themeSpan.id = 'pj-theme-span';
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'pj-tool-btn';
    themeSpan.appendChild(themeBtn);

    const settingsSpan = document.createElement('span');
    settingsSpan.id = 'pj-settings-span';
    const settingsBtn = document.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'pj-tool-btn';
    settingsBtn.innerHTML = GEAR;
    settingsBtn.title = '暗黑模式设置';
    settingsBtn.setAttribute('aria-label', '暗黑模式设置');
    settingsSpan.appendChild(settingsBtn);

    syncToggle = function () {
      const dark = isDark();
      let label;
      if (mode === AUTO) {
        label = dark ? '跟随系统（当前暗色），点击切换到亮色' : '跟随系统（当前亮色），点击切换到暗色';
      } else {
        label = dark ? '切换到亮色模式' : '切换到暗色模式';
      }
      themeBtn.innerHTML = dark ? SUN : MOON;
      themeBtn.title = label;
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('aria-pressed', String(dark));
    };

    themeBtn.addEventListener('click', function () {
      setMode(isDark() ? LIGHT : DARK);
    });
    settingsBtn.addEventListener('click', function () {
      openPanel();
    });

    toolbar.appendChild(themeSpan);
    toolbar.appendChild(settingsSpan);
    syncToggle();
  }

  /* ---------------- 设置面板 ---------------- */

  const HOT_CHOICES = [['on', '开'], ['off', '关'], ['1', '1'], ['2', '2'], ['3', '3']];

  /* ---------------- 设置面板 ---------------- */

  const COLOR_FIELDS = [
    ['bg', '页面背景'],
    ['bg2', '面板/卡片背景'],
    ['border', '边框'],
    ['text', '正文文字'],
    ['textDim', '次要文字'],
    ['link', '链接文字'],
    ['accent', '强调色/按钮'],
    ['hot', '热门/红色强调'],
    ['blue', '原蓝色文字']
  ];

  function syncPanelMode() {
    if (!panelShadow) return;
    panelShadow.querySelectorAll('.seg button[data-mode]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.mode === mode);
    });
  }

  function syncPanelHot() {
    if (!panelShadow) return;
    panelShadow.querySelectorAll('.seg button[data-hot]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.hot === settings.hotIcons);
    });
  }

  function syncPanelNav() {
    if (!panelShadow) return;
    panelShadow.querySelectorAll('.seg button[data-nav]').forEach(function (b) {
      b.classList.toggle('on', (b.dataset.nav === 'on') === !!settings.navIcons);
    });
  }

  function syncPanelValues() {
    if (!panelShadow) return;
    panelShadow.querySelectorAll('input[data-key]').forEach(function (input) {
      input.value = settings[input.dataset.key];
      const code = panelShadow.querySelector('code[data-val="' + input.dataset.key + '"]');
      if (code) code.textContent = settings[input.dataset.key];
    });
    panelShadow.querySelectorAll('input[data-bool]').forEach(function (input) {
      input.checked = !!settings[input.dataset.bool];
    });
    syncPanelMode();
    syncPanelHot();
    syncPanelNav();
  }

  function onSettingsChanged() {
    saveSettings();
    applyVars();
    if (isDark()) root.style.backgroundColor = settings.bg;
    syncPanelValues();
  }

  function closePanel() {
    if (panelHost) panelHost.style.display = 'none';
  }

  function buildPanel() {
    const host = document.createElement('div');
    host.id = 'pj-dark-settings';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:none';
    const shadow = host.attachShadow({ mode: 'open' });

    const rows = COLOR_FIELDS.map(function (f) {
      return '<label class="row"><span>' + f[1] + '</span><input type="color" data-key="' + f[0] + '"><code data-val="' + f[0] + '"></code></label>';
    }).join('');
    const hotSeg = HOT_CHOICES.map(function (c) {
      return '<button type="button" data-hot="' + c[0] + '">' + c[1] + '</button>';
    }).join('');

    shadow.innerHTML = `<style>
      *{box-sizing:border-box}
      .mask{position:absolute;inset:0;background:rgba(0,0,0,.55)}
      .panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:370px;max-height:86vh;overflow:auto;background:#202124;border:1px solid #5f6368;border-radius:12px;box-shadow:0 24px 64px rgba(0,0,0,.6);color:#e8eaed;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif}
      .hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #3c4043}
      .hd strong{font-size:14px;color:#f1f3f4}
      .x{all:unset;width:26px;height:26px;border-radius:50%;color:#bdc1c6;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;line-height:1}
      .x:hover{background:#3c4043;color:#fff}
      .bd{padding:6px 16px 16px}
      .ttl{margin:14px 0 8px;font-size:12px;color:#9aa0a6;letter-spacing:.4px}
      .seg{display:flex;gap:8px}
      .seg button{all:unset;flex:1;text-align:center;padding:7px 0;border-radius:6px;border:1px solid #5f6368;background:#303134;color:#e8eaed;cursor:pointer}
      .seg button.on{background:#1a73e8;border-color:#1a73e8;color:#fff}
      .hint{margin-top:8px;color:#9aa0a6;font-size:11px;line-height:1.4}
      .row{display:flex;align-items:center;gap:8px;padding:6px 0}
      .row>span{flex:1;color:#e8eaed}
      .row input[type=color]{width:34px;height:24px;padding:0;border:1px solid #5f6368;border-radius:4px;background:none;cursor:pointer}
      .row code{width:64px;text-align:right;font:12px/1 ui-monospace,Consolas,monospace;color:#9aa0a6}
      .row input[type=checkbox]{width:16px;height:16px;accent-color:#1a73e8;cursor:pointer}
      .ft{display:flex;justify-content:space-between;padding:12px 16px;border-top:1px solid #3c4043}
      .ft button{all:unset;padding:7px 14px;border-radius:6px;cursor:pointer}
      .ft .reset{color:#bdc1c6;border:1px solid #5f6368;background:#303134}
      .ft .reset:hover{color:#fff}
      .ft .ok{background:#1a73e8;color:#fff}
      .ft .ok:hover{background:#1b66c9}
    </style>
    <div class="mask"></div>
    <div class="panel" role="dialog" aria-label="暗黑模式设置">
      <div class="hd"><strong>暗黑模式设置</strong><button type="button" class="x" aria-label="关闭">×</button></div>
      <div class="bd">
        <div class="ttl">外观模式</div>
        <div class="seg">
          <button type="button" data-mode="dark">暗色</button>
          <button type="button" data-mode="light">亮色</button>
          <button type="button" data-mode="auto">跟随系统</button>
        </div>
        <div class="ttl">颜色</div>
        ${rows}
        <div class="ttl">热门模块图标</div>
        <div class="seg">${hotSeg}</div>
        <div class="hint">开：原版精灵图标；关：隐藏图标；1/2/3：替换样式</div>
        <div class="ttl">版块快捷导航图标</div>
        <div class="seg">
          <button type="button" data-nav="on">开</button>
          <button type="button" data-nav="off">关</button>
        </div>
        <div class="hint">开启后显示站点原版白底图标，深色背景下会偏亮</div>
      </div>
      <div class="ft"><button type="button" class="reset">恢复默认</button><button type="button" class="ok">完成</button></div>
    </div>`;

    shadow.querySelector('.mask').addEventListener('click', closePanel);
    shadow.querySelector('.x').addEventListener('click', closePanel);
    shadow.querySelector('.ok').addEventListener('click', closePanel);

    shadow.querySelectorAll('.seg button[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        setMode(b.dataset.mode);
        saveSettings();
      });
    });

    shadow.querySelectorAll('.seg button[data-hot]').forEach(function (b) {
      b.addEventListener('click', function () {
        settings.hotIcons = b.dataset.hot;
        saveSettings();
        applyHotIcons();
        syncPanelHot();
      });
    });

    shadow.querySelectorAll('.seg button[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        settings.navIcons = b.dataset.nav === 'on';
        saveSettings();
        applyNavIcons();
        syncPanelNav();
      });
    });

    shadow.querySelectorAll('input[data-key]').forEach(function (input) {
      input.addEventListener('input', function () {
        settings[input.dataset.key] = input.value;
        onSettingsChanged();
      });
    });

    shadow.querySelector('.reset').addEventListener('click', function () {
      settings = Object.assign({}, DEFAULTS);
      saveSettings();
      applyVars();
      applyHotIcons();
      applyNavIcons();
      syncPanelValues();
      if (isDark()) root.style.backgroundColor = settings.bg;
    });

    document.body.appendChild(host);
    panelHost = host;
    panelShadow = shadow;
    syncPanelValues();
  }

  function openPanel() {
    if (!isTopFrame) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', openPanel, { once: true });
      return;
    }
    if (!panelHost) buildPanel();
    syncPanelValues();
    panelHost.style.display = 'block';
  }

  /* 油猴菜单命令 */
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('打开设置面板', openPanel);
    GM_registerMenuCommand('切换暗色 / 亮色模式', function () {
      setMode(isDark() ? LIGHT : DARK);
    });
    GM_registerMenuCommand('跟随系统外观（自动）', function () {
      setMode(AUTO);
    });
    GM_registerMenuCommand('恢复默认（暗色）', function () {
      settings = Object.assign({}, DEFAULTS);
      saveSettings();
      applyVars();
      applyHotIcons();
      applyNavIcons();
      if (panelShadow) syncPanelValues();
      setMode(DARK);
    });
  }

  /* 站点脚本可能后置重排/重建 #jz52top，插件按钮被移除时自动补回 */
  function watchToolbar() {
    if (!isTopFrame || !document.body) return;
    const ensure = function () {
      ensureRootArtifacts();
      if (document.body) buildToolSpans();
    };
    const ob = new MutationObserver(ensure);
    ob.observe(document.body, { childList: true, subtree: true });
    ensure();
  }

  if (document.body) {
    if (isTopFrame) watchToolbar();
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      if (isTopFrame) watchToolbar();
    }, { once: true });
  }
})();