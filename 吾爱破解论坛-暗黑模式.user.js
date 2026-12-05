// ==UserScript==
// @name         吾爱破解论坛 · 暗黑模式
// @namespace    https://www.52pojie.cn/
// @version      1.7.8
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
/* 版块快捷导航图标：白底已转为透明（保留原色），置于 #454545 底色上；可关闭 */
html[data-pj-theme="dark"] .comiis_nav ul[class*="nav_ico"] {
  background-image: none !important;
  background-color: transparent !important;
  position: relative;
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico01::before {
  background-image: url(data:image/png;base64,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);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico02::before {
  background-image: url(data:image/png;base64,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);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico03::before {
  background-image: url(data:image/png;base64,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);
}
html[data-pj-theme="dark"][data-pj-nav-icons="on"] .comiis_nav ul.nav_ico04::before {
  background-image: url(data:image/png;base64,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);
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
  background-color: #454545;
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

/* @pj:module:popup */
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
  /* color: var(--pj-text) !important; 已禁用，继承 .p_pop 的正文色 */
}
html[data-pj-theme="dark"] .p_pop a.xw1,
html[data-pj-theme="dark"] .p_pop .xw1,
html[data-pj-theme="dark"] .p_pop a.a,
html[data-pj-theme="dark"] .p_pop li.a a {
  background-color: var(--pj-bg-4) !important;
  color: var(--pj-link-hover) !important;
  border-radius: 3px;
}
html[data-pj-theme="dark"] .p_pop a:hover,
html[data-pj-theme="dark"] .p_pop a.a,
html[data-pj-theme="dark"] .p_pop li.a a,
html[data-pj-theme="dark"] #fjump_menu li.a a {
  background-color: var(--pj-bg-4) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .fwinmask { background: rgba(0, 0, 0, .6) !important; }
html[data-pj-theme="dark"] .fwin,
html[data-pj-theme="dark"] #fwin_rate,
html[data-pj-theme="dark"] .fwin_content,
html[data-pj-theme="dark"] [id^="fwin_content_"] {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  box-shadow: 0 16px 40px rgba(0, 0, 0, .6) !important;
}
html[data-pj-theme="dark"] .fwin table,
html[data-pj-theme="dark"] .fwin tbody,
html[data-pj-theme="dark"] .fwin tr,
html[data-pj-theme="dark"] .fwin td { background: transparent !important; }
html[data-pj-theme="dark"] .fwin .dt td,
html[data-pj-theme="dark"] .fwin .dt th {
  background: transparent !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .fwin .dt th { background: var(--pj-bg-3) !important; }
html[data-pj-theme="dark"] .fwin label,
html[data-pj-theme="dark"] .fwin p,
html[data-pj-theme="dark"] .fwin .ratelist,
html[data-pj-theme="dark"] .fwin .rate { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .fwin input.px,
html[data-pj-theme="dark"] .fwin input[type="text"],
html[data-pj-theme="dark"] .fwin input[type="number"],
html[data-pj-theme="dark"] .fwin textarea,
html[data-pj-theme="dark"] .fwin select {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .fwin button.pn,
html[data-pj-theme="dark"] .fwin .pn {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .fwin .pnc,
html[data-pj-theme="dark"] .fwin button.pnc {
  background: var(--pj-accent) !important;
  border-color: var(--pj-accent) !important;
}
html[data-pj-theme="dark"] .fwin .flb { border-color: var(--pj-border-soft) !important; }
html[data-pj-theme="dark"] .fwin .pnc strong { color: #fff !important; }
html[data-pj-theme="dark"] .fwin .flb em { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .fwin .flb span,
html[data-pj-theme="dark"] .fwin .flb span a { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .flb { background: var(--pj-bg-3) !important; color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .flb em a,
html[data-pj-theme="dark"] .flb strong { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .flbc { background-color: transparent !important; filter: invert(1) brightness(1.6); }

/* @pj:module:editor */
/* ---------- 发帖 / 回复页编辑器工具栏（Discuz 原版编辑器） ---------- */
html[data-pj-theme="dark"] .edt {
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .edt .bar,
html[data-pj-theme="dark"] .edt .cst,
html[data-pj-theme="dark"] .edt .bbar {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] .edt .btn,
html[data-pj-theme="dark"] .edt .b1r,
html[data-pj-theme="dark"] .edt .b2r {
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] .edt .bar a {
  border-color: transparent !important;
  color: var(--pj-link) !important;
}
html[data-pj-theme="dark"] .edt .bar a:hover,
html[data-pj-theme="dark"] .edt .bar a.hover {
  background-color: var(--pj-bg-4) !important;
  border-color: var(--pj-accent) !important;
  color: var(--pj-link-hover) !important;
}
/* 纯图标按钮：反色 + 色相旋转，让黑色图标在深灰底可见，彩色图标保持大致色相 */
html[data-pj-theme="dark"] .edt .b2r a:not(.dp) {
  filter: invert(1) hue-rotate(180deg) brightness(1.05);
}
html[data-pj-theme="dark"] .edt .b2r a:not(.dp):hover {
  background-color: #8f9396 !important;
  border-color: #8f9396 !important;
}
/* 字体 / 字号下拉按钮：去掉白色底与浅色箭头，改用 CSS 三角 */
html[data-pj-theme="dark"] .edt .b2r a.dp {
  background-color: var(--pj-bg-1) !important;
  background-image: none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  position: relative;
  padding-right: 12px !important;
}
html[data-pj-theme="dark"] .edt .b2r a.dp::after {
  content: "";
  position: absolute;
  right: 4px;
  top: 50%;
  margin-top: -2px;
  border: 4px solid transparent;
  border-top-color: var(--pj-text-dim);
  pointer-events: none;
}
/* 常用 / 全屏切换按钮 */
html[data-pj-theme="dark"] #e_simple,
html[data-pj-theme="dark"] #e_fullswitcher {
  background: var(--pj-bg-3) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
  filter: none !important;
}
html[data-pj-theme="dark"] #e_simple:hover,
html[data-pj-theme="dark"] #e_fullswitcher:hover {
  background: var(--pj-bg-4) !important;
  border-color: var(--pj-accent) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .edt .area {
  background: var(--pj-bg-1) !important;
}
html[data-pj-theme="dark"] .edt .pt {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .edt .bbar,
html[data-pj-theme="dark"] .edt .bbar a {
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] a#typeid_ctrl {
  background-color: var(--pj-bg-1) !important;
  background-image: none !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
  position: relative;
  padding-right: 12px !important;
}
html[data-pj-theme="dark"] a#typeid_ctrl::after {
  content: "";
  position: absolute;
  right: 4px;
  top: 50%;
  margin-top: -2px;
  border: 4px solid transparent;
  border-top-color: var(--pj-text-dim);
  pointer-events: none;
}

/* ---------- Markdown 编辑器（SimpleMDE + CodeMirror） ---------- */
html[data-pj-theme="dark"] .editor-toolbar {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border-soft) !important;
  opacity: 1 !important;
}
html[data-pj-theme="dark"] .editor-toolbar a {
  color: var(--pj-text-dim) !important;
  border-color: transparent !important;
}
html[data-pj-theme="dark"] .editor-toolbar a.active,
html[data-pj-theme="dark"] .editor-toolbar a:hover {
  background: var(--pj-bg-4) !important;
  border-color: var(--pj-accent) !important;
  color: var(--pj-link-hover) !important;
}
html[data-pj-theme="dark"] .editor-toolbar i.separator {
  border-left-color: var(--pj-border-soft) !important;
  border-right-color: transparent !important;
}
html[data-pj-theme="dark"] .editor-toolbar.fullscreen {
  background: var(--pj-bg-2) !important;
}
html[data-pj-theme="dark"] .editor-toolbar.fullscreen::before,
html[data-pj-theme="dark"] .editor-toolbar.fullscreen::after {
  background: none !important;
}
html[data-pj-theme="dark"] .editor-toolbar.disabled-for-preview a:not(.no-disable) {
  background: var(--pj-bg-2) !important;
}
html[data-pj-theme="dark"] .CodeMirror {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .CodeMirror-gutters {
  background: var(--pj-bg-2) !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] .CodeMirror-linenumber { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .CodeMirror-cursor { border-left-color: var(--pj-text) !important; }
html[data-pj-theme="dark"] .CodeMirror-selected { background: rgba(138, 180, 248, .25) !important; }
html[data-pj-theme="dark"] .CodeMirror-focused .CodeMirror-selected { background: rgba(138, 180, 248, .32) !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-header { color: var(--pj-text-strong) !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-quote { color: #9ccc65 !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-link { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-url { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-string { color: #f1c4cd !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-comment {
  color: var(--pj-text-dim) !important;
  background: var(--pj-bg-3) !important;
}
html[data-pj-theme="dark"] .CodeMirror .cm-tag { color: #9ccc65 !important; }
html[data-pj-theme="dark"] .CodeMirror .cm-attribute { color: #c5a3ff !important; }
html[data-pj-theme="dark"] .editor-preview,
html[data-pj-theme="dark"] .editor-preview-side {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .editor-preview h1,
html[data-pj-theme="dark"] .editor-preview h2,
html[data-pj-theme="dark"] .editor-preview h3,
html[data-pj-theme="dark"] .editor-preview h4,
html[data-pj-theme="dark"] .editor-preview h5,
html[data-pj-theme="dark"] .editor-preview h6,
html[data-pj-theme="dark"] .editor-preview-side h1,
html[data-pj-theme="dark"] .editor-preview-side h2,
html[data-pj-theme="dark"] .editor-preview-side h3,
html[data-pj-theme="dark"] .editor-preview-side h4,
html[data-pj-theme="dark"] .editor-preview-side h5,
html[data-pj-theme="dark"] .editor-preview-side h6 {
  color: var(--pj-text-strong) !important;
  border-bottom-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .editor-preview a,
html[data-pj-theme="dark"] .editor-preview-side a { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .editor-preview pre,
html[data-pj-theme="dark"] .editor-preview-side pre {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] .editor-preview code,
html[data-pj-theme="dark"] .editor-preview-side code {
  background: var(--pj-bg-3) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .editor-preview table td,
html[data-pj-theme="dark"] .editor-preview table th,
html[data-pj-theme="dark"] .editor-preview-side table td,
html[data-pj-theme="dark"] .editor-preview-side table th {
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] .editor-preview blockquote,
html[data-pj-theme="dark"] .editor-preview-side blockquote {
  border-left-color: var(--pj-border) !important;
  color: var(--pj-text-dim) !important;
}
html[data-pj-theme="dark"] .editor-statusbar { color: var(--pj-text-dim) !important; }
html[data-pj-theme="dark"] #zxsq_editor_select {
  background: var(--pj-bg-1) !important;
  color: var(--pj-text) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] #zxsq_editor_menutable .mtm,
html[data-pj-theme="dark"] #zxsq_editor_menutable .p_opt,
html[data-pj-theme="dark"] #zxsq_editor_menutable .tb,
html[data-pj-theme="dark"] #zxsq_editor_menutable .tb_s {
  background: var(--pj-bg-2) !important;
  background-image: none !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #zxsq_editor_menutable .o,
html[data-pj-theme="dark"] #zxsq_editor_menutable .pns,
html[data-pj-theme="dark"] #zxsq_editor_menutable .fsb {
  background: var(--pj-bg-2) !important;
  color: var(--pj-text) !important;
  border-color: var(--pj-border-soft) !important;
}

/* @pj:module:base */
/* ---------- 头像 / 图片 ---------- */
html[data-pj-theme="dark"] .avt img {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] #hd h2 img {
  filter: brightness(0) invert(1);
}
/* 帖子内大图：约 10% 暗色，降低白底截图的刺眼感（可用设置开关关闭） */
html[data-pj-theme="dark"]:not([data-pj-img="off"]) .t_f img.pj-large-img,
html[data-pj-theme="dark"]:not([data-pj-img="off"]) .parsedown-markdown img.pj-large-img {
  background-color: rgba(0, 0, 0, .1) !important;
  filter: brightness(.9);
}
/* 右上角签到按钮：白底图反色后用 screen 融掉白底，深色图标也会变亮 */
html[data-pj-theme="dark"] body > div:nth-of-type(7) > div > div:nth-of-type(1) > div > p:nth-of-type(2) > img,
html[data-pj-theme="dark"] img[alt*="签到"],
html[data-pj-theme="dark"] img[title*="签到"],
html[data-pj-theme="dark"] a[href*="paulsign"] img,
html[data-pj-theme="dark"] a[href*="qiandao"] img,
html[data-pj-theme="dark"] img[src*="qiandao"] {
  filter: invert(1) hue-rotate(180deg);
  mix-blend-mode: screen;
  border-radius: 4px;
}

/* @pj:module:home */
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

/* @pj:module:forum */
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

/* @pj:module:base */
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

/* @pj:module:viewthread */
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
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .blockcode {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .blockcode code,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .blockcode pre {
  background: transparent !important;
  color: var(--pj-text) !important;
}
/* 帖子正文里的普通 pre / highlight.js 代码块（可用设置开关关闭） */
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .t_f pre,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .plc pre,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) #postlist pre {
  background: var(--pj-bg-1) !important;
  background-image: none !important;
  border: 1px solid var(--pj-border-soft) !important;
  border-radius: 6px;
  padding: 10px 12px !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .t_f pre code,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .t_f pre code.hljs,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .plc pre code,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) #postlist pre code {
  background: transparent !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .t_f pre em.CopyMyCode,
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .t_f pre em.hideCode {
  filter: brightness(2.1);
}
/* 关闭代码块暗色后，恢复站点浅色 pre 的深色正文（highlight.js 仍保留自身配色） */
html[data-pj-theme="dark"][data-pj-code="off"] .t_f pre,
html[data-pj-theme="dark"][data-pj-code="off"] .plc pre,
html[data-pj-theme="dark"][data-pj-code="off"] #postlist pre {
  color: #24292e !important;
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
/* Markdown 渲染的帖子正文（parsedown-markdown） */
html[data-pj-theme="dark"] .parsedown-markdown {
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown h1,
html[data-pj-theme="dark"] .parsedown-markdown h2,
html[data-pj-theme="dark"] .parsedown-markdown h3,
html[data-pj-theme="dark"] .parsedown-markdown h4,
html[data-pj-theme="dark"] .parsedown-markdown h5,
html[data-pj-theme="dark"] .parsedown-markdown h6 {
  color: var(--pj-text-strong) !important;
  border-bottom-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown h1 code,
html[data-pj-theme="dark"] .parsedown-markdown h2 code,
html[data-pj-theme="dark"] .parsedown-markdown h3 code,
html[data-pj-theme="dark"] .parsedown-markdown h4 code,
html[data-pj-theme="dark"] .parsedown-markdown h5 code,
html[data-pj-theme="dark"] .parsedown-markdown h6 code {
  color: inherit !important;
  background: transparent !important;
}
html[data-pj-theme="dark"] .parsedown-markdown a,
html[data-pj-theme="dark"] .parsedown-markdown a:visited { color: var(--pj-link) !important; }
html[data-pj-theme="dark"] .parsedown-markdown a:hover { color: var(--pj-link-hover) !important; }
html[data-pj-theme="dark"] .parsedown-markdown hr {
  background-color: var(--pj-border) !important;
  border-color: var(--pj-border) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown p > code,
html[data-pj-theme="dark"] .parsedown-markdown li > code {
  background-color: var(--pj-bg-3) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown table thead {
  background-color: var(--pj-bg-3) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown table tr,
html[data-pj-theme="dark"] .parsedown-markdown table th,
html[data-pj-theme="dark"] .parsedown-markdown table td {
  border-color: var(--pj-border-soft) !important;
}
html[data-pj-theme="dark"] .parsedown-markdown table tr:nth-child(2n) {
  background-color: transparent !important;
}
html[data-pj-theme="dark"]:not([data-pj-code="off"]) .pl .blockcode ol li:hover {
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

/* @pj:module:editor */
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

/* @pj:module:base */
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

/* @pj:module:search */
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

/* @pj:module:space */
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

/* @pj:module:follow */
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
/* @pj:module:portal */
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
/* @pj:module:popup */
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
}
/* ---------- 评分弹层内层区块 ---------- */
html[data-pj-theme="dark"] #fwin_rate .tm_c .o,
html[data-pj-theme="dark"] .fwin .tm_c .o {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
}
html[data-pj-theme="dark"] #fwin_rate .tm_c .o label,
html[data-pj-theme="dark"] #fwin_rate .tm_c .o a { color: var(--pj-text) !important; }
html[data-pj-theme="dark"] #rateform p {
  background: var(--pj-bg-1) !important;
  border-color: var(--pj-border-soft) !important;
  color: var(--pj-text) !important;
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
    navIcons: true,
    codeBlocks: true,
    imgDim: true,
    modules: {
      home: true,
      forum: true,
      viewthread: true,
      editor: true,
      search: true,
      space: true,
      follow: true,
      portal: true,
      popup: true
    }
  };
  const MODULE_KEYS = ['home', 'forum', 'viewthread', 'editor', 'search', 'space', 'follow', 'portal', 'popup'];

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
      } else if (key === 'modules') {
        const src = value && typeof value === 'object' ? value : {};
        const mods = {};
        MODULE_KEYS.forEach(function (k) {
          mods[k] = typeof src[k] === 'boolean' ? src[k] : true;
        });
        out[key] = mods;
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

  /* 按页面模块拆分样式，设置面板可逐项开关 */
  function splitModuleCSS(css) {
    const re = /\/\* @pj:module:([a-z]+) \*\//g;
    const parts = [];
    let last = 0, key = 'base', m;
    while ((m = re.exec(css))) {
      const text = css.slice(last, m.index);
      if (text.trim()) parts.push({ key: key, css: text });
      key = m[1];
      last = m.index + m[0].length;
    }
    const tail = css.slice(last);
    if (tail.trim()) parts.push({ key: key, css: tail });
    return parts;
  }

  const moduleStyles = [];
  splitModuleCSS(CSS).forEach(function (part) {
    const el = document.createElement('style');
    el.setAttribute('data-pj-module', part.key);
    el.textContent = part.css;
    moduleStyles.push(el);
  });

  /* 用户自定义变量层，覆盖默认变量 */
  const varsStyle = document.createElement('style');
  varsStyle.id = 'pj-dark-vars';

  /* document-start 过早时 documentElement 可能还不存在，等它出现后补挂样式 */
  function ensureRootArtifacts() {
    if (!document.documentElement) return false;
    root = document.documentElement;
    moduleStyles.forEach(function (el) {
      if (!el.isConnected) root.appendChild(el);
    });
    if (!varsStyle.isConnected) root.appendChild(varsStyle);
    applyModules();
    return true;
  }
  ensureRootArtifacts();

  function applyVars() {
    varsStyle.textContent = varsCSS();
  }
  applyVars();

  function applyModules() {
    moduleStyles.forEach(function (el) {
      const key = el.getAttribute('data-pj-module');
      el.disabled = key !== 'base' && settings.modules[key] === false;
    });
  }
  applyModules();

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

  /* 帖子代码块 / 大图暗色开关：关闭时移除属性，让站点原始样式生效 */
  function applyContentToggles() {
    root = document.documentElement;
    if (!root) return;
    if (settings.codeBlocks) root.removeAttribute('data-pj-code');
    else root.setAttribute('data-pj-code', 'off');
    if (settings.imgDim) root.removeAttribute('data-pj-img');
    else root.setAttribute('data-pj-img', 'off');
  }
  applyContentToggles();

  /* 标记帖子正文中的大图，供 CSS 做约 10% 暗色处理 */
  function markImage(img) {
    if (!img || img.classList.contains('pj-large-img')) return;
    const mark = function () {
      if (img.naturalWidth >= 500 || img.getBoundingClientRect().width >= 300) {
        img.classList.add('pj-large-img');
      }
    };
    if (img.complete) mark();
    else img.addEventListener('load', mark, { once: true });
  }

  function markLargeImages() {
    document.querySelectorAll('.t_f img, .parsedown-markdown img').forEach(markImage);
  }

  let contentImagesWatched = false;
  function watchContentImages() {
    markLargeImages();
    if (contentImagesWatched || !document.body) return;
    contentImagesWatched = true;
    const ob = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === 'IMG') markImage(n);
          else if (n.querySelectorAll) n.querySelectorAll('img').forEach(markImage);
        });
      });
    });
    ob.observe(document.body, { childList: true, subtree: true });
  }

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
    applyContentToggles();
    applyTheme();
    watchContentImages();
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
    panelShadow.querySelectorAll('input[data-module]').forEach(function (input) {
      input.checked = settings.modules[input.dataset.module] !== false;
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
        <div class="ttl">页面模块</div>
        <label class="row"><span>首页</span><input type="checkbox" data-module="home"></label>
        <label class="row"><span>版块列表</span><input type="checkbox" data-module="forum"></label>
        <label class="row"><span>帖子正文</span><input type="checkbox" data-module="viewthread"></label>
        <label class="row"><span>发帖 / 回复编辑器</span><input type="checkbox" data-module="editor"></label>
        <label class="row"><span>搜索页</span><input type="checkbox" data-module="search"></label>
        <label class="row"><span>空间 / 广播</span><input type="checkbox" data-module="space"></label>
        <label class="row"><span>我的关注</span><input type="checkbox" data-module="follow"></label>
        <label class="row"><span>门户页</span><input type="checkbox" data-module="portal"></label>
        <label class="row"><span>弹层 / 浮层</span><input type="checkbox" data-module="popup"></label>
        <div class="hint">关闭后该区域的暗色适配会停用，恢复站点原始样式</div>
        <div class="ttl">帖子内容</div>
        <label class="row"><span>代码块暗色</span><input type="checkbox" data-bool="codeBlocks"></label>
        <label class="row"><span>大图暗色（约 10%）</span><input type="checkbox" data-bool="imgDim"></label>
        <div class="hint">关闭代码块暗色后恢复站点原样；大图暗色仅作用于帖子正文中的大图</div>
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

    shadow.querySelectorAll('input[data-bool]').forEach(function (input) {
      input.addEventListener('change', function () {
        settings[input.dataset.bool] = input.checked;
        saveSettings();
        applyContentToggles();
      });
    });

    shadow.querySelectorAll('input[data-module]').forEach(function (input) {
      input.addEventListener('change', function () {
        settings.modules[input.dataset.module] = input.checked;
        saveSettings();
        applyModules();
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
      settings.modules = Object.assign({}, DEFAULTS.modules);
      saveSettings();
      applyVars();
      applyHotIcons();
      applyNavIcons();
      applyContentToggles();
      applyModules();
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
      settings.modules = Object.assign({}, DEFAULTS.modules);
      saveSettings();
      applyVars();
      applyHotIcons();
      applyNavIcons();
      applyContentToggles();
      applyModules();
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