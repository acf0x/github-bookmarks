const chrome = globalThis.browser ?? globalThis.chrome;
"use strict";(()=>{var H={open:!1,pinned:!1,side:"right",width:320,handleY:40,theme:"auto",language:"auto"},se=new Set(["about","account","apps","codespaces","collections","dashboard","enterprises","events","explore","features","gist","issues","login","logout","marketplace","new","notifications","organizations","orgs","pricing","pulls","search","security","sessions","settings","signup","sponsors","stars","team","topics","trending","users"]),Y=/^[A-Za-z0-9_.-]+$/;function N(a){let e;try{e=new URL(a)}catch{return null}if(e.protocol!=="https:"||e.username||e.password||e.port)return null;let t=e.pathname.split("/").filter(Boolean),r=t[0],o=t[1];if(!r||!o||!Y.test(r)||!Y.test(o)||se.has(r.toLowerCase())||o==="."||o==="..")return null;let n=e.origin.toLowerCase();return{id:`${n}/${r.toLowerCase()}/${o.toLowerCase()}`,origin:n,owner:r,name:o,url:`${n}/${r}/${o}`}}function G(a,e){let t=a.querySelector('meta[name="octolytics-dimension-repository_nwo"]')?.content;return t?t.trim().toLocaleLowerCase()===`${e.owner}/${e.name}`.toLocaleLowerCase():a.querySelector('meta[name="octolytics-dimension-repository_id"], #repository-container-header, [data-testid="repository-container-header"], [data-testid="repo-header-actions"]')?a.querySelector('[data-testid="repo-header-actions"], #repository-container-header')?!0:Array.from(a.querySelectorAll("header h1, .repohead h1, .pagehead h1, #repository-container-header h1")).some(o=>o.textContent?.toLocaleLowerCase().includes(e.name.toLocaleLowerCase())):!1}function X(a,e){let t=e.trim().toLocaleLowerCase();return t?a.filter(r=>`${r.owner} ${r.name} ${r.label??""} ${new URL(r.origin).hostname}`.toLocaleLowerCase().includes(t)):a}function _(a){let e=a&&typeof a=="object"?a:{};return{open:typeof e.open=="boolean"?e.open:H.open,pinned:typeof e.pinned=="boolean"?e.pinned:H.pinned,side:e.side==="left"?"left":"right",width:typeof e.width=="number"&&Number.isFinite(e.width)?Math.max(260,Math.min(520,Math.round(e.width))):H.width,handleY:typeof e.handleY=="number"&&Number.isFinite(e.handleY)?Math.max(0,Math.min(100,e.handleY)):H.handleY,theme:e.theme==="dark"||e.theme==="light"?e.theme:"auto",language:e.language==="en"||e.language==="es"?e.language:"auto"}}function Z(a){if(!Array.isArray(a))return[];let e=new Set,t=[];for(let r of a){if(!r||typeof r!="object"||typeof r.url!="string")continue;let o=N(r.url);!o||e.has(o.id)||typeof r.addedAt!="number"||(e.add(o.id),t.push({...o,addedAt:r.addedAt,...typeof r.label=="string"&&r.label.trim()?{label:r.label.trim().slice(0,100)}:{},...typeof r.folderId=="string"?{folderId:r.folderId}:{}}))}return t}function W(a){if(!Array.isArray(a))return[];let e=new Set;return a.filter(t=>!t||typeof t.id!="string"||typeof t.name!="string"||!t.id||!t.name.trim()||e.has(t.id)?!1:(e.add(t.id),!0)).map(({id:t,name:r})=>({id:t,name:r.trim().slice(0,100)}))}var de={openBookmarks:"Open bookmarks",panelLabel:"Repository bookmarks",eyebrow:"YOUR WORKSPACE",title:"Bookmarks",pinSidebar:"Pin sidebar",unpinSidebar:"Unpin sidebar",moveSidebarLeft:"Move sidebar to left",moveSidebarRight:"Move sidebar to right",closeSidebar:"Close sidebar",searchPlaceholder:"Find a repository\u2026",searchLabel:"Search bookmarks",savedRepositories:"SAVED REPOSITORIES",createFolder:"Create folder",addCurrent:"Add current repository",settingsAndData:"Settings and data",changeTheme:"Change theme",themeToLight:"Switch to light theme",themeToDark:"Switch to dark theme",resizeSidebar:"Resize bookmarks sidebar",pixels:"{n} pixels",settingsTitle:"SETTINGS & DATA",backToBookmarks:"Back to bookmarks",backup:"Backup",exportJson:"Export JSON",importJson:"Import JSON\u2026",editAsJson:"Edit as JSON",jsonHint:'Edit the list directly. Only "url" is required; folders are referenced by name. A plain array of URLs also works.',jsonEditorLabel:"Bookmarks as JSON",applyReplace:"Apply (replace)",merge:"Merge",reset:"Reset",language:"Language",languageLabel:"Interface language",languageAuto:"Automatic (browser)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Manage Enterprise hosts",exported:"Exported: {items}.",fileTooLarge:"That file is too large to import.",fileLoaded:"Loaded {name}. Review it, then press Apply or Merge.",confirmReplace:"Applying this JSON removes {items}. Continue?",merged:"Merged: {bookmarks}, {folders}.",applied:"Applied: {bookmarks}, {folders}.",imported:"Imported: {bookmarks}, {folders}.",confirmReplaceFile:"Replace your current list with the contents of {name}?",bookmarkOne:"bookmark",bookmarkOther:"bookmarks",folderOne:"folder",folderOther:"folders",repositoryOne:"saved repository",repositoryOther:"saved repositories",expand:"Expand {name}",collapse:"Collapse {name}",deleteFolder:"Delete folder {name}",renameFolder:"Rename folder {name}",promptRenameFolder:"Folder name",errFolderExists:"A folder with that name already exists",moveFolderUp:"Move folder {name} up",moveFolderDown:"Move folder {name} down",moveUp:"Move {name} up",moveDown:"Move {name} down",remove:"Remove {name}",rename:"Rename {name}",folderFor:"Folder for {name}",noFolder:"No folder",emptyNoMatch:"No repositories match your search.",emptyNone:"No bookmarks yet. Open a repository and save it here.",promptRename:"Bookmark name (leave empty to restore the original)",promptFolder:"New folder name",bookmarkMoved:"Bookmark moved",folderMoved:"Folder moved",bookmarkRemoved:"Bookmark removed",repositorySaved:"Repository saved",repositoryRemoved:"Repository removed",addFavorite:"Add favorite",favorited:"Favorited",addToFavorites:"Add to favorites",removeFromFavorites:"Remove from favorites",optionsTitle:"GitHub Bookmarks \xB7 Enterprise hosts",optionsHeading:"Enterprise hosts",optionsIntro:"Save repositories from your approved GitHub Enterprise Server domains. No token or extra sign-in is needed.",approvedDomains:"Approved domains",approvedHint:"GitHub.com is enabled by default. Each additional host needs its own browser permission.",hostnameLabel:"Enterprise hostname",hostnamePlaceholder:"github.company.example",addHost:"Add host",removeHost:"Remove",removeHostLabel:"Remove {host}",hostsList:"Approved Enterprise hosts",noHosts:"No Enterprise hosts added.",hostRemoved:"{host} removed",hostAdded:"{host} added. Reload any open pages on that host.",hostInvalid:"Enter a valid HTTPS hostname without a path or port.",accessDenied:"Browser access was not granted.",backupIntro:"Export your bookmarks and folders as a JSON file, or import one. Merging keeps your current list; replacing swaps it for the file.",importMerge:"Import & merge",importReplace:"Import & replace",optionsFooter:"After adding a host, reload any Enterprise pages already open. Your bookmarks stay on this device in browser-local extension storage.",errInvalidMessage:"Invalid message",errUnauthorized:"Unauthorized sender",errOrigin:"Repository origin mismatch",errHostSettings:"Host settings require the options page",errUnavailable:"Extension unavailable",errInvalidRepository:"Invalid repository URL",errHostname:"Enter a valid HTTPS hostname",errPermission:"Host permission was not granted",errInvalidHostname:"Invalid hostname",errUnexpected:"Unexpected error",importTooLarge:"The JSON is too large",importInvalidJson:"Invalid JSON: {detail}",importNeedBookmarks:'Expected a "bookmarks" array',importFoldersArray:'"folders" must be an array of names',importTooManyBookmarks:"At most {max} bookmarks can be imported",importTooManyFolders:"At most {max} folders can be imported",importFolderName:"{where}: expected a folder name",importNameTooLong:"{where}: name is too long",importMissingUrl:'{where}: missing "url"',importBadUrl:"{where}: not a repository URL ({url})"},le={openBookmarks:"Abrir marcadores",panelLabel:"Marcadores de repositorios",eyebrow:"TU ESPACIO",title:"Marcadores",pinSidebar:"Fijar barra lateral",unpinSidebar:"Desfijar barra lateral",moveSidebarLeft:"Mover la barra lateral a la izquierda",moveSidebarRight:"Mover la barra lateral a la derecha",closeSidebar:"Cerrar barra lateral",searchPlaceholder:"Buscar un repositorio\u2026",searchLabel:"Buscar marcadores",savedRepositories:"REPOSITORIOS GUARDADOS",createFolder:"Crear carpeta",addCurrent:"A\xF1adir repositorio actual",settingsAndData:"Ajustes y datos",changeTheme:"Cambiar tema",themeToLight:"Cambiar a tema claro",themeToDark:"Cambiar a tema oscuro",resizeSidebar:"Cambiar el ancho de la barra de marcadores",pixels:"{n} p\xEDxeles",settingsTitle:"AJUSTES Y DATOS",backToBookmarks:"Volver a los marcadores",backup:"Copia de seguridad",exportJson:"Exportar JSON",importJson:"Importar JSON\u2026",editAsJson:"Editar como JSON",jsonHint:'Edita la lista directamente. Solo "url" es obligatorio; las carpetas se referencian por nombre. Tambi\xE9n sirve un array simple de URLs.',jsonEditorLabel:"Marcadores en JSON",applyReplace:"Aplicar (reemplazar)",merge:"Combinar",reset:"Restablecer",language:"Idioma",languageLabel:"Idioma de la interfaz",languageAuto:"Autom\xE1tico (navegador)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Gestionar hosts de Enterprise",exported:"Exportado: {items}.",fileTooLarge:"Ese archivo es demasiado grande para importarlo.",fileLoaded:"Se carg\xF3 {name}. Rev\xEDsalo y pulsa Aplicar o Combinar.",confirmReplace:"Aplicar este JSON elimina {items}. \xBFContinuar?",merged:"Combinado: {bookmarks}, {folders}.",applied:"Aplicado: {bookmarks}, {folders}.",imported:"Importado: {bookmarks}, {folders}.",confirmReplaceFile:"\xBFReemplazar tu lista actual con el contenido de {name}?",bookmarkOne:"marcador",bookmarkOther:"marcadores",folderOne:"carpeta",folderOther:"carpetas",repositoryOne:"repositorio guardado",repositoryOther:"repositorios guardados",expand:"Expandir {name}",collapse:"Contraer {name}",deleteFolder:"Eliminar la carpeta {name}",renameFolder:"Renombrar la carpeta {name}",promptRenameFolder:"Nombre de la carpeta",errFolderExists:"Ya existe una carpeta con ese nombre",moveFolderUp:"Subir la carpeta {name}",moveFolderDown:"Bajar la carpeta {name}",moveUp:"Subir {name}",moveDown:"Bajar {name}",remove:"Quitar {name}",rename:"Renombrar {name}",folderFor:"Carpeta de {name}",noFolder:"Sin carpeta",emptyNoMatch:"Ning\xFAn repositorio coincide con tu b\xFAsqueda.",emptyNone:"A\xFAn no hay marcadores. Abre un repositorio y gu\xE1rdalo aqu\xED.",promptRename:"Nombre del marcador (d\xE9jalo vac\xEDo para restaurar el original)",promptFolder:"Nombre de la nueva carpeta",bookmarkMoved:"Marcador movido",folderMoved:"Carpeta movida",bookmarkRemoved:"Marcador eliminado",repositorySaved:"Repositorio guardado",repositoryRemoved:"Repositorio eliminado",addFavorite:"A\xF1adir favorito",favorited:"En favoritos",addToFavorites:"A\xF1adir a favoritos",removeFromFavorites:"Quitar de favoritos",optionsTitle:"GitHub Bookmarks \xB7 Hosts de Enterprise",optionsHeading:"Hosts de Enterprise",optionsIntro:"Guarda repositorios de tus dominios aprobados de GitHub Enterprise Server. No hace falta token ni iniciar sesi\xF3n de nuevo.",approvedDomains:"Dominios aprobados",approvedHint:"GitHub.com est\xE1 activado por defecto. Cada host adicional necesita su propio permiso del navegador.",hostnameLabel:"Nombre de host de Enterprise",hostnamePlaceholder:"github.empresa.example",addHost:"A\xF1adir host",removeHost:"Quitar",removeHostLabel:"Quitar {host}",hostsList:"Hosts de Enterprise aprobados",noHosts:"No se ha a\xF1adido ning\xFAn host de Enterprise.",hostRemoved:"{host} quitado",hostAdded:"{host} a\xF1adido. Recarga las p\xE1ginas abiertas de ese host.",hostInvalid:"Introduce un nombre de host HTTPS v\xE1lido, sin ruta ni puerto.",accessDenied:"No se concedi\xF3 el acceso del navegador.",backupIntro:"Exporta tus marcadores y carpetas a un archivo JSON, o importa uno. Combinar conserva tu lista actual; reemplazar la sustituye por el archivo.",importMerge:"Importar y combinar",importReplace:"Importar y reemplazar",optionsFooter:"Tras a\xF1adir un host, recarga las p\xE1ginas de Enterprise que ya est\xE9n abiertas. Tus marcadores se quedan en este dispositivo, en el almacenamiento local de la extensi\xF3n.",errInvalidMessage:"Mensaje no v\xE1lido",errUnauthorized:"Remitente no autorizado",errOrigin:"El origen no coincide con el del repositorio",errHostSettings:"Los ajustes de hosts requieren la p\xE1gina de opciones",errUnavailable:"Extensi\xF3n no disponible",errInvalidRepository:"URL de repositorio no v\xE1lida",errHostname:"Introduce un nombre de host HTTPS v\xE1lido",errPermission:"No se concedi\xF3 el permiso para el host",errInvalidHostname:"Nombre de host no v\xE1lido",errUnexpected:"Error inesperado",importTooLarge:"El JSON es demasiado grande",importInvalidJson:"JSON no v\xE1lido: {detail}",importNeedBookmarks:'Se esperaba un array "bookmarks"',importFoldersArray:'"folders" debe ser un array de nombres',importTooManyBookmarks:"Se pueden importar como m\xE1ximo {max} marcadores",importTooManyFolders:"Se pueden importar como m\xE1ximo {max} carpetas",importFolderName:"{where}: se esperaba el nombre de una carpeta",importNameTooLong:"{where}: el nombre es demasiado largo",importMissingUrl:'{where}: falta "url"',importBadUrl:"{where}: no es una URL de repositorio ({url})"},D={en:de,es:le};function F(a,e,t={}){return D[a][e].replace(/\{(\w+)\}/g,(r,o)=>o in t?String(t[o]):r)}function I(a,e=typeof navigator>"u"?"en":navigator.language){return a==="en"||a==="es"?a:e.toLowerCase().startsWith("es")?"es":"en"}function P(a,e,t){return`${t} ${F(a,`${e}${t===1?"One":"Other"}`)}`}var ce={"Invalid message":"errInvalidMessage","Unauthorized sender":"errUnauthorized","Repository origin mismatch":"errOrigin","Host settings require the options page":"errHostSettings","Extension unavailable":"errUnavailable","Invalid repository URL":"errInvalidRepository","Enter a valid HTTPS hostname":"errHostname","Host permission was not granted":"errPermission","Invalid hostname":"errInvalidHostname","Unexpected error":"errUnexpected"},x=class extends Error{constructor(t,r={}){super(F("en",t,r));this.key=t;this.params=r;this.name="LocalizedError"}key;params};function M(a,e){if(e instanceof x)return F(a,e.key,e.params);let t=e instanceof Error?e.message:String(e),r=ce[t];return r?F(a,r):t}var J=2e6,Q=5e3,O=500;function pe(a,e){let t=new Map(e.map(r=>[r.id,r.name]));return{version:1,folders:[...new Set(e.map(r=>r.name))],bookmarks:a.map(r=>{let o=r.folderId?t.get(r.folderId):void 0;return{url:r.url,...r.label?{label:r.label}:{},...o?{folder:o}:{},addedAt:r.addedAt}})}}function j(a,e){return`${JSON.stringify(pe(a,e),null,2)}
`}function U(a){return typeof a=="string"&&a.trim()?a.trim():void 0}function ee(a,e){let t=U(a&&typeof a=="object"?a.name:a);if(!t)throw new x("importFolderName",{where:e});if(t.length>100)throw new x("importNameTooLong",{where:e});return t}function $(a){if(a.length>J)throw new x("importTooLarge");let e;try{e=JSON.parse(a)}catch(l){throw new x("importInvalidJson",{detail:l instanceof Error?l.message:"parse error"})}let t=e&&typeof e=="object"&&!Array.isArray(e)?e:null,r=Array.isArray(e)?e:t?.bookmarks,o=t?.folders??[];if(!Array.isArray(r))throw new x("importNeedBookmarks");if(!Array.isArray(o))throw new x("importFoldersArray");if(r.length>Q)throw new x("importTooManyBookmarks",{max:Q});if(o.length>O)throw new x("importTooManyFolders",{max:O});let n=new Set;o.forEach((l,h)=>n.add(ee(l,`folders[${h}]`)));let i=new Set,s=[];if(r.forEach((l,h)=>{let g=`bookmarks[${h}]`,u=l&&typeof l=="object"&&!Array.isArray(l)?l:{url:l},f=U(u.url);if(!f)throw new x("importMissingUrl",{where:g});let m=N(f);if(!m)throw new x("importBadUrl",{where:g,url:f});if(i.has(m.id))return;i.add(m.id);let p=U(u.label)?.slice(0,100),b=u.folder,d=b==null||typeof b=="string"&&!b.trim()?void 0:ee(b,`${g}.folder`);d&&n.add(d),s.push({repo:m,...p?{label:p}:{},...d?{folder:d}:{},...typeof u.addedAt=="number"&&Number.isFinite(u.addedAt)&&u.addedAt>=0?{addedAt:u.addedAt}:{}})}),n.size>O)throw new x("importTooManyFolders",{max:O});return{folders:[...n],bookmarks:s}}async function q(){let a=await chrome.storage.local.get(["bookmarks","settings","hosts","folders"]);return{bookmarks:Z(a.bookmarks),folders:W(a.folders),settings:_(a.settings),hosts:Array.isArray(a.hosts)?a.hosts.filter(e=>typeof e=="string"):[]}}var Ae=Promise.resolve();async function w(a){let e=await chrome.runtime.sendMessage(a);if(!e?.ok)throw e?.errorKey&&e.errorKey in D.en?new x(e.errorKey,e.errorParams):new Error(e?.error??"Extension unavailable");return e.data}var te={bookmark:"M5 3.5A1.5 1.5 0 0 1 6.5 2h5A1.5 1.5 0 0 1 13 3.5V15l-4-2.8L5 15V3.5Z",close:"M4 4l8 8m0-8-8 8",search:"M11.5 11.5 15 15M13 7.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z",pin:"M5 2h6l-1 4 2 2v1H4V8l2-2-1-4ZM8 9v5",chevron:"m5 3 5 5-5 5",settings:"M2 4h7m3 0h2M2 12h2m3 0h7M9 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM4 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z",sun:"M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",edit:"M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z",trash:"M3 4h9m-7-2h5m1 2-.5 10h-6L4 4m2 2v6m3-6v6",up:"m3 10 4.5-5L12 10",down:"m3 5 4.5 5L12 5",grip:"M5 4h.01M10 4h.01M5 8h.01M10 8h.01M5 12h.01M10 12h.01",plus:"M8 2v12M2 8h12",folder:"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z","folder-plus":"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7ZM8 6.9v3.6M6.2 8.7h3.6",download:"M8 2v8m-3-3 3 3 3-3M3 13h10",upload:"M8 10V2M5 5l3-3 3 3M3 13h10","arrow-left":"M13 8H3m4-4L3 8l4 4","arrow-right":"M3 8h10m-4-4 4 4-4 4"};function A(a,e=16){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 16 16"),t.setAttribute("width",String(e)),t.setAttribute("height",String(e)),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.6"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");let r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",te[a]??te.bookmark??""),t.append(r),t}function re(a,e){a.querySelector("svg")?.replaceWith(A(e))}function y(a,e,t="icon-button"){let r=document.createElement("button");return r.type="button",r.className=t,r.setAttribute("aria-label",a),r.title=a,r.append(A(e)),r}function oe(a,e,t){let r=URL.createObjectURL(new Blob([t],{type:"application/json"})),o=document.createElement("a");o.href=r,o.download=e,o.hidden=!0,a.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}function ae(a){return new Promise(e=>{let t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.hidden=!0;let r=o=>{t.remove(),e(o)};t.addEventListener("change",()=>r(t.files?.[0]??null)),t.addEventListener("cancel",()=>r(null)),a.append(t),t.click()})}var ne=`:host {
  --bg: #ffffff;
  --panel-bg: #ffffff;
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
  --bg: #010409;
  --panel-bg: #010409;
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
  background: var(--panel-bg);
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
  background: var(--panel-bg);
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
  white-space: nowrap;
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
  position: relative;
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
  position: absolute;
  top: 50%;
  right: 6px;
  translate: 0 -50%;
  z-index: 1;
  padding: 3px 4px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--panel-bg);
  box-shadow: 0 2px 10px #0003;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.12s;
}
:host([data-side="left"]) .row-actions {
  right: 6px;
}
.bookmark-row:hover .row-actions,
.bookmark-row:focus-within .row-actions,
.folder-header:hover .row-actions,
.folder-header:focus-within .row-actions {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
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
.folder {
  position: relative;
}
.folder-header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 8px;
}
.folder-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.folder.dragging {
  opacity: 0.45;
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
.language-select {
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--subtle);
  color: var(--text);
  font-size: 12px;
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
.section-header .icon-button svg {
  width: 18px;
  height: 18px;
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
`;var z=class{host;root;panel;handle;list;search;searchBox;favorites;settingsView;settingsToggle;editor;editorStatus;editorDirty=!1;lang="en";bindings=[];languageSelect;panelTitle;count;addCurrent;pin;status;settings;bookmarks=[];folders=[];collapsed=new Set;current=null;themeObserver;colorScheme=matchMedia("(prefers-color-scheme: dark)");resizeCleanup=null;oldPadding={left:"",right:""};tr(e,t){return F(this.lang,e,t)}bind(e){this.bindings.push(e),e()}label(e,t,r="text"){this.bind(()=>{let o=this.tr(t);r==="text"&&(e.textContent=o),(r==="label"||r==="both")&&e.setAttribute("aria-label",o),(r==="title"||r==="both")&&(e.title=o),r==="placeholder"&&(e.placeholder=o)})}applyLanguage(){let e=I(this.settings.language);if(!(e===this.lang&&this.bindings.length)){this.lang=e,document.documentElement.dataset.ghbLang=e,this.host.lang=e;for(let t of this.bindings)t();this.list&&(this.renderList(),this.renderSettings())}}constructor(e){this.settings=e.settings,this.lang=I(e.settings.language),this.bookmarks=e.bookmarks,this.folders=e.folders,this.host=document.createElement("gh-bookmarks"),this.root=this.host.attachShadow({mode:"closed"});let t=document.createElement("style");t.textContent=ne,this.root.append(t),this.handle=y("","bookmark","edge-handle"),this.label(this.handle,"openBookmarks","both"),this.handle.addEventListener("click",()=>{this.setSettings({open:!0},!0)}),this.handle.addEventListener("pointerdown",S=>this.startHandleDrag(S)),this.root.append(this.handle),this.panel=document.createElement("aside"),this.panel.className="panel",this.label(this.panel,"panelLabel","label"),this.panel.id="bookmarks-panel",this.root.append(this.panel);let r=document.createElement("header");r.className="panel-header";let o=document.createElement("div");o.className="brand";let n=document.createElement("span");n.className="brand-mark",n.append(A("bookmark",18));let i=document.createElement("div");i.className="brand-text";let s=document.createElement("span");s.className="eyebrow",this.label(s,"eyebrow");let l=document.createElement("strong");this.panelTitle=l,this.label(l,"title"),i.append(s,l),o.append(n,i);let h=document.createElement("div");h.className="header-actions",this.pin=y("","pin"),this.pin.addEventListener("click",()=>{this.setSettings({pinned:!this.settings.pinned})});let g=y("","arrow-left");g.classList.add("side-toggle"),g.addEventListener("click",()=>{this.setSettings({side:this.settings.side==="left"?"right":"left"})});let u=y("","close");this.label(u,"closeSidebar","both"),u.addEventListener("click",()=>{this.setSettings({open:!1},!0)}),h.append(this.pin,g,u),r.append(o,h),this.panel.append(r),this.searchBox=document.createElement("label"),this.searchBox.className="search",this.searchBox.append(A("search")),this.search=document.createElement("input"),this.search.type="search",this.label(this.search,"searchPlaceholder","placeholder"),this.label(this.search,"searchLabel","label"),this.search.addEventListener("input",()=>this.filter()),this.searchBox.append(this.search),this.panel.append(this.searchBox);let f=document.createElement("section");f.className="favorites",this.favorites=f;let m=document.createElement("div");m.className="section-header";let p=document.createElement("h2");this.label(p,"savedRepositories"),this.count=document.createElement("span"),this.count.className="count",m.append(p,this.count);let b=y("","folder-plus");b.classList.add("push-end"),this.label(b,"createFolder","both"),b.addEventListener("click",()=>{this.createFolder()}),m.append(b),this.list=document.createElement("ul"),this.list.className="bookmark-list",f.append(m,this.list),this.panel.append(f),this.settingsView=document.createElement("section"),this.settingsView.className="settings-view",this.settingsView.hidden=!0,this.editor=document.createElement("textarea"),this.editorStatus=document.createElement("p"),this.languageSelect=document.createElement("select"),this.buildSettingsView(),this.panel.append(this.settingsView);let d=document.createElement("footer");this.addCurrent=document.createElement("button"),this.addCurrent.type="button",this.addCurrent.className="add-current";let v=document.createElement("span");this.label(v,"addCurrent"),this.addCurrent.append(A("plus"),v),this.addCurrent.addEventListener("click",()=>{this.toggleCurrent()}),this.settingsToggle=y("","settings"),this.label(this.settingsToggle,"settingsAndData","both"),this.settingsToggle.addEventListener("click",()=>this.showSettings(this.settingsView.hidden));let L=y("","sun");this.label(L,"changeTheme","label"),L.addEventListener("click",()=>{this.setSettings({theme:this.host.dataset.theme==="dark"?"light":"dark"})}),L.dataset.action="theme",d.append(this.addCurrent,L,this.settingsToggle),this.panel.append(d);let T=document.createElement("div");T.className="resize",T.setAttribute("role","separator"),this.label(T,"resizeSidebar","label"),T.setAttribute("aria-orientation","vertical"),T.setAttribute("aria-valuemin","260"),T.setAttribute("aria-valuemax","520"),T.tabIndex=0,T.addEventListener("pointerdown",S=>this.startResize(S,T)),T.addEventListener("keydown",S=>{if(S.key!=="ArrowLeft"&&S.key!=="ArrowRight")return;S.preventDefault();let R=this.settings.side==="right"?-1:1;this.setSettings({width:this.settings.width+(S.key==="ArrowRight"?R:-R)*16})}),this.panel.append(T);for(let S of["keydown","keyup","keypress"])this.root.addEventListener(S,R=>R.stopPropagation());this.status=document.createElement("div"),this.status.className="sr-only",this.status.setAttribute("role","status"),this.status.setAttribute("aria-live","polite"),this.root.append(this.status),this.oldPadding={left:document.documentElement.style.paddingLeft,right:document.documentElement.style.paddingRight},document.body.append(this.host),this.themeObserver=new MutationObserver(()=>this.syncTheme()),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","data-dark-theme","class","style"]}),this.colorScheme.addEventListener("change",this.syncTheme),this.syncTheme(),this.render()}setCurrent(e){this.current?.id!==e?.id&&(this.current=e,this.render())}setState(e){let t=JSON.stringify(this.bookmarks)!==JSON.stringify(e.bookmarks),r=JSON.stringify(this.folders)!==JSON.stringify(e.folders);this.bookmarks=e.bookmarks,this.folders=e.folders,this.settings=e.settings,(t||r)&&(this.renderList(),!this.settingsView.hidden&&!this.editorDirty&&this.loadEditor(!0)),this.renderSettings(),this.renderFooter()}announce(e){this.status.textContent=e}syncTheme=()=>{let e=document.documentElement,t=e.getAttribute("data-color-mode"),r=t==="dark"||t==="auto"&&this.colorScheme.matches||!t&&(e.getAttribute("data-dark-theme")!==null||getComputedStyle(e).colorScheme.includes("dark"));this.host.dataset.theme=this.settings.theme==="auto"?r?"dark":"light":this.settings.theme};async setSettings(e,t=!1){this.settings={...this.settings,...e},this.renderSettings(),t&&(this.settings.open?this.search:this.handle).focus();try{await w({type:"settings",patch:e})}catch(r){this.announce(M(this.lang,r))}}buildSettingsView(){let e=document.createElement("div");e.className="section-header";let t=document.createElement("h2");this.label(t,"settingsTitle");let r=y("","bookmark");r.classList.add("push-end"),this.label(r,"backToBookmarks","both"),r.addEventListener("click",()=>this.showSettings(!1)),e.append(t,r);let o=document.createElement("div");o.className="settings-body";let n=d=>{let v=document.createElement("h3");return this.label(v,d),v},i=document.createElement("div");i.className="button-row";let s=this.textButton("exportJson","download");s.addEventListener("click",()=>this.exportJson());let l=this.textButton("importJson","upload");l.addEventListener("click",()=>{this.importFile()}),i.append(s,l);let h=document.createElement("p");h.className="hint",this.label(h,"jsonHint"),this.editor.className="json-editor",this.editor.spellcheck=!1,this.editor.rows=14,this.editor.wrap="off",this.label(this.editor,"jsonEditorLabel","label"),this.editor.addEventListener("input",()=>{this.editorDirty=!0,this.setEditorStatus("")});let g=document.createElement("div");g.className="button-row";let u=this.textButton("applyReplace");u.classList.add("primary"),u.addEventListener("click",()=>{this.applyEditor("replace")});let f=this.textButton("merge");f.addEventListener("click",()=>{this.applyEditor("merge")});let m=this.textButton("reset");m.addEventListener("click",()=>this.loadEditor()),g.append(u,f,m),this.editorStatus.className="form-status",this.editorStatus.setAttribute("role","status");let p=[["auto","languageAuto"],["en","languageEn"],["es","languageEs"]];for(let[d]of p)this.languageSelect.append(new Option("",d));this.languageSelect.className="language-select",this.label(this.languageSelect,"languageLabel","label"),this.bind(()=>{p.forEach(([,d],v)=>{let L=this.languageSelect.options[v];L&&(L.textContent=this.tr(d))})}),this.languageSelect.addEventListener("change",()=>{this.setSettings({language:this.languageSelect.value})});let b=this.textButton("manageHosts","settings");b.addEventListener("click",()=>{w({type:"open-options"}).catch(d=>this.setEditorStatus(M(this.lang,d),!0))}),o.append(n("backup"),i,n("editAsJson"),h,this.editor,g,this.editorStatus,n("language"),this.languageSelect,n("githubEnterprise"),b),this.settingsView.append(e,o)}textButton(e,t){let r=document.createElement("button");r.type="button",r.className="text-button",t&&r.append(A(t,14));let o=document.createElement("span");return this.label(o,e),r.append(o),r}showSettings(e){this.settingsView.hidden=!e,this.favorites.hidden=e,this.searchBox.hidden=e,this.settingsToggle.setAttribute("aria-pressed",String(e)),e&&(this.loadEditor(),this.editor.focus())}loadEditor(e=!1){this.editor.value=j(this.bookmarks,this.folders),this.editorDirty=!1,e||this.setEditorStatus("")}setEditorStatus(e,t=!1){this.editorStatus.textContent=e,t?this.editorStatus.dataset.state="error":delete this.editorStatus.dataset.state}exportJson(){let e=new Date().toISOString().slice(0,10);oe(this.root,`github-bookmarks-${e}.json`,j(this.bookmarks,this.folders)),this.setEditorStatus(this.tr("exported",{items:P(this.lang,"bookmark",this.bookmarks.length)}))}async importFile(){let e=await ae(this.root);if(e){if(e.size>J*2){this.setEditorStatus(this.tr("fileTooLarge"),!0);return}try{this.editor.value=await e.text(),this.editorDirty=!0,this.setEditorStatus(this.tr("fileLoaded",{name:e.name}))}catch(t){this.setEditorStatus(M(this.lang,t),!0)}}}async applyEditor(e){try{let t=$(this.editor.value),r=this.bookmarks.filter(n=>!t.bookmarks.some(i=>i.repo.id===n.id)).length;if(e==="replace"&&r>0&&!confirm(this.tr("confirmReplace",{items:P(this.lang,"repository",r)})))return;let o=await w({type:"import",json:this.editor.value,mode:e});this.loadEditor(!0),this.setEditorStatus(this.tr(e==="merge"?"merged":"applied",{bookmarks:P(this.lang,"bookmark",o.bookmarks),folders:P(this.lang,"folder",o.folders)}))}catch(t){this.setEditorStatus(M(this.lang,t),!0)}}render(){this.renderList(),this.renderSettings(),this.renderFooter()}renderSettings(){this.host.dataset.open=String(this.settings.open),this.host.dataset.side=this.settings.side,this.host.style.setProperty("--panel-width",`${this.settings.width}px`),this.host.style.setProperty("--handle-ratio",String(this.settings.handleY/100)),this.syncTheme(),this.applyLanguage(),this.languageSelect.value=this.settings.language;let e=this.root.querySelector('[data-action="theme"]');if(e){let n=this.host.dataset.theme==="dark"?"light":"dark";e.title=this.tr(n==="dark"?"themeToDark":"themeToLight"),e.setAttribute("aria-pressed",String(this.host.dataset.theme==="dark"))}let t=this.root.querySelector(".resize");t?.setAttribute("aria-valuenow",String(this.settings.width)),t?.setAttribute("aria-valuetext",this.tr("pixels",{n:this.settings.width})),this.handle.setAttribute("aria-expanded",String(this.settings.open)),this.handle.setAttribute("aria-controls",this.panel.id),this.panel.setAttribute("aria-hidden",String(!this.settings.open)),this.panel.inert=!this.settings.open,this.pin.setAttribute("aria-pressed",String(this.settings.pinned));let r=this.tr(this.settings.pinned?"unpinSidebar":"pinSidebar");this.pin.setAttribute("aria-label",r),this.pin.title=r;let o=this.root.querySelector(".side-toggle");if(o){let n=this.settings.side==="left"?"right":"left",i=this.tr(n==="left"?"moveSidebarLeft":"moveSidebarRight");o.setAttribute("aria-label",i),o.title=i,o.dataset.target!==n&&(o.dataset.target=n,re(o,`arrow-${n}`))}document.documentElement.style.paddingLeft=this.settings.open&&this.settings.pinned&&this.settings.side==="left"?`${this.settings.width}px`:this.oldPadding.left,document.documentElement.style.paddingRight=this.settings.open&&this.settings.pinned&&this.settings.side==="right"?`${this.settings.width}px`:this.oldPadding.right}renderFooter(){this.addCurrent.hidden=!this.current||this.bookmarks.some(e=>e.id===this.current?.id)}filter(){this.renderList()}renderList(){let e=this.root.activeElement,t=e?.closest("[data-id]")?.getAttribute("data-id"),r=e?.dataset.action;this.list.replaceChildren(),this.count.textContent=String(this.bookmarks.length);let o=X(this.bookmarks,this.search.value);for(let i of this.folders)this.list.append(this.folderGroup(i,o));for(let i of o.filter(s=>!s.folderId||!this.folders.some(l=>l.id===s.folderId)))this.list.append(this.row(i));let n=document.createElement("li");n.className="empty",n.textContent=this.bookmarks.length?this.tr("emptyNoMatch"):this.tr("emptyNone"),n.hidden=o.length>0,this.list.append(n),t&&r&&this.list.querySelector(`[data-id="${CSS.escape(t)}"] [data-action="${r}"]`)?.focus()}folderGroup(e,t){let r=document.createElement("li");r.className="folder",r.dataset.id=`folder:${e.id}`,r.draggable=!0;let o=document.createElement("div");o.className="folder-header";let n=document.createElement("span");n.className="grip",n.append(A("grip"));let i=this.collapsed.has(e.id),s=y(this.tr(i?"expand":"collapse",{name:e.name}),"chevron");s.classList.add("folder-toggle"),s.dataset.action="toggle",s.setAttribute("aria-expanded",String(!i));let l=document.createElement("span");l.className="folder-name",l.textContent=e.name,s.append(l),s.addEventListener("click",()=>{this.collapsed.delete(e.id)||this.collapsed.add(e.id),this.renderList()});let h=document.createElement("div");h.className="row-actions";let g=y(this.tr("moveFolderUp",{name:e.name}),"up");g.dataset.action="up",g.addEventListener("click",()=>{this.moveFolderBy(e.id,-1)});let u=y(this.tr("moveFolderDown",{name:e.name}),"down");u.dataset.action="down",u.addEventListener("click",()=>{this.moveFolderBy(e.id,1)});let f=y(this.tr("deleteFolder",{name:e.name}),"trash");f.dataset.action="remove",f.addEventListener("click",()=>{w({type:"remove-folder",id:e.id})});let m=y(this.tr("renameFolder",{name:e.name}),"edit");m.dataset.action="rename",m.addEventListener("click",()=>{this.renameFolder(e)}),h.append(m,g,u,f),o.append(n,s,h);let p=document.createElement("ul");if(p.className="folder-items",!i||this.search.value)for(let d of t.filter(v=>v.folderId===e.id))p.append(this.row(d));let b=d=>{let v=d.dataTransfer?.getData("text/plain")??"";return v.startsWith("folder:")?v.slice(7):null};return r.addEventListener("dragstart",d=>{d.target===r&&(d.dataTransfer?.setData("text/plain",`folder:${e.id}`),d.dataTransfer&&(d.dataTransfer.effectAllowed="move"),r.classList.add("dragging"))}),r.addEventListener("dragend",()=>r.classList.remove("dragging")),r.addEventListener("dragover",d=>{d.preventDefault(),r.classList.add("drop-target")}),r.addEventListener("dragleave",d=>{r.contains(d.relatedTarget)||r.classList.remove("drop-target")}),r.addEventListener("drop",d=>{d.preventDefault(),r.classList.remove("drop-target");let v=b(d);if(v){v!==e.id&&this.reorderFolders(v,e.id);return}let L=d.dataTransfer?.getData("text/plain");L&&w({type:"move-folder",id:L,folderId:e.id})}),r.append(o,p),r}row(e){let t=document.createElement("li");t.className="bookmark-row",t.dataset.id=e.id,e.id===this.current?.id&&(t.dataset.active="true"),t.draggable=!0,t.addEventListener("dragstart",p=>{p.stopPropagation(),p.dataTransfer?.setData("text/plain",e.id),p.dataTransfer&&(p.dataTransfer.effectAllowed="move"),t.classList.add("dragging")}),t.addEventListener("dragend",()=>t.classList.remove("dragging")),t.addEventListener("dragover",p=>{p.dataTransfer?.types.includes("text/plain")&&t.classList.add("drop-target"),p.preventDefault()}),t.addEventListener("dragleave",()=>t.classList.remove("drop-target")),t.addEventListener("drop",p=>{t.classList.remove("drop-target");let b=p.dataTransfer?.getData("text/plain");!b||b.startsWith("folder:")||(p.preventDefault(),p.stopPropagation(),this.reorder(b,e.id))});let r=document.createElement("span");r.className="grip",r.append(A("grip"));let o=document.createElement("a");o.href=e.url,o.className="repo-link",o.dataset.action="link";let n=document.createElement("strong");n.textContent=e.label||`${e.owner} / ${e.name}`,n.title=n.textContent;let i=document.createElement("small");i.textContent=new URL(e.origin).hostname,o.append(n,i);let s=document.createElement("div");s.className="row-actions";let l=e.label||e.name,h=y(this.tr("moveUp",{name:e.name}),"up");h.dataset.action="up",h.addEventListener("click",()=>{this.moveBy(e.id,-1)});let g=y(this.tr("moveDown",{name:e.name}),"down");g.dataset.action="down",g.addEventListener("click",()=>{this.moveBy(e.id,1)});let u=y(this.tr("remove",{name:e.name}),"trash");u.dataset.action="remove",u.addEventListener("click",()=>{this.remove(e.id)});let f=y(this.tr("rename",{name:e.name}),"edit");f.dataset.action="rename",f.addEventListener("click",()=>{this.rename(e)});let m=document.createElement("select");m.setAttribute("aria-label",this.tr("folderFor",{name:l})),m.append(new Option(this.tr("noFolder"),""));for(let p of this.folders)m.append(new Option(p.name,p.id));return m.value=e.folderId??"",m.addEventListener("change",()=>{w({type:"move-folder",id:e.id,folderId:m.value||null})}),s.append(m,f,h,g,u),t.append(r,o,s),t}async reorder(e,t){try{await w({type:"reorder",id:e,targetId:t}),this.announce(this.tr("bookmarkMoved"))}catch(r){this.announce(M(this.lang,r))}}async reorderFolders(e,t){try{await w({type:"reorder-folder",id:e,targetId:t}),this.announce(this.tr("folderMoved"))}catch(r){this.announce(M(this.lang,r))}}async moveFolderBy(e,t){let r=this.folders.findIndex(n=>n.id===e),o=this.folders[r+t];o&&await this.reorderFolders(e,o.id)}async moveBy(e,t){let r=this.bookmarks.findIndex(n=>n.id===e),o=this.bookmarks[r+t];o&&await this.reorder(e,o.id)}async remove(e){try{await w({type:"remove",id:e}),this.announce(this.tr("bookmarkRemoved"))}catch(t){this.announce(M(this.lang,t))}}async toggleCurrent(){if(this.current)try{await w({type:"toggle",url:this.current.url}),this.announce(this.tr("repositorySaved"))}catch(e){this.announce(M(this.lang,e))}}async rename(e){let t=prompt(this.tr("promptRename"),e.label??`${e.owner} / ${e.name}`);t!==null&&await w({type:"rename",id:e.id,label:t})}async renameFolder(e){let t=prompt(this.tr("promptRenameFolder"),e.name);if(!(t===null||!t.trim()||t.trim()===e.name))try{await w({type:"rename-folder",id:e.id,name:t.trim().slice(0,100)})}catch(r){alert(M(this.lang,r))}}async createFolder(){let e=prompt(this.tr("promptFolder"));e?.trim()&&await w({type:"add-folder",name:e.trim().slice(0,100)})}startHandleDrag(e){if(e.button!==0)return;let t=e.clientX,r=e.clientY,o=!1;this.handle.setPointerCapture(e.pointerId);let n=s=>{if(Math.abs(s.clientY-r)+Math.abs(s.clientX-t)>6&&(o=!0),!o)return;let l=(s.clientY-36)/Math.max(1,innerHeight-72);this.settings.handleY=Math.max(0,Math.min(1,l))*100,this.settings.side=s.clientX<innerWidth/2?"left":"right",this.renderSettings()},i=()=>{if(this.handle.removeEventListener("pointermove",n),this.handle.removeEventListener("pointerup",i),this.handle.removeEventListener("pointercancel",i),o){let s=l=>l.stopImmediatePropagation();this.handle.addEventListener("click",s,{capture:!0}),window.setTimeout(()=>this.handle.removeEventListener("click",s,!0),0),this.setSettings({handleY:this.settings.handleY,side:this.settings.side})}};this.handle.addEventListener("pointermove",n),this.handle.addEventListener("pointerup",i),this.handle.addEventListener("pointercancel",i)}startResize(e,t){if(e.button!==0)return;e.preventDefault(),t.setPointerCapture(e.pointerId);let r=e.clientX,o=this.settings.width,n=s=>{let l=this.settings.side==="right"?-1:1;this.settings.width=Math.max(260,Math.min(520,o+(s.clientX-r)*l)),this.renderSettings()},i=()=>{t.removeEventListener("pointermove",n),t.removeEventListener("pointerup",i),t.removeEventListener("pointercancel",i),this.setSettings({width:this.settings.width})};t.addEventListener("pointermove",n),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),this.resizeCleanup=i}destroy(){this.resizeCleanup?.(),this.themeObserver.disconnect(),this.colorScheme.removeEventListener("change",this.syncTheme),document.documentElement.style.paddingLeft=this.oldPadding.left,document.documentElement.style.paddingRight=this.oldPadding.right,this.host.remove()}};var ie=`.ghb-action-wrap {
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
`;var ue=['[data-testid="repo-header-actions"]',"ul.pagehead-actions",".pagehead-actions"],ge=["#repository-container-header ul",'[data-testid="repository-container-header"] .d-flex',"#repository-container-header",'[data-testid="repository-container-header"]',"#repo-title-component"];document.querySelector("gh-bookmarks")||fe();async function fe(){let a;try{a=await w({type:"state"})}catch{return}if(document.querySelector("gh-bookmarks"))return;let e=new z(a),t=document.createElement("style");t.dataset.ghb="button",t.textContent=ie,document.head.append(t);let r=null,o=null,n=null,i="",s=0,l=!1,h=0;function g(){return location.pathname.split("/").filter(Boolean).length===2}function u(){let c=N(location.href);return c&&G(document,c)?c:null}function f(c){for(let E of c){let k=Array.from(document.querySelectorAll(E)).find(B=>B.getClientRects().length>0);if(k)return k}return null}function m(){let c=f(ue);if(c||!g())return c;let E=f(ge);if(E)return E;let k=Array.from(document.querySelectorAll("header h1, .repohead h1, .pagehead h1, h1")).find(B=>B.textContent?.toLocaleLowerCase().includes(r?.name.toLocaleLowerCase()??"\0"));return k?.closest("header, .repohead, .pagehead")??k?.parentElement??(l?document.body:null)}function p(){return!!n?.isConnected&&!!o?.isConnected&&n.parentElement===m()}let b=()=>I(a.settings.language),d=c=>F(b(),c);function v(){if(!o||!r)return;let c=a.bookmarks.some(k=>k.id===r?.id);o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",d(c?"removeFromFavorites":"addToFavorites")),o.title=d(c?"removeFromFavorites":"addToFavorites");let E=o.querySelector(".ghb-label");E&&(E.textContent=d(c?"favorited":"addFavorite")),o.classList.toggle("ghb-saved",c)}function L(){n?.remove(),n=null,o=null}function T(){let c=r?m():null;if(!c){L();return}if(n?.isConnected&&n.parentElement===c){v();return}L();let E=c.tagName==="UL";n=document.createElement(E?"li":"span"),n.className=c===document.body?"ghb-action-wrap ghb-floating":"ghb-action-wrap",o=document.createElement("button"),o.type="button",o.className="ghb-action",o.append(A("bookmark"),Object.assign(document.createElement("span"),{className:"ghb-label"})),o.addEventListener("click",async k=>{if(k.preventDefault(),k.stopPropagation(),!r)return;let B=r,V=a.bookmarks.some(C=>C.id===B.id);a.bookmarks=V?a.bookmarks.filter(C=>C.id!==B.id):[{...B,addedAt:Date.now()},...a.bookmarks],v(),e.setState(a),e.announce(d(V?"repositoryRemoved":"repositorySaved"));try{await w({type:"toggle",url:B.url})}catch(C){a=await q(),e.setState(a),v(),e.announce(M(b(),C))}}),n.append(o),c.append(n),v()}function S(){let c=location.href,E=u(),k=c!==i||r?.id!==E?.id;i=c,r=E,k&&e.setCurrent(E),k&&(l=!1,window.clearTimeout(h),h=0),(k||r&&!p())&&T(),r&&g()&&!p()&&!l&&!h&&(h=window.setTimeout(()=>{h=0,l=!0,S()},2500))}function R(){s||(s=window.setTimeout(()=>{s=0,S()},90))}S();let K=new MutationObserver(R);K.observe(document.body,{childList:!0,subtree:!0});for(let c of["turbo:load","turbo:render","soft-nav:end","pjax:end","popstate"])window.addEventListener(c,R);chrome.storage.onChanged.addListener((c,E)=>{E!=="local"||!["bookmarks","settings","hosts","folders"].some(k=>k in c)||q().then(k=>{a=k,e.setState(a),v()})}),window.addEventListener("pageshow",c=>{c.persisted&&R()}),window.addEventListener("pagehide",c=>{c.persisted||(K.disconnect(),window.clearTimeout(s),window.clearTimeout(h),e.destroy(),L(),t.remove())})}})();
