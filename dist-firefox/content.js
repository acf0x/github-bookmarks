const chrome = globalThis.browser ?? globalThis.chrome;
"use strict";(()=>{var C={open:!1,pinned:!1,side:"right",width:320,handleY:40,theme:"auto"},Q=new Set(["about","account","apps","codespaces","collections","dashboard","enterprises","events","explore","features","gist","issues","login","logout","marketplace","new","notifications","organizations","orgs","pricing","pulls","search","security","sessions","settings","signup","sponsors","stars","team","topics","trending","users"]),O=/^[A-Za-z0-9_.-]+$/;function B(n){let e;try{e=new URL(n)}catch{return null}if(e.protocol!=="https:"||e.username||e.password||e.port)return null;let t=e.pathname.split("/").filter(Boolean),r=t[0],o=t[1];if(!r||!o||!O.test(r)||!O.test(o)||Q.has(r.toLowerCase())||o==="."||o==="..")return null;let s=e.origin.toLowerCase();return{id:`${s}/${r.toLowerCase()}/${o.toLowerCase()}`,origin:s,owner:r,name:o,url:`${s}/${r}/${o}`}}function D(n,e){let t=n.querySelector('meta[name="octolytics-dimension-repository_nwo"]')?.content;return t?t.trim().toLocaleLowerCase()===`${e.owner}/${e.name}`.toLocaleLowerCase():n.querySelector('meta[name="octolytics-dimension-repository_id"], #repository-container-header, [data-testid="repository-container-header"], [data-testid="repo-header-actions"]')?n.querySelector('[data-testid="repo-header-actions"], #repository-container-header')?!0:Array.from(n.querySelectorAll("header h1, .repohead h1, .pagehead h1, #repository-container-header h1")).some(o=>o.textContent?.toLocaleLowerCase().includes(e.name.toLocaleLowerCase())):!1}function U(n,e){let t=e.trim().toLocaleLowerCase();return t?n.filter(r=>`${r.owner} ${r.name} ${r.label??""} ${new URL(r.origin).hostname}`.toLocaleLowerCase().includes(t)):n}function j(n){let e=n&&typeof n=="object"?n:{};return{open:typeof e.open=="boolean"?e.open:C.open,pinned:typeof e.pinned=="boolean"?e.pinned:C.pinned,side:e.side==="left"?"left":"right",width:typeof e.width=="number"&&Number.isFinite(e.width)?Math.max(260,Math.min(520,Math.round(e.width))):C.width,handleY:typeof e.handleY=="number"&&Number.isFinite(e.handleY)?Math.max(0,Math.min(100,e.handleY)):C.handleY,theme:e.theme==="dark"||e.theme==="light"?e.theme:"auto"}}function V(n){if(!Array.isArray(n))return[];let e=new Set,t=[];for(let r of n){if(!r||typeof r!="object"||typeof r.url!="string")continue;let o=B(r.url);!o||e.has(o.id)||typeof r.addedAt!="number"||(e.add(o.id),t.push({...o,addedAt:r.addedAt,...typeof r.label=="string"&&r.label.trim()?{label:r.label.trim().slice(0,100)}:{},...typeof r.folderId=="string"?{folderId:r.folderId}:{}}))}return t}function X(n){if(!Array.isArray(n))return[];let e=new Set;return n.filter(t=>!t||typeof t.id!="string"||typeof t.name!="string"||!t.id||!t.name.trim()||e.has(t.id)?!1:(e.add(t.id),!0)).map(({id:t,name:r})=>({id:t,name:r.trim().slice(0,100)}))}var $=2e6,_=5e3,R=500;function ee(n,e){let t=new Map(e.map(r=>[r.id,r.name]));return{version:1,folders:[...new Set(e.map(r=>r.name))],bookmarks:n.map(r=>{let o=r.folderId?t.get(r.folderId):void 0;return{url:r.url,...r.label?{label:r.label}:{},...o?{folder:o}:{},addedAt:r.addedAt}})}}function I(n,e){return`${JSON.stringify(ee(n,e),null,2)}
`}function P(n){return typeof n=="string"&&n.trim()?n.trim():void 0}function Y(n,e){let t=P(n&&typeof n=="object"?n.name:n);if(!t)throw new Error(`${e}: expected a folder name`);if(t.length>100)throw new Error(`${e}: name is too long`);return t}function H(n){if(n.length>$)throw new Error("The JSON is too large");let e;try{e=JSON.parse(n)}catch(d){throw new Error(`Invalid JSON: ${d instanceof Error?d.message:"parse error"}`)}let t=e&&typeof e=="object"&&!Array.isArray(e)?e:null,r=Array.isArray(e)?e:t?.bookmarks,o=t?.folders??[];if(!Array.isArray(r))throw new Error('Expected a "bookmarks" array');if(!Array.isArray(o))throw new Error('"folders" must be an array of names');if(r.length>_)throw new Error(`At most ${_} bookmarks can be imported`);if(o.length>R)throw new Error(`At most ${R} folders can be imported`);let s=new Set;o.forEach((d,h)=>s.add(Y(d,`folders[${h}]`)));let i=new Set,a=[];if(r.forEach((d,h)=>{let u=`bookmarks[${h}]`,m=d&&typeof d=="object"&&!Array.isArray(d)?d:{url:d},p=P(m.url);if(!p)throw new Error(`${u}: missing "url"`);let l=B(p);if(!l)throw new Error(`${u}: not a repository URL (${p})`);if(i.has(l.id))return;i.add(l.id);let w=P(m.label)?.slice(0,100),f=m.folder,y=f==null||typeof f=="string"&&!f.trim()?void 0:Y(f,`${u}.folder`);y&&s.add(y),a.push({repo:l,...w?{label:w}:{},...y?{folder:y}:{},...typeof m.addedAt=="number"&&Number.isFinite(m.addedAt)&&m.addedAt>=0?{addedAt:m.addedAt}:{}})}),s.size>R)throw new Error(`At most ${R} folders can be imported`);return{folders:[...s],bookmarks:a}}async function F(){let n=await chrome.storage.local.get(["bookmarks","settings","hosts","folders"]);return{bookmarks:V(n.bookmarks),folders:X(n.folders),settings:j(n.settings),hosts:Array.isArray(n.hosts)?n.hosts.filter(e=>typeof e=="string"):[]}}var me=Promise.resolve();async function k(n){let e=await chrome.runtime.sendMessage(n);if(!e?.ok)throw new Error(e?.error??"Extension unavailable");return e.data}var q={bookmark:"M5 3.5A1.5 1.5 0 0 1 6.5 2h5A1.5 1.5 0 0 1 13 3.5V15l-4-2.8L5 15V3.5Z",close:"M4 4l8 8m0-8-8 8",search:"M11.5 11.5 15 15M13 7.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z",pin:"M5 2h6l-1 4 2 2v1H4V8l2-2-1-4ZM8 9v5",chevron:"m5 3 5 5-5 5",settings:"M2 4h7m3 0h2M2 12h2m3 0h7M9 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM4 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z",sun:"M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",edit:"M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z",trash:"M3 4h9m-7-2h5m1 2-.5 10h-6L4 4m2 2v6m3-6v6",up:"m3 10 4.5-5L12 10",down:"m3 5 4.5 5L12 5",grip:"M5 4h.01M10 4h.01M5 8h.01M10 8h.01M5 12h.01M10 12h.01",plus:"M8 2v12M2 8h12",download:"M8 2v8m-3-3 3 3 3-3M3 13h10",upload:"M8 10V2M5 5l3-3 3 3M3 13h10","arrow-left":"M13 8H3m4-4L3 8l4 4","arrow-right":"M3 8h10m-4-4 4 4-4 4"};function L(n,e=16){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 16 16"),t.setAttribute("width",String(e)),t.setAttribute("height",String(e)),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.6"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");let r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",q[n]??q.bookmark??""),t.append(r),t}function J(n,e){n.querySelector("svg")?.replaceWith(L(e))}function x(n,e,t="icon-button"){let r=document.createElement("button");return r.type="button",r.className=t,r.setAttribute("aria-label",n),r.title=n,r.append(L(e)),r}function Z(n,e,t){let r=URL.createObjectURL(new Blob([t],{type:"application/json"})),o=document.createElement("a");o.href=r,o.download=e,o.hidden=!0,n.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}function G(n){return new Promise(e=>{let t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.hidden=!0;let r=o=>{t.remove(),e(o)};t.addEventListener("change",()=>r(t.files?.[0]??null)),t.addEventListener("cancel",()=>r(null)),n.append(t),t.click()})}var K=`:host {
  --bg: #ffffff;
  --subtle: #f6f8fa;
  --text: #1f2328;
  --muted: #59636e;
  --line: #d1d9e0;
  --accent: #0969da;
  --hover: #eaeef2;
  --focus: #0969da;
  --danger: #d1242f;
  all: initial;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--text);
  color-scheme: light;
  position: fixed;
  inset: 0;
  z-index: 2147483600;
  pointer-events: none;
  line-height: 1.4;
}
:host([data-theme="dark"]) {
  --bg: #0d1117;
  --subtle: #151b23;
  --text: #f0f6fc;
  --muted: #9198a1;
  --line: #3d444d;
  --accent: #4493f8;
  --hover: #22272e;
  --focus: #4493f8;
  --danger: #f85149;
  color-scheme: dark;
}
:host *,
:host *::before,
:host *::after {
  box-sizing: border-box;
}
button,
input {
  font: inherit;
}
button {
  cursor: pointer;
}
button:focus-visible,
input:focus-visible,
a:focus-visible,
[role="separator"]:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.panel {
  position: absolute;
  inset-block: 0;
  right: 0;
  width: min(var(--panel-width), 92vw);
  display: flex;
  flex-direction: column;
  background: var(--bg);
  border-inline-start: 1px solid var(--line);
  box-shadow: -8px 0 30px #0002;
  pointer-events: auto;
  transform: translateX(100%);
  transition: transform 0.22s ease;
  overflow: hidden;
}
:host([data-open="true"]) .panel {
  transform: translateX(0);
}
:host([data-side="left"]) .panel {
  right: auto;
  left: 0;
  border-inline-start: 0;
  border-inline-end: 1px solid var(--line);
  box-shadow: 8px 0 30px #0002;
  transform: translateX(-100%);
}
:host([data-side="left"][data-open="true"]) .panel {
  transform: translateX(0);
}
.edge-handle {
  position: absolute;
  top: calc((100% - 72px) * var(--handle-ratio, 0.4));
  right: 0;
  width: 32px;
  height: 72px;
  border: 1px solid var(--line);
  border-radius: 8px 0 0 8px;
  background: var(--bg);
  color: var(--accent);
  box-shadow: 0 2px 12px #0002;
  pointer-events: auto;
  transition: transform 0.2s;
  display: grid;
  place-items: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.edge-handle:active {
  cursor: grabbing;
}
.edge-handle:hover {
  transform: translateX(-3px);
}
:host([data-side="left"]) .edge-handle {
  right: auto;
  left: 0;
  border-radius: 0 8px 8px 0;
}
:host([data-side="left"]) .edge-handle:hover {
  transform: translateX(3px);
}
:host([data-open="true"]) .edge-handle {
  display: none;
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 18px 16px;
  gap: 10px;
  border-bottom: 1px solid var(--line);
}
.brand {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 11px;
}
.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  color: var(--accent);
  background: var(--subtle);
  border: 1px solid var(--line);
}
.brand-text {
  display: grid;
  gap: 1px;
}
.eyebrow {
  font-size: 9px;
  letter-spacing: 0.13em;
  font-weight: 700;
  color: var(--muted);
}
.brand-text strong {
  font-size: 17px;
  letter-spacing: -0.03em;
  line-height: 1.1;
}
.header-actions,
.row-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}
.icon-button {
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: var(--muted);
  background: transparent;
}
.icon-button:hover {
  background: var(--hover);
  color: var(--text);
}
.icon-button[aria-pressed="true"] {
  color: var(--accent);
  background: var(--subtle);
}
.search {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 17px 18px 13px;
  padding: 0 12px;
  height: 38px;
  color: var(--muted);
  background: var(--subtle);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.search:focus-within {
  border-color: var(--focus);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--focus) 20%, transparent);
}
.search input {
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  width: 100%;
  min-width: 0;
  font-size: 13px;
}
.search input::placeholder {
  color: var(--muted);
  opacity: 1;
}
.search input::-webkit-search-cancel-button {
  cursor: pointer;
}
.favorites {
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 19px 9px;
}
.section-header h2 {
  margin: 0;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.12em;
  font-weight: 700;
}
.count {
  min-width: 20px;
  padding: 1px 5px;
  border-radius: 10px;
  text-align: center;
  background: var(--subtle);
  border: 1px solid var(--line);
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
}
.bookmark-list {
  margin: 0;
  padding: 0 9px 18px;
  list-style: none;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}
.bookmark-row {
  display: flex;
  align-items: center;
  min-height: 57px;
  margin-bottom: 3px;
  padding: 5px 8px;
  border: 1px solid transparent;
  border-radius: 8px;
  gap: 5px;
  transition:
    background-color 0.15s,
    border-color 0.15s;
}
.bookmark-row:hover {
  background: var(--subtle);
}
.bookmark-row[data-active="true"] {
  background: var(--subtle);
  border-color: var(--line);
}
.bookmark-row.drop-target {
  border-color: var(--accent);
}
.bookmark-row.dragging {
  opacity: 0.45;
}
.grip {
  color: var(--muted);
  opacity: 0.55;
  width: 16px;
  flex: none;
  cursor: grab;
}
.repo-link {
  display: grid;
  gap: 2px;
  flex: 1;
  min-width: 0;
  padding: 4px 0;
  text-decoration: none;
  color: var(--text);
}
.repo-link:hover strong {
  color: var(--accent);
}
.repo-link strong {
  font-size: 12px;
  font-weight: 650;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.repo-link small {
  color: var(--muted);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row-actions {
  opacity: 0;
}
.bookmark-row:hover .row-actions,
.bookmark-row:focus-within .row-actions {
  opacity: 1;
}
.row-actions .icon-button {
  width: 22px;
  height: 26px;
}
.row-actions .icon-button svg {
  width: 13px;
  height: 13px;
}
.folder {
  margin-bottom: 3px;
  list-style: none;
}
.folder-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 2px 4px 2px 8px;
  border-radius: 8px;
}
.folder-header:hover {
  background: var(--subtle);
}
.icon-button.folder-toggle {
  width: auto;
  height: auto;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  gap: 6px;
  border: 0;
  background: transparent;
  color: var(--text);
  font-size: 12px;
  font-weight: 650;
  text-align: start;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 6px 0;
}
.folder-toggle svg {
  flex: none;
  transition: transform 0.15s;
}
.folder-toggle[aria-expanded="true"] svg {
  transform: rotate(90deg);
}
.folder-items {
  margin: 0;
  padding: 0 0 0 14px;
  list-style: none;
}
.folder.drop-target > .folder-header {
  outline: 1px solid var(--accent);
}
.row-actions select {
  max-width: 84px;
  height: 22px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--bg);
  color: var(--muted);
  font-size: 10px;
}
.settings-view {
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.settings-body {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
  padding: 0 19px 18px;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}
.settings-body h3 {
  margin: 18px 0 8px;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.12em;
  font-weight: 700;
  text-transform: uppercase;
}
.settings-body .hint {
  margin: 0 0 8px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}
.push-end {
  margin-inline-start: auto;
}
.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.text-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 4px 11px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--subtle);
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
}
.text-button:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.text-button.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--bg);
}
.text-button.primary:hover {
  opacity: 0.88;
  color: var(--bg);
}
.json-editor {
  display: block;
  width: 100%;
  margin-bottom: 8px;
  padding: 9px 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--subtle);
  color: var(--text);
  font:
    11px/1.5 ui-monospace,
    SFMono-Regular,
    Menlo,
    Consolas,
    monospace;
  resize: vertical;
  tab-size: 2;
  white-space: pre;
  overflow: auto;
}
.json-editor:focus {
  border-color: var(--focus);
  outline: 2px solid color-mix(in srgb, var(--focus) 25%, transparent);
}
.form-status {
  min-height: 18px;
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}
.form-status[data-state="error"] {
  color: var(--danger);
}
.empty {
  margin: 28px 18px;
  color: var(--muted);
  text-align: center;
  font-size: 12px;
  line-height: 1.6;
}
[hidden] {
  display: none !important;
}
footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 13px 18px 17px;
  border-top: 1px solid var(--line);
}
.add-current {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex: 1;
  min-height: 34px;
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--subtle);
  color: var(--text);
  font-size: 12px;
  font-weight: 600;
}
.add-current:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.resize {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 6px;
  cursor: ew-resize;
  touch-action: none;
}
:host([data-side="left"]) .resize {
  left: auto;
  right: 0;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
@media (max-width: 600px) {
  .panel {
    width: min(var(--panel-width), 100vw);
  }
}
@media (prefers-reduced-motion: reduce) {
  .panel,
  .edge-handle,
  .bookmark-row {
    transition: none;
  }
}
@media (forced-colors: active) {
  .bookmark-row[data-active="true"] {
    outline: 1px solid Highlight;
  }
}
`;var N=class{host;root;panel;handle;list;search;searchBox;favorites;settingsView;settingsToggle;editor;editorStatus;editorDirty=!1;count;addCurrent;pin;status;settings;bookmarks=[];folders=[];collapsed=new Set;current=null;themeObserver;colorScheme=matchMedia("(prefers-color-scheme: dark)");resizeCleanup=null;oldPadding={left:"",right:""};constructor(e){this.settings=e.settings,this.bookmarks=e.bookmarks,this.folders=e.folders,this.host=document.createElement("gh-bookmarks"),this.root=this.host.attachShadow({mode:"closed"});let t=document.createElement("style");t.textContent=K,this.root.append(t),this.handle=x("Open bookmarks","bookmark","edge-handle"),this.handle.addEventListener("click",()=>{this.setSettings({open:!0},!0)}),this.handle.addEventListener("pointerdown",E=>this.startHandleDrag(E)),this.root.append(this.handle),this.panel=document.createElement("aside"),this.panel.className="panel",this.panel.setAttribute("aria-label","Repository bookmarks"),this.panel.id="bookmarks-panel",this.root.append(this.panel);let r=document.createElement("header");r.className="panel-header";let o=document.createElement("div");o.className="brand";let s=document.createElement("span");s.className="brand-mark",s.append(L("bookmark",18));let i=document.createElement("div");i.className="brand-text";let a=document.createElement("span");a.className="eyebrow",a.textContent="YOUR WORKSPACE";let d=document.createElement("strong");d.textContent="Bookmarks",i.append(a,d),o.append(s,i);let h=document.createElement("div");h.className="header-actions",this.pin=x("Pin sidebar","pin"),this.pin.addEventListener("click",()=>{this.setSettings({pinned:!this.settings.pinned})});let u=x("Move sidebar to left","arrow-left");u.classList.add("side-toggle"),u.addEventListener("click",()=>{this.setSettings({side:this.settings.side==="left"?"right":"left"})});let m=x("Close sidebar","close");m.addEventListener("click",()=>{this.setSettings({open:!1},!0)}),h.append(this.pin,u,m),r.append(o,h),this.panel.append(r),this.searchBox=document.createElement("label"),this.searchBox.className="search",this.searchBox.append(L("search")),this.search=document.createElement("input"),this.search.type="search",this.search.placeholder="Find a repository\u2026",this.search.setAttribute("aria-label","Search bookmarks"),this.search.addEventListener("input",()=>this.filter()),this.searchBox.append(this.search),this.panel.append(this.searchBox);let p=document.createElement("section");p.className="favorites",this.favorites=p;let l=document.createElement("div");l.className="section-header";let w=document.createElement("h2");w.textContent="SAVED REPOSITORIES",this.count=document.createElement("span"),this.count.className="count",l.append(w,this.count);let f=x("Create folder","plus");f.addEventListener("click",()=>{this.createFolder()}),l.append(f),this.list=document.createElement("ul"),this.list.className="bookmark-list",p.append(l,this.list),this.panel.append(p),this.settingsView=document.createElement("section"),this.settingsView.className="settings-view",this.settingsView.hidden=!0,this.editor=document.createElement("textarea"),this.editorStatus=document.createElement("p"),this.buildSettingsView(),this.panel.append(this.settingsView);let y=document.createElement("footer");this.addCurrent=document.createElement("button"),this.addCurrent.type="button",this.addCurrent.className="add-current",this.addCurrent.append(L("plus"),document.createTextNode("Add current repository")),this.addCurrent.addEventListener("click",()=>{this.toggleCurrent()}),this.settingsToggle=x("Settings and data","settings"),this.settingsToggle.addEventListener("click",()=>this.showSettings(this.settingsView.hidden));let A=x("Change theme","sun");A.addEventListener("click",()=>{this.setSettings({theme:this.host.dataset.theme==="dark"?"light":"dark"})}),A.dataset.action="theme",y.append(this.addCurrent,A,this.settingsToggle),this.panel.append(y);let b=document.createElement("div");b.className="resize",b.setAttribute("role","separator"),b.setAttribute("aria-label","Resize bookmarks sidebar"),b.setAttribute("aria-orientation","vertical"),b.setAttribute("aria-valuemin","260"),b.setAttribute("aria-valuemax","520"),b.tabIndex=0,b.addEventListener("pointerdown",E=>this.startResize(E,b)),b.addEventListener("keydown",E=>{if(E.key!=="ArrowLeft"&&E.key!=="ArrowRight")return;E.preventDefault();let M=this.settings.side==="right"?-1:1;this.setSettings({width:this.settings.width+(E.key==="ArrowRight"?M:-M)*16})}),this.panel.append(b);for(let E of["keydown","keyup","keypress"])this.root.addEventListener(E,M=>M.stopPropagation());this.status=document.createElement("div"),this.status.className="sr-only",this.status.setAttribute("role","status"),this.status.setAttribute("aria-live","polite"),this.root.append(this.status),this.oldPadding={left:document.documentElement.style.paddingLeft,right:document.documentElement.style.paddingRight},document.body.append(this.host),this.themeObserver=new MutationObserver(()=>this.syncTheme()),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","data-dark-theme","class","style"]}),this.colorScheme.addEventListener("change",this.syncTheme),this.syncTheme(),this.render()}setCurrent(e){this.current?.id!==e?.id&&(this.current=e,this.render())}setState(e){let t=JSON.stringify(this.bookmarks)!==JSON.stringify(e.bookmarks),r=JSON.stringify(this.folders)!==JSON.stringify(e.folders);this.bookmarks=e.bookmarks,this.folders=e.folders,this.settings=e.settings,(t||r)&&(this.renderList(),!this.settingsView.hidden&&!this.editorDirty&&this.loadEditor(!0)),this.renderSettings(),this.renderFooter()}announce(e){this.status.textContent=e}syncTheme=()=>{let e=document.documentElement,t=e.getAttribute("data-color-mode"),r=t==="dark"||t==="auto"&&this.colorScheme.matches||!t&&(e.getAttribute("data-dark-theme")!==null||getComputedStyle(e).colorScheme.includes("dark"));this.host.dataset.theme=this.settings.theme==="auto"?r?"dark":"light":this.settings.theme};async setSettings(e,t=!1){this.settings={...this.settings,...e},this.renderSettings(),t&&(this.settings.open?this.search:this.handle).focus();try{await k({type:"settings",patch:e})}catch(r){this.announce(String(r))}}buildSettingsView(){let e=document.createElement("div");e.className="section-header";let t=document.createElement("h2");t.textContent="SETTINGS & DATA";let r=x("Back to bookmarks","bookmark");r.classList.add("push-end"),r.addEventListener("click",()=>this.showSettings(!1)),e.append(t,r);let o=document.createElement("div");o.className="settings-body";let s=document.createElement("h3");s.textContent="Backup";let i=document.createElement("div");i.className="button-row";let a=this.textButton("Export JSON","download");a.addEventListener("click",()=>this.exportJson());let d=this.textButton("Import JSON\u2026","upload");d.addEventListener("click",()=>{this.importFile()}),i.append(a,d);let h=document.createElement("h3");h.textContent="Edit as JSON";let u=document.createElement("p");u.className="hint",u.textContent='Edit the list directly. Only "url" is required; folders are referenced by name. A plain array of URLs also works.',this.editor.className="json-editor",this.editor.spellcheck=!1,this.editor.rows=14,this.editor.wrap="off",this.editor.setAttribute("aria-label","Bookmarks as JSON"),this.editor.addEventListener("input",()=>{this.editorDirty=!0,this.setEditorStatus("")});let m=document.createElement("div");m.className="button-row";let p=this.textButton("Apply (replace)");p.classList.add("primary"),p.addEventListener("click",()=>{this.applyEditor("replace")});let l=this.textButton("Merge");l.addEventListener("click",()=>{this.applyEditor("merge")});let w=this.textButton("Reset");w.addEventListener("click",()=>this.loadEditor()),m.append(p,l,w),this.editorStatus.className="form-status",this.editorStatus.setAttribute("role","status");let f=document.createElement("h3");f.textContent="GitHub Enterprise";let y=this.textButton("Manage Enterprise hosts","settings");y.addEventListener("click",()=>{k({type:"open-options"}).catch(A=>this.setEditorStatus(String(A),!0))}),o.append(s,i,h,u,this.editor,m,this.editorStatus,f,y),this.settingsView.append(e,o)}textButton(e,t){let r=document.createElement("button");return r.type="button",r.className="text-button",t&&r.append(L(t,14)),r.append(document.createTextNode(e)),r}showSettings(e){this.settingsView.hidden=!e,this.favorites.hidden=e,this.searchBox.hidden=e,this.settingsToggle.setAttribute("aria-pressed",String(e)),e&&(this.loadEditor(),this.editor.focus())}loadEditor(e=!1){this.editor.value=I(this.bookmarks,this.folders),this.editorDirty=!1,e||this.setEditorStatus("")}setEditorStatus(e,t=!1){this.editorStatus.textContent=e,t?this.editorStatus.dataset.state="error":delete this.editorStatus.dataset.state}exportJson(){let e=new Date().toISOString().slice(0,10);Z(this.root,`github-bookmarks-${e}.json`,I(this.bookmarks,this.folders)),this.setEditorStatus(`Exported ${this.bookmarks.length} bookmarks.`)}async importFile(){let e=await G(this.root);if(e){if(e.size>$*2){this.setEditorStatus("That file is too large to import.",!0);return}try{this.editor.value=await e.text(),this.editorDirty=!0,this.setEditorStatus(`Loaded ${e.name}. Review it, then press Apply or Merge.`)}catch(t){this.setEditorStatus(String(t),!0)}}}async applyEditor(e){try{let t=H(this.editor.value),r=this.bookmarks.filter(s=>!t.bookmarks.some(i=>i.repo.id===s.id)).length;if(e==="replace"&&r>0&&!confirm(`Applying this JSON removes ${r} saved ${r===1?"repository":"repositories"}. Continue?`))return;let o=await k({type:"import",json:this.editor.value,mode:e});this.loadEditor(!0),this.setEditorStatus(`${e==="merge"?"Merged":"Applied"}: ${o.bookmarks} bookmarks, ${o.folders} folders.`)}catch(t){this.setEditorStatus(t instanceof Error?t.message:String(t),!0)}}render(){this.renderList(),this.renderSettings(),this.renderFooter()}renderSettings(){this.host.dataset.open=String(this.settings.open),this.host.dataset.side=this.settings.side,this.host.style.setProperty("--panel-width",`${this.settings.width}px`),this.host.style.setProperty("--handle-ratio",String(this.settings.handleY/100)),this.syncTheme();let e=this.root.querySelector('[data-action="theme"]');if(e){let o=this.host.dataset.theme==="dark"?"light":"dark";e.title=`Switch to ${o} theme`,e.setAttribute("aria-pressed",String(this.host.dataset.theme==="dark"))}let t=this.root.querySelector(".resize");t?.setAttribute("aria-valuenow",String(this.settings.width)),t?.setAttribute("aria-valuetext",`${this.settings.width} pixels`),this.handle.setAttribute("aria-expanded",String(this.settings.open)),this.handle.setAttribute("aria-controls",this.panel.id),this.panel.setAttribute("aria-hidden",String(!this.settings.open)),this.panel.inert=!this.settings.open,this.pin.setAttribute("aria-pressed",String(this.settings.pinned)),this.pin.setAttribute("aria-label",this.settings.pinned?"Unpin sidebar":"Pin sidebar");let r=this.root.querySelector(".side-toggle");if(r){let o=this.settings.side==="left"?"right":"left";r.setAttribute("aria-label",`Move sidebar to ${o}`),r.title=`Move sidebar to ${o}`,r.dataset.target!==o&&(r.dataset.target=o,J(r,`arrow-${o}`))}document.documentElement.style.paddingLeft=this.settings.open&&this.settings.pinned&&this.settings.side==="left"?`${this.settings.width}px`:this.oldPadding.left,document.documentElement.style.paddingRight=this.settings.open&&this.settings.pinned&&this.settings.side==="right"?`${this.settings.width}px`:this.oldPadding.right}renderFooter(){this.addCurrent.hidden=!this.current||this.bookmarks.some(e=>e.id===this.current?.id)}filter(){this.renderList()}renderList(){let e=this.root.activeElement,t=e?.closest("[data-id]")?.getAttribute("data-id"),r=e?.dataset.action;this.list.replaceChildren(),this.count.textContent=String(this.bookmarks.length);let o=U(this.bookmarks,this.search.value);for(let i of this.folders){let a=document.createElement("li");a.className="folder";let d=document.createElement("div");d.className="folder-header";let h=x(`${this.collapsed.has(i.id)?"Expand":"Collapse"} ${i.name}`,"chevron");h.classList.add("folder-toggle"),h.setAttribute("aria-expanded",String(!this.collapsed.has(i.id))),h.append(document.createTextNode(` ${i.name}`)),h.addEventListener("click",()=>{this.collapsed.delete(i.id)||this.collapsed.add(i.id),this.renderList()});let u=x(`Delete folder ${i.name}`,"trash");u.addEventListener("click",()=>{k({type:"remove-folder",id:i.id})}),d.append(h,u);let m=document.createElement("ul");if(m.className="folder-items",!this.collapsed.has(i.id)||this.search.value)for(let p of o.filter(l=>l.folderId===i.id))m.append(this.row(p));a.addEventListener("dragover",p=>{p.preventDefault(),a.classList.add("drop-target")}),a.addEventListener("dragleave",()=>a.classList.remove("drop-target")),a.addEventListener("drop",p=>{p.preventDefault(),a.classList.remove("drop-target");let l=p.dataTransfer?.getData("text/plain");l&&k({type:"move-folder",id:l,folderId:i.id})}),a.append(d,m),this.list.append(a)}for(let i of o.filter(a=>!a.folderId||!this.folders.some(d=>d.id===a.folderId)))this.list.append(this.row(i));let s=document.createElement("li");s.className="empty",s.textContent=this.bookmarks.length?"No repositories match your search.":"No bookmarks yet. Open a repository and save it here.",s.hidden=o.length>0,this.list.append(s),t&&r&&Array.from(this.list.children).find(a=>a.dataset.id===t)?.querySelector(`[data-action="${r}"]`)?.focus()}row(e){let t=document.createElement("li");t.className="bookmark-row",t.dataset.id=e.id,e.id===this.current?.id&&(t.dataset.active="true"),t.draggable=!0,t.addEventListener("dragstart",l=>{l.dataTransfer?.setData("text/plain",e.id),l.dataTransfer&&(l.dataTransfer.effectAllowed="move"),t.classList.add("dragging")}),t.addEventListener("dragend",()=>t.classList.remove("dragging")),t.addEventListener("dragover",l=>{l.preventDefault(),t.classList.add("drop-target")}),t.addEventListener("dragleave",()=>t.classList.remove("drop-target")),t.addEventListener("drop",l=>{l.preventDefault(),t.classList.remove("drop-target");let w=l.dataTransfer?.getData("text/plain");w&&this.reorder(w,e.id)});let r=document.createElement("span");r.className="grip",r.append(L("grip"));let o=document.createElement("a");o.href=e.url,o.className="repo-link",o.dataset.action="link";let s=document.createElement("strong");s.textContent=e.label||`${e.owner} / ${e.name}`;let i=document.createElement("small");i.textContent=new URL(e.origin).hostname,o.append(s,i);let a=document.createElement("div");a.className="row-actions";let d=x(`Move ${e.name} up`,"up");d.dataset.action="up",d.addEventListener("click",()=>{this.moveBy(e.id,-1)});let h=x(`Move ${e.name} down`,"down");h.dataset.action="down",h.addEventListener("click",()=>{this.moveBy(e.id,1)});let u=x(`Remove ${e.name}`,"trash");u.dataset.action="remove",u.addEventListener("click",()=>{this.remove(e.id)});let m=x(`Rename ${e.name}`,"edit");m.dataset.action="rename",m.addEventListener("click",()=>{this.rename(e)});let p=document.createElement("select");p.setAttribute("aria-label",`Folder for ${e.label||e.name}`),p.append(new Option("No folder",""));for(let l of this.folders)p.append(new Option(l.name,l.id));return p.value=e.folderId??"",p.addEventListener("change",()=>{k({type:"move-folder",id:e.id,folderId:p.value||null})}),a.append(p,m,d,h,u),t.append(r,o,a),t}async reorder(e,t){try{await k({type:"reorder",id:e,targetId:t}),this.announce("Bookmark moved")}catch(r){this.announce(String(r))}}async moveBy(e,t){let r=this.bookmarks.findIndex(s=>s.id===e),o=this.bookmarks[r+t];o&&await this.reorder(e,o.id)}async remove(e){try{await k({type:"remove",id:e}),this.announce("Bookmark removed")}catch(t){this.announce(String(t))}}async toggleCurrent(){if(this.current)try{await k({type:"toggle",url:this.current.url}),this.announce("Repository saved")}catch(e){this.announce(String(e))}}async rename(e){let t=prompt("Bookmark name (leave empty to restore the original)",e.label??`${e.owner} / ${e.name}`);t!==null&&await k({type:"rename",id:e.id,label:t})}async createFolder(){let e=prompt("New folder name");e?.trim()&&await k({type:"add-folder",name:e.trim().slice(0,100)})}startHandleDrag(e){if(e.button!==0)return;let t=e.clientX,r=e.clientY,o=!1;this.handle.setPointerCapture(e.pointerId);let s=a=>{if(Math.abs(a.clientY-r)+Math.abs(a.clientX-t)>6&&(o=!0),!o)return;let d=(a.clientY-36)/Math.max(1,innerHeight-72);this.settings.handleY=Math.max(0,Math.min(1,d))*100,this.settings.side=a.clientX<innerWidth/2?"left":"right",this.renderSettings()},i=()=>{if(this.handle.removeEventListener("pointermove",s),this.handle.removeEventListener("pointerup",i),this.handle.removeEventListener("pointercancel",i),o){let a=d=>d.stopImmediatePropagation();this.handle.addEventListener("click",a,{capture:!0}),window.setTimeout(()=>this.handle.removeEventListener("click",a,!0),0),this.setSettings({handleY:this.settings.handleY,side:this.settings.side})}};this.handle.addEventListener("pointermove",s),this.handle.addEventListener("pointerup",i),this.handle.addEventListener("pointercancel",i)}startResize(e,t){if(e.button!==0)return;e.preventDefault(),t.setPointerCapture(e.pointerId);let r=e.clientX,o=this.settings.width,s=a=>{let d=this.settings.side==="right"?-1:1;this.settings.width=Math.max(260,Math.min(520,o+(a.clientX-r)*d)),this.renderSettings()},i=()=>{t.removeEventListener("pointermove",s),t.removeEventListener("pointerup",i),t.removeEventListener("pointercancel",i),this.setSettings({width:this.settings.width})};t.addEventListener("pointermove",s),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),this.resizeCleanup=i}destroy(){this.resizeCleanup?.(),this.themeObserver.disconnect(),this.colorScheme.removeEventListener("change",this.syncTheme),document.documentElement.style.paddingLeft=this.oldPadding.left,document.documentElement.style.paddingRight=this.oldPadding.right,this.host.remove()}};var W=`.ghb-action-wrap {
  display: inline-flex;
  align-items: center;
  margin-inline-start: 8px;
  list-style: none;
}
.ghb-action-wrap.ghb-floating {
  position: fixed;
  top: 76px;
  right: 20px;
  z-index: 2147483000;
  margin: 0;
}
.ghb-floating .ghb-action {
  box-shadow: 0 2px 12px #0003;
}
.ghb-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 3px 11px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 6px;
  background: var(--button-default-bgColor-rest, #f6f8fa);
  color: var(--fgColor-default, #1f2328);
  font:
    600 12px/1.4 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  cursor: pointer;
  transition:
    background-color 0.15s,
    transform 0.15s;
}
.ghb-action:hover {
  background: var(--button-default-bgColor-hover, #eaeef2);
}
.ghb-action:active {
  transform: scale(0.97);
}
.ghb-action:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 2px;
}
.ghb-action.ghb-saved {
  color: var(--fgColor-accent, #0969da);
}
.ghb-action.ghb-saved svg {
  fill: currentColor;
}
@media (max-width: 840px) {
  .ghb-action .ghb-label {
    display: none;
  }
  .ghb-action {
    padding-inline: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ghb-action {
    transition: none;
  }
}
`;var oe=['[data-testid="repo-header-actions"]',"ul.pagehead-actions",".pagehead-actions"],ne=["#repository-container-header ul",'[data-testid="repository-container-header"] .d-flex',"#repository-container-header",'[data-testid="repository-container-header"]',"#repo-title-component"];document.querySelector("gh-bookmarks")||ie();async function ie(){let n;try{n=await k({type:"state"})}catch{return}if(document.querySelector("gh-bookmarks"))return;let e=new N(n),t=document.createElement("style");t.dataset.ghb="button",t.textContent=W,document.head.append(t);let r=null,o=null,s=null,i="",a=0,d=!1,h=0;function u(){return location.pathname.split("/").filter(Boolean).length===2}function m(){let c=B(location.href);return c&&D(document,c)?c:null}function p(c){for(let v of c){let g=Array.from(document.querySelectorAll(v)).find(S=>S.getClientRects().length>0);if(g)return g}return null}function l(){let c=p(oe);if(c||!u())return c;let v=p(ne);if(v)return v;let g=Array.from(document.querySelectorAll("header h1, .repohead h1, .pagehead h1, h1")).find(S=>S.textContent?.toLocaleLowerCase().includes(r?.name.toLocaleLowerCase()??"\0"));return g?.closest("header, .repohead, .pagehead")??g?.parentElement??(d?document.body:null)}function w(){return!!s?.isConnected&&!!o?.isConnected&&s.parentElement===l()}function f(){if(!o||!r)return;let c=n.bookmarks.some(g=>g.id===r?.id);o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Remove from favorites":"Add to favorites"),o.title=c?"Remove from favorites":"Add to favorites";let v=o.querySelector(".ghb-label");v&&(v.textContent=c?"Favorited":"Add favorite"),o.classList.toggle("ghb-saved",c)}function y(){s?.remove(),s=null,o=null}function A(){let c=r?l():null;if(!c){y();return}if(s?.isConnected&&s.parentElement===c){f();return}y();let v=c.tagName==="UL";s=document.createElement(v?"li":"span"),s.className=c===document.body?"ghb-action-wrap ghb-floating":"ghb-action-wrap",o=document.createElement("button"),o.type="button",o.className="ghb-action",o.append(L("bookmark"),Object.assign(document.createElement("span"),{className:"ghb-label"})),o.addEventListener("click",async g=>{if(g.preventDefault(),g.stopPropagation(),!r)return;let S=r,z=n.bookmarks.some(T=>T.id===S.id);n.bookmarks=z?n.bookmarks.filter(T=>T.id!==S.id):[{...S,addedAt:Date.now()},...n.bookmarks],f(),e.setState(n),e.announce(z?"Repository removed":"Repository saved");try{await k({type:"toggle",url:S.url})}catch(T){n=await F(),e.setState(n),f(),e.announce(String(T))}}),s.append(o),c.append(s),f()}function b(){let c=location.href,v=m(),g=c!==i||r?.id!==v?.id;i=c,r=v,g&&e.setCurrent(v),g&&(d=!1,window.clearTimeout(h),h=0),(g||r&&!w())&&A(),r&&u()&&!w()&&!d&&!h&&(h=window.setTimeout(()=>{h=0,d=!0,b()},2500))}function E(){a||(a=window.setTimeout(()=>{a=0,b()},90))}b();let M=new MutationObserver(E);M.observe(document.body,{childList:!0,subtree:!0});for(let c of["turbo:load","turbo:render","soft-nav:end","pjax:end","popstate"])window.addEventListener(c,E);chrome.storage.onChanged.addListener((c,v)=>{v!=="local"||!["bookmarks","settings","hosts","folders"].some(g=>g in c)||F().then(g=>{n=g,e.setState(n),f()})}),window.addEventListener("pageshow",c=>{c.persisted&&E()}),window.addEventListener("pagehide",c=>{c.persisted||(M.disconnect(),window.clearTimeout(a),window.clearTimeout(h),e.destroy(),y(),t.remove())})}})();
