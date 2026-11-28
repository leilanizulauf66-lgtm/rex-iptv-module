var WidgetMetadata = {
id: "custom.iptv.m3u5",
title: "电视直播（5 源）",
description: "5 个 M3U 地址各成一个列表，互不聚合；没填地址的列表也会预留显示，填上地址后自动加载到对应列表。",
author: "Custom",
site: "https://github.com/leilanizulauf66-lgtm/rex-iptv-module",
version: "2.6.0",
requiredVersion: "0.0.1",
modules: [
{
title: "电视直播 1",
description: "F1 赛车源（28 个频道）。",
id: "loadSource1",
functionName: "loadSource1",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "playlistUrl1", title: "M3U 地址 1", type: "input", value: "http://events.waastudios.dpdns.org:8877/sub/Sub-4-Cathy-Racing-AhKFVsDgzlrloDH/playlist.m3u", description: "M3U 直播源地址，在调试里填新地址运行一次即可保存替换", placeholders: [{ title: "当前地址", value: "http://events.waastudios.dpdns.org:8877/sub/Sub-4-Cathy-Racing-AhKFVsDgzlrloDH/playlist.m3u" }] },
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 2",
description: "港台直播源（57 个频道）。",
id: "loadSource2",
functionName: "loadSource2",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "playlistUrl2", title: "M3U 地址 2", type: "input", value: "https://hrtv.118138.xyz/tv_proxy.m3u", description: "M3U 直播源地址，在调试里填新地址运行一次即可保存替换", placeholders: [{ title: "当前地址", value: "https://hrtv.118138.xyz/tv_proxy.m3u" }] },
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 3",
description: "未配置，在调试里填 M3U 地址运行一次保存后自动加载。",
id: "loadSource3",
functionName: "loadSource3",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "playlistUrl3", title: "M3U 地址 3", type: "input", value: "", description: "M3U 直播源地址，在调试里填地址运行一次即可保存", placeholders: [{ title: "示例：F1 赛车源", value: "http://events.waastudios.dpdns.org:8877/sub/Sub-4-Cathy-Racing-AhKFVsDgzlrloDH/playlist.m3u" }, { title: "示例：港台源", value: "https://hrtv.118138.xyz/tv_proxy.m3u" }] },
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 4",
description: "未配置，在调试里填 M3U 地址运行一次保存后自动加载。",
id: "loadSource4",
functionName: "loadSource4",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "playlistUrl4", title: "M3U 地址 4", type: "input", value: "", description: "M3U 直播源地址，在调试里填地址运行一次即可保存", placeholders: [{ title: "示例：F1 赛车源", value: "http://events.waastudios.dpdns.org:8877/sub/Sub-4-Cathy-Racing-AhKFVsDgzlrloDH/playlist.m3u" }, { title: "示例：港台源", value: "https://hrtv.118138.xyz/tv_proxy.m3u" }] },
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
},
{
title: "电视直播 5",
description: "未配置，在调试里填 M3U 地址运行一次保存后自动加载。",
id: "loadSource5",
functionName: "loadSource5",
requiresWebView: false,
cacheDuration: 300,
params: [
{ name: "playlistUrl5", title: "M3U 地址 5", type: "input", value: "", description: "M3U 直播源地址，在调试里填地址运行一次即可保存", placeholders: [{ title: "示例：F1 赛车源", value: "http://events.waastudios.dpdns.org:8877/sub/Sub-4-Cathy-Racing-AhKFVsDgzlrloDH/playlist.m3u" }, { title: "示例：港台源", value: "https://hrtv.118138.xyz/tv_proxy.m3u" }] },
{ name: "groupFilter", title: "分组筛选（可留空）", type: "input", value: ""},
{ name: "iconScale", title: "频道图标缩放比例（30-200）", type: "input", value: "100"}
]
}
]
};

function m3uAttr(line, name) {
var match = line.match(
new RegExp("(?:^|\\s)" + name + '="([^"]*)"', "i")
);
return match? match[1].trim(): "";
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

// 源里没给台标时，用 112114 台标库按频道名兜底
function logoFallback(title) {
var name = LOGO_ALIASES[title] || title;
if (!name || name === "未命名频道") return "";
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
logo: m3uAttr(line, "tvg-logo"),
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
var logo = normalizeLogo(current.logo || logoFallback(current.title));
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
// 持久保存地址：App 的参数页点不开、调试里填的地址又不保存，
// 所以函数在拿到非空地址时自己存一份到 Widget.storage，
// 下次正常打开直接用存好的地址；填 reset 可清除，恢复文件默认值。
function storageGet(key) {
try {
if (typeof Widget !== "undefined" && Widget.storage && typeof Widget.storage.get === "function") { return Widget.storage.get(key); }
} catch (e) {}
return null;
}
function storageSet(key, value) {
try {
if (typeof Widget !== "undefined" && Widget.storage && typeof Widget.storage.set === "function") { Widget.storage.set(key, value); return true; }
} catch (e) {}
return false;
}
function storageRemove(key) {
try {
if (typeof Widget !== "undefined" && Widget.storage && typeof Widget.storage.remove === "function") { Widget.storage.remove(key); return true; }
} catch (e) {}
return false;
}

async function loadSingleSource(params, slot) {
params = params || {};

var savedKey = slot ? "savedPlaylistUrl" + slot : null;
var savedUrl = savedKey ? storageGet(savedKey) : null;
var paramUrl = String((slot ? params["playlistUrl" + slot] : null) || params.playlistUrl || "").trim();
if (paramUrl.toLowerCase() === "reset") {
if (savedKey) { storageRemove(savedKey); }
savedUrl = null;
paramUrl = "";
} else if (paramUrl && savedKey && paramUrl !== savedUrl) {
storageSet(savedKey, paramUrl);
savedUrl = paramUrl;
}
var url = String(savedUrl || paramUrl || "").trim();
if (!url) {
var n = slot || "";
return [{
id: "unconfigured-" + (slot || "x"),
type: "url",
title: "未配置：请在调试里填 M3U 地址" + (n ? " " + n : "") + " 并运行一次保存",
coverUrl: "",
posterPath: "",
backdropPath: "",
videoUrl: "",
playerType: "app",
description: "打开调试此功能，填入 M3U 地址运行一次即保存，之后自动加载频道；填 reset 可恢复默认地址",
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

return result;
}

async function loadSource1(params) { return loadSingleSource(params, 1); }
async function loadSource2(params) { return loadSingleSource(params, 2); }
async function loadSource3(params) { return loadSingleSource(params, 3); }
async function loadSource4(params) { return loadSingleSource(params, 4); }
async function loadSource5(params) { return loadSingleSource(params, 5); }
