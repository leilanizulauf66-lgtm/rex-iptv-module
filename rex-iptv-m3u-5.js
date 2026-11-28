var WidgetMetadata = {
id: "custom.iptv.m3u5.clean",
title: "电视直播（5 源）",
description: "5 个 M3U 地址各成一个列表，互不聚合；在模块设置里填写 M3U 地址 1-5，没填地址的列表也会预留显示，填上地址后自动加载到对应列表。",
author: "Custom",
site: "https://github.com/leilanizulauf66-lgtm/rex-iptv-module",
version: "3.5.0",
requiredVersion: "0.0.1",
globalParams: [
{ name: "playlistUrl1", title: "M3U 地址 1", type: "input", value: "", description: "M3U 直播源地址 1，在模块设置里填写后自动加载到列表 1" },
{ name: "playlistUrl2", title: "M3U 地址 2", type: "input", value: "", description: "M3U 直播源地址 2，在模块设置里填写后自动加载到列表 2" },
{ name: "playlistUrl3", title: "M3U 地址 3", type: "input", value: "", description: "M3U 直播源地址 3，在模块设置里填写后自动加载到列表 3" },
{ name: "playlistUrl4", title: "M3U 地址 4", type: "input", value: "", description: "M3U 直播源地址 4，在模块设置里填写后自动加载到列表 4" },
{ name: "playlistUrl5", title: "M3U 地址 5", type: "input", value: "", description: "M3U 直播源地址 5，在模块设置里填写后自动加载到列表 5" },
],
modules: [
{
title: "电视直播 1",
description: "未配置，在模块设置里填 M3U 地址后自动加载。",
id: "loadSource1",
functionName: "loadSource1",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 2",
description: "未配置，在模块设置里填 M3U 地址后自动加载。",
id: "loadSource2",
functionName: "loadSource2",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 3",
description: "未配置，在模块设置里填 M3U 地址后自动加载。",
id: "loadSource3",
functionName: "loadSource3",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 4",
description: "未配置，在模块设置里填 M3U 地址后自动加载。",
id: "loadSource4",
functionName: "loadSource4",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 5",
description: "未配置，在模块设置里填 M3U 地址后自动加载。",
id: "loadSource5",
functionName: "loadSource5",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
}
]
};

// 属性值可能是双引号、单引号或不带引号，都要能读到（有些源不写双引号）
function m3uAttr(line, name) {
var match = line.match(
new RegExp("(?:^|\\s)" + name + '=(?:"([^"]*)"|\'([^\']*)\'|([^\\s]+))', "i")
);
if (!match) return "";
return (match[1] || match[2] || match[3] || "").trim();
}

function normalizeText(value) {
return String(value || "")
.toLowerCase()
.replace(/\s+/g, "")
.replace(/[（()）\[\]·_\-]/g, "");
}

var LOGO_ALIASES = {
"Mnews": "镜新闻",
"卫视动作": "卫视电影台",
"壹电视": "壹电视综合台",
"民视台湾": "民视台湾台"
};

// 源里没给台标时，用 112114 台标库按频道名兜底；
// 频道名常带画质后缀（高清/HD/超清/4K/精彩），台标库只有规范名，
// 先去掉后缀再查库，否则整源都没封面；
// 内容词（体育/新闻/财经/电影）是规范名的一部分，不动；
// CCTV4K 里的 4K 是频道名的一部分，要保住
function logoLookupName(title) {
var name = LOGO_ALIASES[title] || title;
if (!name || name === "未命名频道") return "";
name = name.replace(/(高清|超清|标清|蓝光|FHD|UHD|HD|精彩|版)+$/gi, "");
if (!/CCTV\d*4K$/i.test(name)) { name = name.replace(/4K$/i, ""); }
// 只去空格和标点，不转小写：台标库对字母大小写敏感（cctv5体育 404，CCTV5体育 200）
return name.replace(/\s+/g, "").replace(/[（()）\[\]·_\-]/g, "");
}
function logoFallback(title) {
var name = logoLookupName(title);
if (!name) return "";
return "https://epg.112114.xyz/logo/" + encodeURIComponent(name) + ".png";
}

// 台标归一化：经 wow-proxy 缩放到 400x400 画布，台标等比居中，
// 宽的、窄的、小的台标在播放器里都一样大、看得见
function normalizeLogo(url) {
if (!url) return "";
return "https://wow-proxy.leilanizulauf66.workers.dev/img?u=" + encodeURIComponent(url) + "&w=400&h=400&fit=pad";
}

function parseM3U(text, groupFilter, iconScale) {
var lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/);
var list = [];
var current = null;
var filter = String(groupFilter || "").trim().toLowerCase();

for (var i = 0; i < lines.length; i++) {
var line = lines[i].trim();
if (!line) continue;

if (line.indexOf("#EXTINF:") === 0) {
var comma = line.indexOf(",");
var displayName = comma >= 0? line.slice(comma + 1).trim(): "";
current = {
title: m3uAttr(line, "tvg-name") || displayName || "未命名频道",
logo: m3uAttr(line, "tvg-logo") || m3uAttr(line, "logo"),
tvgId: m3uAttr(line, "tvg-id"),
group: m3uAttr(line, "group-title")
};
continue;
}

if (line.indexOf("#EXTGRP:") === 0 && current) {
current.group = line.slice(8).trim() || current.group;
continue;
}

if (line.charAt(0) === "#") continue;

if (/^https?:\/\//i.test(line) && current) {
var group = current.group || "";
if (!filter || group.toLowerCase().indexOf(filter)!== -1) {
// 源自带的台标直接用原地址（中转只认白名单图床，会把不在名单里的源站台标拦掉，导致有封面也显示不出来）；
 // 只有源没给台标时，才去台标库抓并经中转缩放
var logo = current.logo || normalizeLogo(logoFallback(current.title));
list.push({
id: line,
type: "url",
title: current.title,
coverUrl: logo,
posterPath: logo,
backdropPath: logo,
videoUrl: line,
playerType: "app",
description: group,
iconScale: iconScale,
coverScale: iconScale,
_tvgId: current.tvgId
});
}
current = null;
}
}
return list;
}

function getDedupeKey(channel) {
var tvgId = normalizeText(channel._tvgId);
if (tvgId) return "id:" + tvgId;

var title = normalizeText(channel.title);
if (title) return "name:" + title;

return "url:" + String(channel.videoUrl || "");
}

async function fetchPlaylist(url) {
var response = await Widget.http.get(url, {
headers: { "User-Agent": "Mozilla/5.0"}
});

if (response && (response.statusCode >= 400 || response.status >= 400)) {
throw new Error("HTTP 请求失败");
}

var body = response && response.data!== undefined? response.data: response;
if (typeof body!== "string") throw new Error("返回内容不是文本");
return body;
}

// 单个源独立加载：地址为空返回空列表，地址填了但拉取失败则报错
async function loadSingleSource(params, slot) {
params = params || {};

var url = String((slot ? params["playlistUrl" + slot] : null) || params.playlistUrl || "").trim();
if (!url) {
var n = slot || "";
return [{
id: "unconfigured-" + (slot || "x"),
type: "url",
title: "未配置：请在模块设置里填 M3U 地址" + (n ? " " + n : ""),
coverUrl: "",
posterPath: "",
backdropPath: "",
videoUrl: "",
playerType: "app",
description: "在模块设置里找到 M3U 地址，填入地址保存后自动加载频道",
iconScale: 100,
coverScale: 100
}];
}

if (!/^https?:\/\//i.test(url)) {
throw new Error("M3U 地址无效（需 http:// 或 https://）");
}

var rawScale = Number(params.iconScale || 100);
if (!isFinite(rawScale)) rawScale = 100;
var iconScale = Math.max(30, Math.min(200, Math.round(rawScale)));

if (
typeof Widget === "undefined" ||
!Widget.http ||
typeof Widget.http.get!== "function"
) {
throw new Error("当前 Rex 环境未提供 Widget.http.get 网络接口");
}

var text = await fetchPlaylist(url);
var parsed = parseM3U(text, params.groupFilter, iconScale);

var seen = {};
var result = [];

for (var i = 0; i < parsed.length; i++) {
var channel = parsed[i];
var key = getDedupeKey(channel);

if (seen[key]) continue;

seen[key] = true;
delete channel._tvgId;
result.push(channel);
}

if (!result.length) {
throw new Error("该 M3U 地址未解析到频道，请检查地址、网络或播放列表格式");
}

return groupChannels(result, slot);
}

// 按源里的 group-title 分类归类：一个分类一个标题行，下面跟着该分类的频道，
// 全是平铺列表（App 读不了嵌套的 childItems，那样整列表都出不来）；
// 源里只有一个分类时不加标题行，直接返回频道列表
function groupChannels(channels, slot) {
var groups = [];
var byName = {};
for (var i = 0; i < channels.length; i++) {
var channel = channels[i];
var name = (channel.description || "").trim() || "其他";
var g = byName[name];
if (!g) {
g = { name: name, items: [] };
byName[name] = g;
groups.push(g);
}
g.items.push(channel);
}
if (groups.length <= 1) return channels;
var out = [];
for (var j = 0; j < groups.length; j++) {
var grp = groups[j];
var first = grp.items[0];
out.push({
id: "group-" + (slot || "x") + "-" + grp.name,
type: "url",
title: grp.name,
coverUrl: first.coverUrl || "",
posterPath: first.posterPath || "",
backdropPath: first.backdropPath || "",
videoUrl: "",
playerType: "app",
description: grp.items.length + " 个频道",
iconScale: first.iconScale || 100,
coverScale: first.coverScale || 100
});
for (var k = 0; k < grp.items.length; k++) out.push(grp.items[k]);
}
return out;
}

async function loadSource1(params) { return loadSingleSource(params, 1); }
async function loadSource2(params) { return loadSingleSource(params, 2); }
async function loadSource3(params) { return loadSingleSource(params, 3); }
async function loadSource4(params) { return loadSingleSource(params, 4); }
async function loadSource5(params) { return loadSingleSource(params, 5); }
