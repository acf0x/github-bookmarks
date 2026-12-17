const chrome = globalThis.browser ?? globalThis.chrome;
"use strict";(()=>{var Ee=[{hex:"#f6f8fa",tone:"light",key:"bgLightDefault"},{hex:"#03060a",tone:"dark",key:"bgDarkDefault"},{hex:"#161a22",tone:"dark",key:"bgSoftDark"}],Ce="#f6f8fa",Se="#161a22";function le(n){return typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n.trim())?n.trim().toLowerCase():null}function Ae(n){return[1,3,5].map(e=>parseInt(n.slice(e,e+2),16))}function We(n){return`#${n.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`}function se(n,e,t){return We(Ae(n).map(o=>o+(e-o)*t))}function Te(n){let[e,t,o]=Ae(n);return(e*299+t*587+o*114)/255e3<.5?"dark":"light"}function He(n,e){return e==="dark"?{bg:n,subtle:se(n,255,.04),hover:se(n,255,.09)}:{bg:n,subtle:"#ffffff",hover:se(n,0,.05)}}var Be=["folders","cloud","security","code","data","work","misc","platforms","languages","apps"],J={folder:{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'},"folder-open":{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'},"folder-git-2":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/></g>'},"folder-code":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 10.5L8 13l2 2.5m4-5l2 2.5l-2 2.5"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></g>'},"folder-cog":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3m-7.695 8.23l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383"/><circle cx="18" cy="18" r="3"/></g>'},"folder-lock":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="5" x="14" y="17" rx="1"/><path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"/><path d="M20 17v-2a2 2 0 1 0-4 0v2"/></g>'},"folder-heart":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417"/><path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"/></g>'},"folder-archive":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="15" cy="19" r="2"/><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1m5.9-9v-1m0 7v-2"/></g>'},archive:{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4"/></g>'},"file-text":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8"/></g>'},"book-open":{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v16m8.001-2A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2z"/>'},notebook:{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 6h4m-4 4h4m-4 4h4m-4 4h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/></g>'},cloud:{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>'},"cloud-cog":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10.852 19.772l-.383.924m2.679-6.468l.383-.923m-.383 6.467a3 3 0 1 0-2.296-5.544l-.383-.923"/><path d="m13.53 20.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383"/><path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2m-10.772-.348l-.923-.383m.923 2.679l-.923.383"/></g>'},"cloud-upload":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17l4-4l4 4"/></g>'},server:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><path d="M6 6h.01M6 18h.01"/></g>'},"server-cog":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10.852 14.772l-.383.923m2.679-.923a3 3 0 1 0-2.296-5.544l-.383-.923m2.679.923l.383-.923"/><path d="m13.53 15.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383"/><path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5m-15 4H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5M6 18h.01M6 6h.01m3.218 4.852l-.923-.383m.923 2.679l-.923.383"/></g>'},database:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>'},"hard-drive":{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 16h.01m-7.798-4.423a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zm19.734.436H2.054M6 16h.01"/>'},network:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="6" height="6" x="16" y="16" rx="1"/><rect width="6" height="6" x="2" y="16" rx="1"/><rect width="6" height="6" x="9" y="2" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3m-7-4V8"/></g>'},globe:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20"/></g>'},router:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6m4.01 0H10m5-8v4m2.84-6.83a4 4 0 0 0-5.66 0m8.48-2.83a8 8 0 0 0-11.31 0"/></g>'},wifi:{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0m-10.5 3.57a5 5 0 0 1 7 0"/>'},container:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/><path d="M10 21.9V14L2.1 9.1M10 14l11.9-6.9M14 19.8v-8.1m4 5.8V9.4"/></g>'},boxes:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3m-5 3v5.17m5-8.17V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zm5 3l-5-3m5 3l4.74-2.85M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3l5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8"/></g>'},package:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12"/><path d="M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15"/></g>'},layers:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></g>'},cpu:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"/><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="8" height="8" x="8" y="8" rx="1"/></g>'},microchip:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12h4m-4 5h4M10 7h4m4 5h2m-2 6h2M18 6h2M4 12h2m-2 6h2M4 6h2"/><rect width="12" height="20" x="6" y="2" rx="2"/></g>'},shield:{group:"security",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'},"shield-check":{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12l2 2l4-4"/></g>'},lock:{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></g>'},"key-round":{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></g>'},bug:{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v-9m2-4a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4zm.12-3.12L16 2"/><path d="M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13"/></g>'},"git-branch":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/></g>'},"git-merge":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></g>'},"git-pull-request":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/></g>'},github:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></g>'},terminal:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19h8M4 17l6-6l-6-6"/>'},code:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16 18l6-6l-6-6M8 6l-6 6l6 6"/>'},braces:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1m8 0h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'},workflow:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></g>'},rocket:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/></g>'},zap:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>'},wrench:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>'},hammer:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m15 12l-9.373 9.373a1 1 0 0 1-3.001-3L12 9m6 6l4-4"/><path d="m21.5 11.5l-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></g>'},settings:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></g>'},"flask-conical":{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7"/>'},"test-tube":{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2m-1 0h7m-1 14h-5"/>'},bot:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2m16 0h2m-7-1v2m-6-2v2"/></g>'},brain:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.707-6.706A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294"/><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.465"/><path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.465"/><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/></g>'},sparkles:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/></g>'},puzzle:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.39 4.39a1 1 0 0 0 1.68-.474a2.5 2.5 0 1 1 3.014 3.015a1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474a2.5 2.5 0 1 0-3.014 3.015a1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474a2.5 2.5 0 1 1-3.014-3.015a1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474a2.5 2.5 0 1 0 3.014-3.015a1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>'},plug:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22v-5m3-9V2m2 6a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2"/>'},"chart-bar":{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v16a2 2 0 0 0 2 2h16M7 16h8m-8-5h12M7 6h3"/>'},"chart-line":{group:"data",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9l-5 5l-4-4l-3 3"/></g>'},"chart-pie":{group:"data",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></g>'},activity:{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>'},gauge:{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 14l4-4M3.34 19a10 10 0 1 1 17.32 0"/>'},"building-2":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12h4m-4-4h4m0 13v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></g>'},factory:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zm5-3h.01"/>'},landmark:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 18v-7m1.119-8.795a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM14 18v-7m4 7v-7M3 22h18M6 18v-7"/>'},store:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5m8.774-10.69a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.451 0a1.12 1.12 0 0 0-1.548 0a2.5 2.5 0 0 1-3.452 0a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/></g>'},briefcase:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></g>'},users:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></g>'},user:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>'},mail:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></g>'},"message-square":{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>'},bell:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'},calendar:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 2v3m8-3v3"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></g>'},clock:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></g>'},wallet:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></g>'},"credit-card":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20M6 14h2"/></g>'},"shopping-cart":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></g>'},star:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>'},heart:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'},bookmark:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>'},flag:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>'},tag:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></g>'},house:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></g>'},map:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"/>'},compass:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></g>'},link:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>'},lightbulb:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4"/>'},flame:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>'},leaf:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 20a10 10 0 0 0 10-10a25.9 25.9 0 0 0-1.04-7.281a1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/></g>'},sun:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></g>'},moon:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'},snowflake:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m8 14l1.25-2.5L18 18M14 4l1.25 2.5L18 6"/><path d="m17 21l-3-6h-4m7-12l-3 6l1.5 3M2 12h6.5L10 9m10 1l-1.5 2l1.5 2"/><path d="M22 12h-6.5L14 15M4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h4"/></g>'},palette:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></g>'},image:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g>'},music:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></g>'},video:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/></g>'},"gamepad-2":{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 11h4M8 9v4m7-1h.01M18 10h.01m-.69-5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>'},smartphone:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></g>'},monitor:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/></g>'},laptop:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2zm2.054 10.987H3.946"/>'},anchor:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 6v16m7-9l2-1a9 9 0 0 1-18 0l2 1m4-2h6"/><circle cx="12" cy="4" r="2"/></g>'},"graduation-cap":{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></g>'},trophy:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 14.66V17a1 1 0 0 1-1 1a2 2 0 0 0-2 2v2m7-7.34V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2m.916-12H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></g>'},"brand-azure":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 7.5L2 17h4l6-15zM22 20L15 5l-3 7l4 5l-8 3z"/>'},"brand-aws":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 18.5a15.2 15.2 0 0 1-7.37 1.44A14.6 14.6 0 0 1 3 17m16.5 4c.907-1.411 1.451-3.323 1.5-5c-1.197-.773-2.577-.935-4-1M3 11V6.5a1.5 1.5 0 0 1 3 0V11M3 9h3m3-4l1.2 6L12 7l1.8 4L15 5m3 5.25c0 .414.336.75.75.75H20a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.25a.75.75 0 0 1 .75.75"/>'},"brand-terraform":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15.5L3.524 9.284A1 1 0 0 1 3 8.404V4.35a1.35 1.35 0 0 1 2.03-1.166L15 9v10.65a1.35 1.35 0 0 1-2.03 1.166l-3.474-2.027A1 1 0 0 1 9 17.926V6m6 9.5l5.504-3.21a1 1 0 0 0 .496-.864V7.85a1.35 1.35 0 0 0-2.03-1.166L15 9"/>'},"brand-docker":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 12.54c-1.804-.345-2.701-1.08-3.523-2.94c-.487.696-1.102 1.568-.92 2.4c.028.238-.32 1-.557 1H3c0 5.208 3.164 7 6.196 7c4.124.022 7.828-1.376 9.854-5c1.146-.101 2.296-1.505 2.95-2.46"/><path d="M5 10h3v3H5zm3 0h3v3H8zm3 0h3v3h-3zM8 7h3v3H8zm3 0h3v3h-3zm0-3h3v3h-3zM4.571 18c1.5 0 2.047-.074 2.958-.78M10 16v.01"/></g>'},"brand-ansible":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="M9.647 12.294L16 16l-4-9l-4 9"/></g>'},"brand-cloudflare":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.031 7.007C15.5 7 16.326 8.3 17 10c4 0 4.994 3.825 5 6H2c-.001-1.64 1.36-2.954 3-3c0-1.5 1-3 3-3c.66-1.942 2.562-2.986 5.031-2.993M12 13h6m-1-3l-2.5 6"/>'},"brand-vercel":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 19h18L12 4z"/>'},"brand-google":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.945 11a9 9 0 1 1-3.284-5.997l-2.655 2.392A5.5 5.5 0 1 0 17.125 14H13v-3z"/>'},"brand-onedrive":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.456 10.45a6.45 6.45 0 0 0-12-2.151a4.857 4.857 0 0 0-4.44 5.241a4.856 4.856 0 0 0 5.236 4.444h10.751a3.77 3.77 0 0 0 3.99-3.54a3.77 3.77 0 0 0-3.538-3.992z"/>'},"brand-firebase":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m4.53 17.05l6.15-11.72h-.02c.38-.74 1.28-1.02 2.01-.63c.26.14.48.36.62.62l1.06 2.01"/><path d="M15.47 6.45c.58-.59 1.53-.59 2.11-.01c.22.22.36.5.41.81l1.5 9.11c.1.62-.2 1.24-.76 1.54l-6.07 2.9c-.46.25-1.01.26-1.46 0l-6.02-2.92c-.55-.31-.85-.92-.75-1.54L6.39 4.3c.12-.82.89-1.38 1.7-1.25c.46.07.87.36 1.09.77l1.24 1.76m-5.85 11.6L15.5 6.5"/></g>'},"brand-supabase":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 14h8v7l8-11h-8V3z"/>'},"brand-mongodb":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v19m6-10.773c0 3.273-1.812 4.77-6 9.273c-4.188-4.503-6-6-6-9.273C6 6.773 9.071 4.3 12 2c2.929 2.3 6 4.773 6 9.227"/>'},"brand-mysql":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 21c-1.427-1.026-3.59-3.854-4-6c-.486.77-1.501 2-2 2c-1.499-.888-.574-3.973 0-6c-1.596-1.433-2.468-2.458-2.5-4C1.15 3.56 4.056 1.73 7 4h1c8.482.5 6.421 8.07 9 11.5c2.295.522 3.665 2.254 5 3.5c-2.086-.2-2.784-.344-3.5 0c.478 1.64 2.123 2.2 3.5 3M9 7h.01"/>'},"brand-snowflake":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 21v-5.5l4.5 2.5M10 21v-5.5L5.5 18m-2-3.5L8 12L3.5 9.5m17 0L16 12l4.5 2.5M10 3v5.5L5.5 6M14 3v5.5L18.5 6M12 11l1 1l-1 1l-1-1z"/>'},"brand-databricks":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3 17l9 5l9-5v-3l-9 5l-9-5v-3l9 5l9-5V8l-9 5l-9-5l9-5l5.418 3.01"/>'},"brand-elastic":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 2a5 5 0 0 1 5 5c0 .712-.232 1.387-.5 2c1.894.042 3.5 1.595 3.5 3.5c0 1.869-1.656 3.4-3.5 3.5q.5.938.5 1.5a2.5 2.5 0 0 1-2.5 2.5c-.787 0-1.542-.432-2-1c-.786 1.73-2.476 3-4.5 3a5 5 0 0 1-4.583-7a3.5 3.5 0 0 1-.11-6.992h.195a2.5 2.5 0 0 1 2-4c.787 0 1.542.432 2 1c.786-1.73 2.476-3 4.5-3zM8.5 9l-3-1"/><path d="m9.5 5l-1 4l1 2l5 2l4-4m-.001 7l-3-.5l-1-2.5m.001 6l1-3.5M5.417 15L9.5 11"/></g>'},"brand-sentry":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 18a1.93 1.93 0 0 0 .306 1.076A2 2 0 0 0 4.89 20c.646.033-.537 0 .11 0h3a4.99 4.99 0 0 0-3.66-4.81q.839-1.459 2.04-3.531A9 9 0 0 1 12 20h7a2 2 0 0 0 1.84-2.75L13.74 5a2 2 0 0 0-3.5 0L8.4 8.176C12.882 10.226 16 14.747 16 20"/>'},"brand-redhat":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m6 10.5l1.436-4c.318-.876.728-1.302 1.359-1.302c.219 0 1.054.365 1.88.583c.825.219.733-.329.908-.487s.355-.294.61-.294c.242 0 .553.048 1.692.448a20 20 0 0 1 2.204.922c1.175.582 1.426.913 1.595 1.507L18.5 12.5c2.086.898 3.5 2.357 3.5 3.682C22 17.867 20.8 20 16.043 20C9.837 20 2 15.958 2 12.68q0-1.565 4-2.18"/><path d="M6 10.5c0 .969 4.39 3.5 9.5 3.5c1.314 0 3 .063 3-1.5"/></g>'},"brand-ubuntu":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M17.723 7.41a8 8 0 0 0-3.74-2.162m-3.971 0a8 8 0 0 0-3.789 2.216m-1.881 3.215A8 8 0 0 0 4 12.999c0 .738.1 1.453.287 2.132m1.96 3.428a8 8 0 0 0 3.759 2.19m4 0a8 8 0 0 0 3.747-2.186m1.962-3.43a8 8 0 0 0 .287-2.131c0-.764-.107-1.503-.307-2.203"/><path d="M3 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0m14 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></g>'},"brand-debian":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 17c-2.397-.943-4-3.153-4-5.635c0-2.19 1.039-3.14 1.604-3.595C12.25 5.637 16 7.5 16 11c0 2.5-2.905 2.121-3.5 1.5s-1-1.5-.5-2.5"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/></g>'},"brand-windows":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17.8 20l-12-1.5c-1-.1-1.8-.9-1.8-1.9V7.4c0-1 .8-1.8 1.8-1.9l12-1.5c1.2-.1 2.2.8 2.2 1.9V18c0 1.2-1.1 2.1-2.2 1.9zM12 5v14m-8-7h16"/>'},"brand-apple":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.286 7.008C5.07 7.008 4 10.238 4 12.928C4 16.157 6.143 21 8.286 21c1.165-.05 1.799-.538 3.214-.538c1.406 0 1.607.538 3.214.538S19 17.771 19 15.619c-.03-.011-2.649-.434-2.679-3.23c-.02-2.335 2.589-3.179 2.679-3.228c-1.096-1.606-3.162-2.113-3.75-2.153c-1.535-.12-3.032 1.077-3.75 1.077c-.729 0-2.036-1.077-3.214-1.077M12 4a2 2 0 0 0 2-2a2 2 0 0 0-2 2"/>'},"brand-android":{group:"platforms",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 10v6m16-6v6M7 9h10v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1za5 5 0 0 1 10 0M8 3l1 2m7-2l-1 2M9 18v3m6-3v3"/>'},"brand-powershell":{group:"platforms",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4.887 20h11.868c.893 0 1.664-.665 1.847-1.592l2.358-12c.212-1.081-.442-2.14-1.462-2.366A1.8 1.8 0 0 0 19.113 4H7.245c-.893 0-1.664.665-1.847 1.592l-2.358 12c-.212 1.081.442 2.14 1.462 2.366q.191.042.385.042"/><path d="m9 8l4 4l-6 4m5 0h3"/></g>'},"brand-python":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 9H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3m4-2h7a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3"/><path d="M8 9V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4m-5-9v.01M13 18v.01"/></g>'},"brand-javascript":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m20 4l-2 14.5l-6 2l-6-2L4 4z"/><path d="M7.5 8h3v8l-2-1m8-7H14a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h1.423a.5.5 0 0 1 .495.57L15.5 15.5l-2 .5"/></g>'},"brand-typescript":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 17.5c.32.32.754.5 1.207.5h.543c.69 0 1.25-.56 1.25-1.25v-.25a1.5 1.5 0 0 0-1.5-1.5a1.5 1.5 0 0 1-1.5-1.5v-.25c0-.69.56-1.25 1.25-1.25h.543c.453 0 .887.18 1.207.5M9 12h4m-2 0v6"/><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2"/></g>'},"brand-nodejs":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 9v8.044a2 2 0 0 1-2.996 1.734l-1.568-.9A3 3 0 0 1 3 15.317V8.682a3 3 0 0 1 1.436-2.56l6-3.667a3 3 0 0 1 3.128 0l6 3.667A3 3 0 0 1 21 8.683v6.634a3 3 0 0 1-1.436 2.56l-6 3.667a3 3 0 0 1-3.128 0"/><path d="M17 9h-3.5a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3H12"/></g>'},"brand-react":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6.306 8.711C3.704 9.434 2 10.637 2 12c0 2.21 4.477 4 10 4c.773 0 1.526-.035 2.248-.102m3.444-.609C20.295 14.567 22 13.363 22 12c0-2.21-4.477-4-10-4c-.773 0-1.526.035-2.25.102"/><path d="M6.305 15.287C5.629 17.902 5.82 19.98 7 20.66c1.913 1.105 5.703-1.877 8.464-6.66q.581-1.007 1.036-2m1.194-3.284C18.371 6.1 18.181 4.02 17 3.34C15.087 2.235 11.297 5.217 8.536 10c-.387.67-.733 1.34-1.037 2"/><path d="M12 5.424C10.075 3.532 8.18 2.658 7 3.34C5.087 4.444 5.774 9.217 8.536 14c.386.67.793 1.304 1.212 1.896M12 18.574c1.926 1.893 3.821 2.768 5 2.086c1.913-1.104 1.226-5.877-1.536-10.66q-.563-.976-1.212-1.897M11.5 12.866a1 1 0 1 0 1-1.732a1 1 0 0 0-1 1.732"/></g>'},"brand-vue":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16.5 4L12 12L7.5 4"/><path d="m3 4l9 16l9-16"/></g>'},"brand-angular":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m5.428 17.245l6.076 3.471a1 1 0 0 0 .992 0l6.076-3.471a1 1 0 0 0 .495-.734l1.323-9.704a1 1 0 0 0-.658-1.078l-7.4-2.612a1 1 0 0 0-.665 0L4.268 5.73a1 1 0 0 0-.658 1.078l1.323 9.704a1 1 0 0 0 .495.734z"/><path d="m9 15l3-8l3 8m-5-2h4"/></g>'},"brand-nextjs":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 15V9l7.745 10.65A9 9 0 1 1 19 17.657M15 12V9"/>'},"brand-golang":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.695 14.305c1.061 1.06 2.953.888 4.226-.384c1.272-1.273 1.444-3.165.384-4.226s-2.953-.888-4.226.384c-1.272 1.273-1.444 3.165-.384 4.226M12.68 9.233c-1.084-.497-2.545-.191-3.591.846c-1.284 1.273-1.457 3.165-.388 4.226c1.07 1.06 2.978.888 4.261-.384A3.67 3.67 0 0 0 14 12h-2.427M5.5 15H4m2-6H4m1 3H2"/>'},"brand-rust":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.139 3.463c.473-1.95 3.249-1.95 3.722 0a1.916 1.916 0 0 0 2.859 1.185c1.714-1.045 3.678.918 2.633 2.633a1.916 1.916 0 0 0 1.184 2.858c1.95.473 1.95 3.249 0 3.722a1.916 1.916 0 0 0-1.185 2.859c1.045 1.714-.918 3.678-2.633 2.633a1.916 1.916 0 0 0-2.858 1.184c-.473 1.95-3.249 1.95-3.722 0a1.916 1.916 0 0 0-2.859-1.185c-1.714 1.045-3.678-.918-2.633-2.633a1.916 1.916 0 0 0-1.184-2.858c-1.95-.473-1.95-3.249 0-3.722A1.916 1.916 0 0 0 4.648 7.28c-1.045-1.714.918-3.678 2.633-2.633a1.914 1.914 0 0 0 2.858-1.184"/><path d="M8 12h6a2 2 0 1 0 0-4H8v8z"/><path d="M19 16h-2a2 2 0 0 1-2-2a2 2 0 0 0-2-2h-1M9 8H5m0 8h4"/></g>'},"brand-php":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 12a10 9 0 1 0 20 0a10 9 0 1 0-20 0"/><path d="m5.5 15l.395-1.974L6.5 10h1.32a1 1 0 0 1 .986 1.164l-.167 1a1 1 0 0 1-.986.836H6m9.5 2l.395-1.974L16.5 10h1.32a1 1 0 0 1 .986 1.164l-.167 1a1 1 0 0 1-.986.836H16m-4-5.5L11 13m.6-3H14l-.5 3"/></g>'},"brand-cpp":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12h4m-2-2v4m-9-2h4m-2-2v4M9 9a3 3 0 0 0-3-3h-.5A3.5 3.5 0 0 0 2 9.5v5A3.5 3.5 0 0 0 5.5 18H6a3 3 0 0 0 3-3"/>'},"brand-kotlin":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 20H4V4h16M4 20L20 4M4 12l8-8m0 8l8 8"/>'},"brand-swift":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.547 15.828C21.877 11.702 19.163 6.307 14.5 3c-.135-.096 2.39 6.704 1.308 9.124Q12.578 9.944 8 6l-.5 2L4 7q6.54 7.122 8.56 8.841C7.902 17.93 1.91 14.863 2 15c1.016 1.545 6 6 11 6c2 0 3.788-.502 4.742-1.389c.005-.005.432-.446 1.378-.17q.755.221 2.88 1.559v-1.507c0-1.377-.515-2.67-1.453-3.665"/>'},"brand-flutter":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 14l-3-3l8-8h6zm7 7l-5-5l5-5h5l-5 5l5 5z"/>'},"brand-laravel":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m3 17l8 5l7-4v-8l-4-2.5L18 5l4 2.5v4L11 18l-4-2.5V8L3 5.5zm8 1v4m-4-6.5l7-4m0-4v4m0 0l4 2.5"/><path d="M11 13V5.5L7 3L3 5.5M7 8l4-2.5m7 4.5l4-2.5"/></g>'},"brand-django":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M12 7v8.5l-2.015.201a2.715 2.715 0 1 1 0-5.402L12 10.5M16 7v.01M16 10v5.586c0 .905-.36 1.774-1 2.414"/></g>'},"brand-graphql":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m4 8l8-5l8 5v8l-8 5l-8-5z"/><path d="m12 4l7.5 12h-15z"/><path d="M11 3a1 1 0 1 0 2 0a1 1 0 0 0-2 0m0 18a1 1 0 1 0 2 0a1 1 0 0 0-2 0M3 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m0 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m16 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m0-8a1 1 0 1 0 2 0a1 1 0 0 0-2 0"/></g>'},"brand-tailwind":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.667 6Q7.933 6 7 9.667q1.4-1.834 3.267-1.375c.71.174 1.217.68 1.778 1.24c.916.912 2 1.968 4.288 1.968q3.734 0 4.667-3.667q-1.4 1.834-3.267 1.375c-.71-.174-1.217-.68-1.778-1.24C15.039 7.056 13.98 6 11.667 6m-4 6.5Q3.933 12.5 3 16.167q1.4-1.834 3.267-1.375c.71.174 1.217.68 1.778 1.24c.916.912 1.975 1.968 4.288 1.968q3.734 0 4.667-3.667q-1.4 1.834-3.267 1.375c-.71-.174-1.217-.68-1.778-1.24c-.916-.912-1.975-1.968-4.288-1.968"/>'},"brand-sass":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/><path d="M12 10.523c2.46-.826 4-.826 4-2.155c0-1.366-1.347-1.366-2.735-1.366c-1.91 0-3.352.49-4.537 1.748c-.848.902-1.027 2.449-.153 3.307c.973.956 3.206 1.789 2.884 3.493c-.233 1.235-1.469 1.823-2.617 1.202c-.782-.424-.454-1.746.626-2.512s2.822-.992 4.1-.24c.98.575 1.046 1.724.434 2.193"/></g>'},"brand-css3":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m20 4l-2 14.5l-6 2l-6-2L4 4z"/><path d="M8.5 8h7L11 12h4l-.5 3.5l-2.5.75l-2.5-.75l-.1-.5"/></g>'},"brand-html5":{group:"languages",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m20 4l-2 14.5l-6 2l-6-2L4 4z"/><path d="M15.5 8h-7l.5 4h6l-.5 3.5l-2.5.75l-2.5-.75l-.1-.5"/></g>'},"brand-npm":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 8h22v7H11v2H7v-2H1zm6 0v7m7-7v7m3-4v4M4 11v4m7-4v1m9-1v4"/>'},"brand-yarn":{group:"languages",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.845 19.308c-1.268.814-2.41 1.254-3.845 1.692c-.176.21-.645.544-.912.588A43 43 0 0 1 8.59 22c-.812.006-1.31-.214-1.447-.554c-.115-.279.336-2.054.298-1.964c-.157.392-.575 1.287-.997 1.72c-.579.6-1.674.4-2.322.051c-.71-.386-.07-1.28-.346-1.267S3 18.5 3 17.75c0-.828.622-1.674 1.235-2.211a6.8 6.8 0 0 1 .46-3.143a7.4 7.4 0 0 1 2.208-2.615S5.55 8.247 6.054 6.869c.328-.902.46-.895.567-.935c.38-.12.727-.33 1.013-.612c.78-.88 1.96-1.438 3.116-1.322c0 0 .781-2.43 1.533-1.936c.415.653.671 1.218.967 1.936c0 0 1.15-.7 1.25-.5c.514 1.398.487 3.204.211 4.67c-.324 1.408-.84 2.691-1.711 3.83c-.094.16.98.705 1.722 2.812c.686 1.928.278 2.438.278 2.688s.716.144 2.296-.855A5.85 5.85 0 0 1 20.28 15.5c.735-.066.988-.035 1.22 1s-.346 1.406-.744 1.506c0 0-2.09.675-2.911 1.302"/>'},"brand-gitlab":{group:"apps",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 14l-9 7l-9-7L6 3l3 7h6l3-7z"/>'},"brand-git":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0m-4-4a1 1 0 1 0 2 0a1 1 0 1 0-2 0m0 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0m1-1V9m3 2l-2-2m-2-2L9.1 5.1"/><path d="m13.446 2.6l7.955 7.954a2.045 2.045 0 0 1 0 2.892l-7.955 7.955a2.045 2.045 0 0 1-2.892 0l-7.955-7.955a2.045 2.045 0 0 1 0-2.892l7.955-7.955a2.045 2.045 0 0 1 2.892 0"/></g>'},"brand-bitbucket":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3.648 4a.64.64 0 0 0-.64.744l3.14 14.528c.07.417.43.724.852.728h10a.644.644 0 0 0 .642-.539l3.35-14.71a.64.64 0 0 0-.64-.744z"/><path d="M14 15h-4L9 9h6z"/></g>'},"brand-jira":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 4h-9v1.5A2.5 2.5 0 0 0 13.5 8H15a1 1 0 0 1 1 1v1.5a2.5 2.5 0 0 0 2.5 2.5H20z"/><path d="M15 8H7v1.5A2.5 2.5 0 0 0 9.5 12H11a1 1 0 0 1 1 1v1.5a2.5 2.5 0 0 0 2.5 2.5H16V9a1 1 0 0 0-1-1"/><path d="M11 12H3v1.5A2.5 2.5 0 0 0 5.5 16H7a1 1 0 0 1 1 1v1.5a2.5 2.5 0 0 0 2.5 2.5H12v-8a1 1 0 0 0-1-1"/></g>'},"brand-slack":{group:"apps",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 12V6a2 2 0 0 1 4 0v6m0-2a2 2 0 1 1 2 2h-6m0 0h6a2 2 0 0 1 0 4h-6m2 0a2 2 0 1 1-2 2v-6m0 0v6a2 2 0 0 1-4 0v-6m0 2a2 2 0 1 1-2-2h6m0 0H6a2 2 0 0 1 0-4h6m-2 0a2 2 0 1 1 2-2v6"/>'},"brand-teams":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 7h10v10H3zm3 3h4m-2 0v4"/><path d="M8.104 17c.47 2.274 2.483 4 4.896 4a5 5 0 0 0 5-5V9h-5m5 9a4 4 0 0 0 4-4V9h-4"/><path d="M13.003 8.83a3 3 0 1 0-1.833-1.833"/><path d="M15.83 8.36a2.5 2.5 0 1 0 .594-4.117"/></g>'},"brand-notion":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 17.5V11h.5l4 6h.5v-6.5"/><path d="m19.077 20.071l-11.53.887a1 1 0 0 1-.876-.397L4.2 17.267a1 1 0 0 1-.2-.6V5.926a1 1 0 0 1 .923-.997l11.389-.876a2 2 0 0 1 1.262.33l1.535 1.023A2 2 0 0 1 20 7.07v12.004a1 1 0 0 1-.923.997M4.5 5.5L7 8"/><path d="M20 7L7 8v12.5"/></g>'},"brand-figma":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path d="M6 6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3"/><path d="M9 9a3 3 0 0 0 0 6h3m-3 0a3 3 0 1 0 3 3V3"/></g>'},"brand-discord":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0"/><path d="M15.5 17c0 1 1.5 3 2 3c1.5 0 2.833-1.667 3.5-3c.667-1.667.5-5.833-1.5-11.5c-1.457-1.015-3-1.34-4.5-1.5l-.972 1.923a11.9 11.9 0 0 0-4.053 0L9 4c-1.5.16-3.043.485-4.5 1.5c-2 5.667-2.167 9.833-1.5 11.5c.667 1.333 2 3 3.5 3c.5 0 2-2 2-3"/><path d="M7 16.5c3.5 1 6.5 1 10 0"/></g>'},"brand-openai":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11.217 19.384A3.501 3.501 0 0 0 18 18.167V13l-6-3.35"/><path d="M5.214 15.014A3.501 3.501 0 0 0 9.66 20.28L14 17.746V10.8"/><path d="M6 7.63c-1.391-.236-2.787.395-3.534 1.689a3.474 3.474 0 0 0 1.271 4.745L8 16.578l6-3.348"/><path d="M12.783 4.616A3.501 3.501 0 0 0 6 5.833V10.9l6 3.45"/><path d="M18.786 8.986A3.501 3.501 0 0 0 14.34 3.72L10 6.254V13.2"/><path d="M18 16.302c1.391.236 2.787-.395 3.534-1.689a3.474 3.474 0 0 0-1.271-4.745l-4.308-2.514L10 10.774"/></g>'},"brand-vscode":{group:"apps",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 3v18l4-2.5v-13zM9.165 13.903L5 17.5l-2-1L7.333 12m1.735-1.802L16 3v5l-4.795 4.141"/><path d="M16 16.5L5 6.5l-2 1L16 21"/></g>'},"brand-visual-studio":{group:"apps",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4 8l2-1l10 13l4-2V6l-4-2L6 17l-2-1z"/>'},"brand-open-source":{group:"apps",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3a9 9 0 0 1 3.618 17.243l-2.193-5.602a3 3 0 1 0-2.849 0l-2.193 5.603A9 9 0 0 1 12 3"/>'}};var $={open:!1,pinned:!1,side:"right",width:320,handleY:40,theme:"auto",lightBackground:Ce,darkBackground:Se,language:"auto"},Qe=new Set(["about","account","apps","codespaces","collections","dashboard","enterprises","events","explore","features","gist","issues","login","logout","marketplace","new","notifications","organizations","orgs","pricing","pulls","search","security","sessions","settings","signup","sponsors","stars","team","topics","trending","users"]),je=/^[A-Za-z0-9_.-]+$/;function G(n){let e;try{e=new URL(n)}catch{return null}if(e.protocol!=="https:"||e.username||e.password||e.port)return null;let t=e.pathname.split("/").filter(Boolean),o=t[0],r=t[1];if(!o||!r||!je.test(o)||!je.test(r)||Qe.has(o.toLowerCase())||r==="."||r==="..")return null;let a=e.origin.toLowerCase();return{id:`${a}/${o.toLowerCase()}/${r.toLowerCase()}`,origin:a,owner:o,name:r,url:`${a}/${o}/${r}`}}function Re(n,e){let t=n.querySelector('meta[name="octolytics-dimension-repository_nwo"]')?.content;return t?t.trim().toLocaleLowerCase()===`${e.owner}/${e.name}`.toLocaleLowerCase():n.querySelector('meta[name="octolytics-dimension-repository_id"], #repository-container-header, [data-testid="repository-container-header"], [data-testid="repo-header-actions"]')?n.querySelector('[data-testid="repo-header-actions"], #repository-container-header')?!0:Array.from(n.querySelectorAll("header h1, .repohead h1, .pagehead h1, #repository-container-header h1")).some(r=>r.textContent?.toLocaleLowerCase().includes(e.name.toLocaleLowerCase())):!1}function de(n,e){let t=e.trim().toLocaleLowerCase();return t?n.filter(o=>`${o.owner} ${o.name} ${o.label??""} ${new URL(o.origin).hostname}`.toLocaleLowerCase().includes(t)):n}function Ne(n,e,t){let o=[...n];return o.splice(e,0,t),o}function ce(n,e,t){let o=n.find(s=>s.id===e);if(!o||t===e)return n;let r=n.filter(s=>s.id!==e),a=t===null?r.length:r.findIndex(s=>s.id===t);if(a<0)return n;let i=Ne(r,a,o);return i.every((s,l)=>s===n[l])?n:i}function pe(n,e,t,o){let r=n.find(c=>c.id===e);if(!r||o===e)return n;let a=n.filter(c=>c.id!==e),i={...r};delete i.folderId,t&&(i.folderId=t);let s;if(o===null){let c=-1;a.forEach((u,v)=>{(u.folderId??null)===t&&(c=v)}),s=c<0?a.length:c+1}else if(s=a.findIndex(c=>c.id===o),s<0)return n;let l=Ne(a,s,i);return l.every((c,u)=>c.id===n[u]?.id&&(c.folderId??null)===(n[u]?.folderId??null))?n:l}function Fe(n){let e=n&&typeof n=="object"?n:{};return{open:typeof e.open=="boolean"?e.open:$.open,pinned:typeof e.pinned=="boolean"?e.pinned:$.pinned,side:e.side==="left"?"left":"right",width:typeof e.width=="number"&&Number.isFinite(e.width)?Math.max(260,Math.min(520,Math.round(e.width))):$.width,handleY:typeof e.handleY=="number"&&Number.isFinite(e.handleY)?Math.max(0,Math.min(100,e.handleY)):$.handleY,theme:e.theme==="dark"||e.theme==="light"?e.theme:"auto",lightBackground:le(e.lightBackground)??$.lightBackground,darkBackground:le(e.darkBackground)??$.darkBackground,language:e.language==="en"||e.language==="es"?e.language:"auto"}}function ze(n){if(!Array.isArray(n))return[];let e=new Set,t=[];for(let o of n){if(!o||typeof o!="object"||typeof o.url!="string")continue;let r=G(o.url);!r||e.has(r.id)||typeof o.addedAt!="number"||(e.add(r.id),t.push({...r,addedAt:o.addedAt,...typeof o.label=="string"&&o.label.trim()?{label:o.label.trim().slice(0,100)}:{},...typeof o.folderId=="string"?{folderId:o.folderId}:{}}))}return t}var et=/^#[0-9a-f]{6}$/i;function K(n){if(typeof n!="string")return;let e=n.trim();return/^#[0-9a-f]{3}$/i.test(e)?`#${[...e.slice(1)].map(t=>t+t).join("")}`.toLowerCase():et.test(e)?e.toLowerCase():void 0}function W(n){return typeof n=="string"&&Object.hasOwn(J,n)?n:void 0}function Ie(n){if(!Array.isArray(n))return[];let e=new Set,t=[];for(let o of n){if(!o||typeof o.id!="string"||typeof o.name!="string"||!o.id||!o.name.trim()||e.has(o.id))continue;e.add(o.id);let r=W(o.icon),a=K(o.color);t.push({id:o.id,name:o.name.trim().slice(0,100),...r?{icon:r}:{},...a?{color:a}:{},...o.collapsed===!0?{collapsed:!0}:{}})}return t}var tt={openBookmarks:"Open bookmarks",panelLabel:"Repository bookmarks",eyebrow:"YOUR WORKSPACE",title:"Bookmarks",pinSidebar:"Pin sidebar",unpinSidebar:"Unpin sidebar",moveSidebarLeft:"Move sidebar to left",moveSidebarRight:"Move sidebar to right",closeSidebar:"Close sidebar",searchPlaceholder:"Find a repository\u2026",searchLabel:"Search bookmarks",savedRepositories:"SAVED REPOSITORIES",createFolder:"Create folder",addCurrent:"Add current repository",settingsAndData:"Settings and data",changeTheme:"Change theme",themeToLight:"Switch to light theme",themeToDark:"Switch to dark theme",resizeSidebar:"Resize bookmarks sidebar",pixels:"{n} pixels",settingsTitle:"SETTINGS & DATA",backToBookmarks:"Back to bookmarks",backup:"Backup",exportJson:"Export JSON",importJson:"Import JSON\u2026",editAsJson:"Edit as JSON",jsonHint:'Edit the list directly. Only "url" is required; folders are referenced by name. A plain array of URLs also works.',jsonEditorLabel:"Bookmarks as JSON",applyReplace:"Apply (replace)",merge:"Merge",reset:"Reset",background:"Background",bgLightDefault:"Light default",bgDarkDefault:"Dark default",bgSoftDark:"Soft dark",bgCustom:"Custom color",bgHint:"Pick the sidebar background. Light colors use the light theme and dark colors the dark theme.",language:"Language",languageLabel:"Interface language",languageAuto:"Automatic (browser)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Manage Enterprise hosts",exported:"Exported: {items}.",fileTooLarge:"That file is too large to import.",fileLoaded:"Loaded {name}. Review it, then press Apply or Merge.",confirmReplace:"Applying this JSON removes {items}. Continue?",merged:"Merged: {bookmarks}, {folders}.",applied:"Applied: {bookmarks}, {folders}.",imported:"Imported: {bookmarks}, {folders}.",confirmReplaceFile:"Replace your current list with the contents of {name}?",bookmarkOne:"bookmark",bookmarkOther:"bookmarks",folderOne:"folder",folderOther:"folders",repositoryOne:"saved repository",repositoryOther:"saved repositories",expand:"Expand {name}",collapse:"Collapse {name}",deleteFolder:"Delete folder {name}",renameFolder:"Rename folder {name}",styleFolder:"Icon and color of folder {name}",iconPickerTitle:"Folder icon and color",iconNone:"No icon",iconSearch:"Search icons\u2026",iconSearchLabel:"Search folder icons",iconNoMatch:"No icons match.",colorClear:"Remove color",colorClearHint:"Use the default folder color",colorAreaLabel:"Saturation and brightness",colorHueLabel:"Hue",colorSaturation:"Saturation",colorBrightness:"Brightness",tabIcon:"Icon",tabColor:"Color",colorCustomLabel:"Color (hex)",colorInvalid:"Use a hex color such as #1f6feb.",colorSwatch:"Color {name}",done:"Done",groupfolders:"Folders",groupcloud:"Cloud & infra",groupsecurity:"Security",groupcode:"Code & tools",groupdata:"Data",groupwork:"Work",groupmisc:"Other",groupplatforms:"Platforms & cloud brands",grouplanguages:"Languages & frameworks",groupapps:"Dev tools & apps",errBadIcon:"Unknown folder icon",errBadColor:"Invalid color",promptRenameFolder:"Folder name",errFolderExists:"A folder with that name already exists",moveFolderUp:"Move folder {name} up",moveFolderDown:"Move folder {name} down",moveUp:"Move {name} up",moveDown:"Move {name} down",remove:"Remove {name}",rename:"Rename {name}",emptyNoMatch:"No repositories match your search.",emptyNone:"No bookmarks yet. Open a repository and save it here.",promptRename:"Bookmark name (leave empty to restore the original)",promptFolder:"New folder name",bookmarkMoved:"Bookmark moved",movedToFolder:"Moved to {folder}",movedToRoot:"Moved out of its folder",dropUnfiled:"Drop here to take it out of its folder",dragToMove:"Drag to move",folderMoved:"Folder moved",bookmarkRemoved:"Bookmark removed",repositorySaved:"Repository saved",repositoryRemoved:"Repository removed",addFavorite:"Add favorite",favorited:"Favorited",addToFavorites:"Add to favorites",removeFromFavorites:"Remove from favorites",optionsTitle:"GitHub Bookmarks \xB7 Enterprise hosts",optionsHeading:"Enterprise hosts",optionsIntro:"Save repositories from your approved GitHub Enterprise Server domains. No token or extra sign-in is needed.",approvedDomains:"Approved domains",approvedHint:"GitHub.com is enabled by default. Each additional host needs its own browser permission.",hostnameLabel:"Enterprise hostname",hostnamePlaceholder:"github.company.example",addHost:"Add host",removeHost:"Remove",removeHostLabel:"Remove {host}",hostsList:"Approved Enterprise hosts",noHosts:"No Enterprise hosts added.",hostRemoved:"{host} removed",hostAdded:"{host} added. Reload any open pages on that host.",hostInvalid:"Enter a valid HTTPS hostname without a path or port.",accessDenied:"Browser access was not granted.",backupIntro:"Export your bookmarks and folders as a JSON file, or import one. Merging keeps your current list; replacing swaps it for the file.",importMerge:"Import & merge",importReplace:"Import & replace",optionsFooter:"After adding a host, reload any Enterprise pages already open. Your bookmarks stay on this device in browser-local extension storage.",errInvalidMessage:"Invalid message",errUnauthorized:"Unauthorized sender",errOrigin:"Repository origin mismatch",errHostSettings:"Host settings require the options page",errUnavailable:"Extension unavailable",errInvalidRepository:"Invalid repository URL",errHostname:"Enter a valid HTTPS hostname",errPermission:"Host permission was not granted",errInvalidHostname:"Invalid hostname",errUnexpected:"Unexpected error",importTooLarge:"The JSON is too large",importInvalidJson:"Invalid JSON: {detail}",importNeedBookmarks:'Expected a "bookmarks" array',importFoldersArray:'"folders" must be an array of names',importTooManyBookmarks:"At most {max} bookmarks can be imported",importTooManyFolders:"At most {max} folders can be imported",importFolderName:"{where}: expected a folder name",importNameTooLong:"{where}: name is too long",importMissingUrl:'{where}: missing "url"',importBadUrl:"{where}: not a repository URL ({url})",importBadIcon:"{where}: unknown folder icon",importBadColor:"{where}: color must be a hex value such as #1f6feb"},ot={openBookmarks:"Abrir marcadores",panelLabel:"Marcadores de repositorios",eyebrow:"TU ESPACIO",title:"Marcadores",pinSidebar:"Fijar barra lateral",unpinSidebar:"Desfijar barra lateral",moveSidebarLeft:"Mover la barra lateral a la izquierda",moveSidebarRight:"Mover la barra lateral a la derecha",closeSidebar:"Cerrar barra lateral",searchPlaceholder:"Buscar un repositorio\u2026",searchLabel:"Buscar marcadores",savedRepositories:"REPOSITORIOS GUARDADOS",createFolder:"Crear carpeta",addCurrent:"A\xF1adir repositorio actual",settingsAndData:"Ajustes y datos",changeTheme:"Cambiar tema",themeToLight:"Cambiar a tema claro",themeToDark:"Cambiar a tema oscuro",resizeSidebar:"Cambiar el ancho de la barra de marcadores",pixels:"{n} p\xEDxeles",settingsTitle:"AJUSTES Y DATOS",backToBookmarks:"Volver a los marcadores",backup:"Copia de seguridad",exportJson:"Exportar JSON",importJson:"Importar JSON\u2026",editAsJson:"Editar como JSON",jsonHint:'Edita la lista directamente. Solo "url" es obligatorio; las carpetas se referencian por nombre. Tambi\xE9n sirve un array simple de URLs.',jsonEditorLabel:"Marcadores en JSON",applyReplace:"Aplicar (reemplazar)",merge:"Combinar",reset:"Restablecer",background:"Fondo",bgLightDefault:"Claro por defecto",bgDarkDefault:"Oscuro por defecto",bgSoftDark:"Oscuro suave",bgCustom:"Color personalizado",bgHint:"Elige el fondo de la barra lateral. Los colores claros usan el tema claro y los oscuros el tema oscuro.",language:"Idioma",languageLabel:"Idioma de la interfaz",languageAuto:"Autom\xE1tico (navegador)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Gestionar hosts de Enterprise",exported:"Exportado: {items}.",fileTooLarge:"Ese archivo es demasiado grande para importarlo.",fileLoaded:"Se carg\xF3 {name}. Rev\xEDsalo y pulsa Aplicar o Combinar.",confirmReplace:"Aplicar este JSON elimina {items}. \xBFContinuar?",merged:"Combinado: {bookmarks}, {folders}.",applied:"Aplicado: {bookmarks}, {folders}.",imported:"Importado: {bookmarks}, {folders}.",confirmReplaceFile:"\xBFReemplazar tu lista actual con el contenido de {name}?",bookmarkOne:"marcador",bookmarkOther:"marcadores",folderOne:"carpeta",folderOther:"carpetas",repositoryOne:"repositorio guardado",repositoryOther:"repositorios guardados",expand:"Expandir {name}",collapse:"Contraer {name}",deleteFolder:"Eliminar la carpeta {name}",renameFolder:"Renombrar la carpeta {name}",styleFolder:"Icono y color de la carpeta {name}",iconPickerTitle:"Icono y color de la carpeta",iconNone:"Sin icono",iconSearch:"Buscar iconos\u2026",iconSearchLabel:"Buscar iconos de carpeta",iconNoMatch:"Ning\xFAn icono coincide.",colorClear:"Quitar color",colorClearHint:"Usar el color por defecto de la carpeta",colorAreaLabel:"Saturaci\xF3n y brillo",colorHueLabel:"Tono",colorSaturation:"Saturaci\xF3n",colorBrightness:"Brillo",tabIcon:"Icono",tabColor:"Color",colorCustomLabel:"Color (hex)",colorInvalid:"Usa un color hexadecimal como #1f6feb.",colorSwatch:"Color {name}",done:"Listo",groupfolders:"Carpetas",groupcloud:"Nube e infraestructura",groupsecurity:"Seguridad",groupcode:"C\xF3digo y herramientas",groupdata:"Datos",groupwork:"Trabajo",groupmisc:"Otros",groupplatforms:"Plataformas y nubes",grouplanguages:"Lenguajes y frameworks",groupapps:"Herramientas y apps",errBadIcon:"Icono de carpeta desconocido",errBadColor:"Color no v\xE1lido",promptRenameFolder:"Nombre de la carpeta",errFolderExists:"Ya existe una carpeta con ese nombre",moveFolderUp:"Subir la carpeta {name}",moveFolderDown:"Bajar la carpeta {name}",moveUp:"Subir {name}",moveDown:"Bajar {name}",remove:"Quitar {name}",rename:"Renombrar {name}",emptyNoMatch:"Ning\xFAn repositorio coincide con tu b\xFAsqueda.",emptyNone:"A\xFAn no hay marcadores. Abre un repositorio y gu\xE1rdalo aqu\xED.",promptRename:"Nombre del marcador (d\xE9jalo vac\xEDo para restaurar el original)",promptFolder:"Nombre de la nueva carpeta",bookmarkMoved:"Marcador movido",movedToFolder:"Movido a {folder}",movedToRoot:"Sacado de su carpeta",dropUnfiled:"Suelta aqu\xED para sacarlo de su carpeta",dragToMove:"Arrastra para mover",folderMoved:"Carpeta movida",bookmarkRemoved:"Marcador eliminado",repositorySaved:"Repositorio guardado",repositoryRemoved:"Repositorio eliminado",addFavorite:"A\xF1adir favorito",favorited:"En favoritos",addToFavorites:"A\xF1adir a favoritos",removeFromFavorites:"Quitar de favoritos",optionsTitle:"GitHub Bookmarks \xB7 Hosts de Enterprise",optionsHeading:"Hosts de Enterprise",optionsIntro:"Guarda repositorios de tus dominios aprobados de GitHub Enterprise Server. No hace falta token ni iniciar sesi\xF3n de nuevo.",approvedDomains:"Dominios aprobados",approvedHint:"GitHub.com est\xE1 activado por defecto. Cada host adicional necesita su propio permiso del navegador.",hostnameLabel:"Nombre de host de Enterprise",hostnamePlaceholder:"github.empresa.example",addHost:"A\xF1adir host",removeHost:"Quitar",removeHostLabel:"Quitar {host}",hostsList:"Hosts de Enterprise aprobados",noHosts:"No se ha a\xF1adido ning\xFAn host de Enterprise.",hostRemoved:"{host} quitado",hostAdded:"{host} a\xF1adido. Recarga las p\xE1ginas abiertas de ese host.",hostInvalid:"Introduce un nombre de host HTTPS v\xE1lido, sin ruta ni puerto.",accessDenied:"No se concedi\xF3 el acceso del navegador.",backupIntro:"Exporta tus marcadores y carpetas a un archivo JSON, o importa uno. Combinar conserva tu lista actual; reemplazar la sustituye por el archivo.",importMerge:"Importar y combinar",importReplace:"Importar y reemplazar",optionsFooter:"Tras a\xF1adir un host, recarga las p\xE1ginas de Enterprise que ya est\xE9n abiertas. Tus marcadores se quedan en este dispositivo, en el almacenamiento local de la extensi\xF3n.",errInvalidMessage:"Mensaje no v\xE1lido",errUnauthorized:"Remitente no autorizado",errOrigin:"El origen no coincide con el del repositorio",errHostSettings:"Los ajustes de hosts requieren la p\xE1gina de opciones",errUnavailable:"Extensi\xF3n no disponible",errInvalidRepository:"URL de repositorio no v\xE1lida",errHostname:"Introduce un nombre de host HTTPS v\xE1lido",errPermission:"No se concedi\xF3 el permiso para el host",errInvalidHostname:"Nombre de host no v\xE1lido",errUnexpected:"Error inesperado",importTooLarge:"El JSON es demasiado grande",importInvalidJson:"JSON no v\xE1lido: {detail}",importNeedBookmarks:'Se esperaba un array "bookmarks"',importFoldersArray:'"folders" debe ser un array de nombres',importTooManyBookmarks:"Se pueden importar como m\xE1ximo {max} marcadores",importTooManyFolders:"Se pueden importar como m\xE1ximo {max} carpetas",importFolderName:"{where}: se esperaba el nombre de una carpeta",importNameTooLong:"{where}: el nombre es demasiado largo",importMissingUrl:'{where}: falta "url"',importBadUrl:"{where}: no es una URL de repositorio ({url})",importBadIcon:"{where}: icono de carpeta desconocido",importBadColor:"{where}: el color debe ser un valor hexadecimal como #1f6feb"},ue={en:tt,es:ot};function D(n,e,t={}){return ue[n][e].replace(/\{(\w+)\}/g,(o,r)=>r in t?String(t[r]):o)}function _(n,e=typeof navigator>"u"?"en":navigator.language){return n==="en"||n==="es"?n:e.toLowerCase().startsWith("es")?"es":"en"}function Y(n,e,t){return`${t} ${D(n,`${e}${t===1?"One":"Other"}`)}`}var rt={"Invalid message":"errInvalidMessage","Unauthorized sender":"errUnauthorized","Repository origin mismatch":"errOrigin","Host settings require the options page":"errHostSettings","Extension unavailable":"errUnavailable","Invalid repository URL":"errInvalidRepository","Enter a valid HTTPS hostname":"errHostname","Host permission was not granted":"errPermission","Invalid hostname":"errInvalidHostname","Unexpected error":"errUnexpected"},T=class extends Error{constructor(t,o={}){super(D("en",t,o));this.key=t;this.params=o;this.name="LocalizedError"}key;params};function R(n,e){if(e instanceof T)return D(n,e.key,e.params);let t=e instanceof Error?e.message:String(e),o=rt[t];return o?D(n,o):t}var me=2e6,Pe=5e3,Q=500,ee=n=>n.toLocaleLowerCase();function nt(n,e){let t=new Set(e.map(r=>r.name.toLocaleLowerCase())),o=new Map;for(let r of e){let a=r.name;if(o.size&&[...o.values()].some(i=>i.toLocaleLowerCase()===a.toLocaleLowerCase())){let i=2;do{let s=` (${i++})`;a=`${r.name.slice(0,100-s.length)}${s}`}while(t.has(a.toLocaleLowerCase()))}t.add(a.toLocaleLowerCase()),o.set(r.id,a)}return{version:1,folders:e.map(r=>{let a=o.get(r.id)??r.name;return r.icon||r.color?{name:a,...r.icon?{icon:r.icon}:{},...r.color?{color:r.color}:{}}:a}),bookmarks:n.map(r=>{let a=r.folderId?o.get(r.folderId):void 0;return{url:r.url,...r.label?{label:r.label}:{},...a?{folder:a}:{},addedAt:r.addedAt}})}}function ge(n,e){return`${JSON.stringify(nt(n,e),null,2)}
`}function he(n){return typeof n=="string"&&n.trim()?n.trim():void 0}function De(n,e){let t=he(n&&typeof n=="object"?n.name:n);if(!t)throw new T("importFolderName",{where:e});if(t.length>100)throw new T("importNameTooLong",{where:e});return t}function Ve(n,e,t,o){if(n==null||n==="")return;let r=e(n);if(!r)throw new T(t,{where:o});return r}function ke(n){if(n.length>me)throw new T("importTooLarge");let e;try{e=JSON.parse(n)}catch(l){throw new T("importInvalidJson",{detail:l instanceof Error?l.message:"parse error"})}let t=e&&typeof e=="object"&&!Array.isArray(e)?e:null,o=Array.isArray(e)?e:t?.bookmarks,r=t?.folders??[];if(!Array.isArray(o))throw new T("importNeedBookmarks");if(!Array.isArray(r))throw new T("importFoldersArray");if(o.length>Pe)throw new T("importTooManyBookmarks",{max:Pe});if(r.length>Q)throw new T("importTooManyFolders",{max:Q});let a=new Map;r.forEach((l,h)=>{let c=`folders[${h}]`,u=De(l,c),v=l&&typeof l=="object"&&!Array.isArray(l)?l:{},y=Ve(v.icon,W,"importBadIcon",c),x=Ve(v.color,K,"importBadColor",c),p=ee(u);a.set(p,{...a.get(p),name:a.get(p)?.name??u,...y?{icon:y}:{},...x?{color:x}:{}})});let i=new Set,s=[];if(o.forEach((l,h)=>{let c=`bookmarks[${h}]`,u=l&&typeof l=="object"&&!Array.isArray(l)?l:{url:l},v=he(u.url);if(!v)throw new T("importMissingUrl",{where:c});let y=G(v);if(!y)throw new T("importBadUrl",{where:c,url:v});if(i.has(y.id))return;i.add(y.id);let x=he(u.label)?.slice(0,100),p=u.folder,k=p==null||typeof p=="string"&&!p.trim()?void 0:De(p,`${c}.folder`);k&&!a.has(ee(k))&&a.set(ee(k),{name:k});let f=k?a.get(ee(k))?.name:void 0;s.push({repo:y,...x?{label:x}:{},...f?{folder:f}:{},...typeof u.addedAt=="number"&&Number.isFinite(u.addedAt)&&u.addedAt>=0?{addedAt:u.addedAt}:{}})}),a.size>Q)throw new T("importTooManyFolders",{max:Q});return{folders:[...a.values()],bookmarks:s}}async function fe(){let n=await chrome.storage.local.get(["bookmarks","settings","hosts","folders"]);return{bookmarks:ze(n.bookmarks),folders:Ie(n.folders),settings:Fe(n.settings),hosts:Array.isArray(n.hosts)?n.hosts.filter(e=>typeof e=="string"):[]}}var St=Promise.resolve();async function H(n){let e=await chrome.runtime.sendMessage(n);if(!e?.ok)throw e?.errorKey&&e.errorKey in ue.en?new T(e.errorKey,e.errorParams):new Error(e?.error??"Extension unavailable");return e.data}var Oe={bookmark:"M5 3.5A1.5 1.5 0 0 1 6.5 2h5A1.5 1.5 0 0 1 13 3.5V15l-4-2.8L5 15V3.5Z",close:"M4 4l8 8m0-8-8 8",search:"M11.5 11.5 15 15M13 7.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z",pin:"M5 2h6l-1 4 2 2v1H4V8l2-2-1-4ZM8 9v5",chevron:"m5 3 5 5-5 5",settings:"M2 4h7m3 0h2M2 12h2m3 0h7M9 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM4 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z",sun:"M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",moon:"M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z",edit:"M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z",trash:"M3 4h9m-7-2h5m1 2-.5 10h-6L4 4m2 2v6m3-6v6",up:"m3 10 4.5-5L12 10",down:"m3 5 4.5 5L12 5",grip:"M5 4h.01M10 4h.01M5 8h.01M10 8h.01M5 12h.01M10 12h.01",plus:"M8 2v12M2 8h12",palette:"M8 2a6 6 0 1 0 0 12c1 0 1.3-.7.9-1.4-.4-.7-.1-1.6.9-1.6H11a3 3 0 0 0 3-3C14 4.6 11.3 2 8 2ZM5 8.2h.01M6.4 5.6h.01M9.4 5.4h.01",folder:"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z","folder-plus":"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7ZM8 6.9v3.6M6.2 8.7h3.6",download:"M8 2v8m-3-3 3 3 3-3M3 13h10",upload:"M8 10V2M5 5l3-3 3 3M3 13h10","arrow-left":"M13 8H3m4-4L3 8l4 4","arrow-right":"M3 8h10m-4-4 4 4-4 4"};function B(n,e=16){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 16 16"),t.setAttribute("width",String(e)),t.setAttribute("height",String(e)),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.6"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");let o=document.createElementNS("http://www.w3.org/2000/svg","path");return o.setAttribute("d",Oe[n]??Oe.bookmark??""),t.append(o),t}var be="http://www.w3.org/2000/svg",at=new Set(["g","path","circle","rect","ellipse"]),it=new Set(["fill","stroke","stroke-linecap","stroke-linejoin","stroke-width","d","cx","cy","r","width","height","x","y","rx","ry"]);function Ue(n,e){for(let t of Array.from(n.attributes))it.has(t.name)&&e.setAttribute(t.name,t.value);for(let t of Array.from(n.children)){let o=t.localName;if(!at.has(o))continue;let r=document.createElementNS(be,o);Ue(t,r),e.append(r)}}function ve(n,e=16){let t=document.createElementNS(be,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("width",String(e)),t.setAttribute("height",String(e)),t.setAttribute("fill","none"),t.setAttribute("aria-hidden","true");let o=new DOMParser().parseFromString(`<svg xmlns="${be}">${n}</svg>`,"image/svg+xml"),r=o.documentElement;return r.localName==="svg"&&!o.querySelector("parsererror")&&Ue(r,t),t}function $e(n,e){n.querySelector("svg")?.replaceWith(B(e))}function C(n,e,t="icon-button"){let o=document.createElement("button");return o.type="button",o.className=t,o.setAttribute("aria-label",n),o.title=n,o.append(B(e)),o}function qe(n,e,t){let o=URL.createObjectURL(new Blob([t],{type:"application/json"})),r=document.createElement("a");r.href=o,r.download=e,r.hidden=!0,n.append(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}function Ge(n){return new Promise(e=>{let t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.hidden=!0;let o=r=>{t.remove(),e(r)};t.addEventListener("change",()=>o(t.files?.[0]??null)),t.addEventListener("cancel",()=>o(null)),n.append(t),t.click()})}function Ke(n,e,t){return Math.min(t,Math.max(e,n))}function te(n){let e=n.replace("#",""),t=parseInt(e.slice(0,2),16)/255,o=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255,a=Math.max(t,o,r),i=Math.min(t,o,r),s=a-i,l=0;return s&&(a===t?l=(o-r)/s%6:a===o?l=(r-t)/s+2:l=(t-o)/s+4,l*=60,l<0&&(l+=360)),{h:l,s:a?s/a:0,v:a}}function oe({h:n,s:e,v:t}){let o=(n%360+360)%360,r=Ke(e,0,1),a=Ke(t,0,1),i=a*r,s=i*(1-Math.abs(o/60%2-1)),l=a-i,[h,c,u]=o<60?[i,s,0]:o<120?[s,i,0]:o<180?[0,i,s]:o<240?[0,s,i]:o<300?[s,0,i]:[i,0,s];return`#${[h,c,u].map(v=>Math.round((v+l)*255).toString(16).padStart(2,"0")).join("")}`}function ye(n){return oe({h:n,s:1,v:1})}var st=[{name:"Red",value:"#e5484d"},{name:"Orange",value:"#f76b15"},{name:"Amber",value:"#e5a800"},{name:"Green",value:"#30a46c"},{name:"Teal",value:"#12a594"},{name:"Blue",value:"#0969da"},{name:"Purple",value:"#8e4ec6"},{name:"Pink",value:"#d6409f"},{name:"Gray",value:"#8b949e"}];function re(n){return Math.min(1,Math.max(0,n))}function we(n,e=16){let t=n.icon?J[n.icon]:void 0,o=t?ve(t.body,e):B("folder",e);return n.color&&(o.style.color=n.color),o}function Je(n){let{folder:e,lang:t}=n,o=(d,m)=>D(t,d,m),r=e.icon??null,a=e.color??null,i=te(a??"#0969da"),s=document.createElement("div");s.className="picker",s.setAttribute("role","dialog"),s.setAttribute("aria-label",o("iconPickerTitle"));let l=()=>n.onChange({icon:r,color:a}),h=document.createElement("div");h.className="picker-header";let c=document.createElement("span");c.className="picker-preview",c.append(B("folder",22));let u=document.createElement("strong");u.textContent=e.name;let v=C(o("done"),"close");v.addEventListener("click",d=>n.onClose(d.detail===0)),h.append(c,u,v);let y=document.createElement("div");y.className="picker-tabs",y.setAttribute("role","tablist");let x=document.createElement("button"),p=document.createElement("button");for(let[d,m]of[[x,"tabIcon"],[p,"tabColor"]])d.type="button",d.className="picker-tab",d.setAttribute("role","tab"),d.textContent=o(m),y.append(d);let k=document.createElement("div");k.className="picker-pane",k.setAttribute("role","tabpanel");let f=document.createElement("input");f.type="search",f.className="picker-search",f.placeholder=o("iconSearch"),f.setAttribute("aria-label",o("iconSearchLabel"));let w=document.createElement("div");w.className="picker-grid",k.append(f,w);let M=document.createElement("div");M.className="picker-pane",M.setAttribute("role","tabpanel");let g=document.createElement("div");g.className="color-area",g.tabIndex=0,g.setAttribute("role","slider"),g.setAttribute("aria-label",o("colorAreaLabel"));let S=document.createElement("span");S.className="color-thumb",g.append(S);let j=document.createElement("div");j.className="hue-bar",j.tabIndex=0,j.setAttribute("role","slider"),j.setAttribute("aria-label",o("colorHueLabel")),j.setAttribute("aria-valuemin","0"),j.setAttribute("aria-valuemax","360");let b=document.createElement("span");b.className="color-thumb",j.append(b);let A=document.createElement("div");A.className="swatches";let L=document.createElement("div");L.className="hex-row";let N=document.createElement("span");N.className="color-chip";let F=document.createElement("input");F.type="text",F.className="picker-hex",F.maxLength=7,F.placeholder="#1f6feb",F.spellcheck=!1,F.setAttribute("aria-label",o("colorCustomLabel"));let z=document.createElement("button");z.type="button",z.className="text-button color-clear",z.title=o("colorClearHint");let xe=document.createElement("span");xe.textContent=o("colorClear"),z.append(B("close",14),xe),L.append(N,F,z);let V=document.createElement("span");V.className="picker-hint",V.setAttribute("role","status"),M.append(g,j,A,L,V);let Xe=new Map([[x,k],[p,M]]),X=d=>{for(let[m,I]of Xe){let E=m===d;m.setAttribute("aria-selected",String(E)),m.tabIndex=E?0:-1,I.hidden=!E}};x.addEventListener("click",()=>X(x)),p.addEventListener("click",()=>X(p)),y.addEventListener("keydown",d=>{if(d.key!=="ArrowLeft"&&d.key!=="ArrowRight")return;d.preventDefault();let m=d.target===x?p:x;X(m),m.focus()});let Ze=()=>{let d=oe(i);g.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${ye(i.h)})`,S.style.left=`${i.s*100}%`,S.style.top=`${(1-i.v)*100}%`,S.style.background=d,b.style.left=`${i.h/360*100}%`,b.style.background=ye(i.h),j.setAttribute("aria-valuenow",String(Math.round(i.h))),g.setAttribute("aria-valuetext",`${o("colorSaturation")} ${Math.round(i.s*100)}%, ${o("colorBrightness")} ${Math.round(i.v*100)}%`),N.style.background=a??"",N.dataset.empty=String(!a),z.disabled=!a,g.dataset.active=String(!!a),j.dataset.active=String(!!a)},U=(d=!0)=>{for(let m of Array.from(s.querySelectorAll("[data-icon]")))m.setAttribute("aria-pressed",String((m.dataset.icon||null)===r));for(let m of Array.from(s.querySelectorAll("[data-color]")))m.setAttribute("aria-pressed",String(m.dataset.color===a));d&&(F.value=a??""),Ze(),c.querySelector("svg")?.replaceWith(we({...e,icon:r??void 0,color:a??void 0},22))},Me=()=>{w.replaceChildren();let d=f.value.trim().toLocaleLowerCase(),m=document.createElement("button");m.type="button",m.className="picker-cell",m.dataset.icon="",m.title=o("iconNone"),m.setAttribute("aria-label",o("iconNone")),m.append(B("folder",18)),m.addEventListener("click",()=>{r=null,U(),l()}),d||w.append(m);let I=0;for(let E of Be){let P=Object.entries(J).filter(([q,ie])=>ie.group===E&&(!d||q.replaceAll("-"," ").includes(d)));if(!P.length)continue;let ae=document.createElement("span");ae.className="picker-group",ae.textContent=o(`group${E}`),w.append(ae);for(let[q,ie]of P){I++;let O=document.createElement("button");O.type="button",O.className="picker-cell",O.dataset.icon=q,O.title=q,O.setAttribute("aria-label",q),O.append(ve(ie.body,18)),O.addEventListener("click",()=>{r=q,U(),l()}),w.append(O)}}if(!I){let E=document.createElement("span");E.className="picker-hint picker-empty",E.textContent=o("iconNoMatch"),w.append(E)}U()},Z=()=>{a=oe(i),V.textContent="",U(),l()},Le=(d,m)=>{let I=E=>{let P=d.getBoundingClientRect();m(re((E.clientX-P.left)/P.width),re((E.clientY-P.top)/P.height))};d.addEventListener("pointerdown",E=>{E.preventDefault(),d.focus(),d.setPointerCapture(E.pointerId),I(E);let P=()=>{d.removeEventListener("pointermove",I),d.removeEventListener("pointerup",P),d.removeEventListener("pointercancel",P)};d.addEventListener("pointermove",I),d.addEventListener("pointerup",P),d.addEventListener("pointercancel",P)})};Le(g,(d,m)=>{i={...i,s:d,v:1-m},Z()}),Le(j,d=>{i={...i,h:d*360},Z()}),g.addEventListener("keydown",d=>{let m=d.shiftKey?.1:.02,E={ArrowLeft:[-m,0],ArrowRight:[m,0],ArrowUp:[0,m],ArrowDown:[0,-m]}[d.key];E&&(d.preventDefault(),i={...i,s:re(i.s+E[0]),v:re(i.v+E[1])},Z())}),j.addEventListener("keydown",d=>{let m=d.shiftKey?30:5,I=d.key==="ArrowLeft"||d.key==="ArrowDown"?-m:d.key==="ArrowRight"||d.key==="ArrowUp"?m:0;I&&(d.preventDefault(),i={...i,h:(i.h+I+360)%360},Z())});for(let d of st){let m=document.createElement("button");m.type="button",m.className="swatch",m.dataset.color=d.value,m.style.background=d.value,m.title=d.value,m.setAttribute("aria-label",o("colorSwatch",{name:d.value})),m.addEventListener("click",()=>{a=d.value,i=te(d.value),V.textContent="",U(),l()}),A.append(m)}return z.addEventListener("click",()=>{a=null,V.textContent="",U(),l()}),F.addEventListener("input",()=>{let d=F.value.trim();if(!d){V.textContent="";return}let m=K(d.startsWith("#")?d:`#${d}`);if(!m){V.textContent=o("colorInvalid");return}V.textContent="",a=m,i=te(m),U(!1),l()}),f.addEventListener("input",Me),s.addEventListener("keydown",d=>{d.key==="Escape"&&(d.stopPropagation(),n.onClose(!0))}),s.append(h,y,k,M),n.parent.append(s),Me(),X(x),f.focus(),s}var _e=`:host {
  --bg: #f6f8fa;
  --panel-bg: #f6f8fa;
  --subtle: #ffffff;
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
  --bg: #161a22;
  --panel-bg: #161a22;
  --subtle: #1e232d;
  --text: #f0f6fc;
  --muted: #9198a1;
  --line: #3d444d;
  --accent: #4493f8;
  --hover: #272d38;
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
  flex: 1;
  min-height: 0;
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
.folder-glyph {
  display: inline-flex;
  flex: none;
  color: var(--muted);
}
.folder-glyph svg {
  width: 16px;
  height: 16px;
}
.picker {
  position: absolute;
  inset-inline: 10px;
  bottom: 62px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: min(430px, calc(100% - 140px));
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel-bg);
  box-shadow: 0 8px 28px #0005;
}
.picker-header {
  display: flex;
  align-items: center;
  gap: 8px;
}
.picker-header strong {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.picker-preview {
  display: inline-flex;
  color: var(--muted);
}
.picker-search,
.picker-hex {
  width: 100%;
  height: 30px;
  padding: 0 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--subtle);
  color: var(--text);
  font-size: 12px;
}
.picker-hex {
  flex: 1;
  min-width: 0;
  width: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(34px, 1fr));
  gap: 4px;
  min-height: 70px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--line) transparent;
}
.picker-group {
  grid-column: 1 / -1;
  margin-top: 4px;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.picker-cell {
  display: grid;
  place-items: center;
  height: 34px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--text);
}
.picker-cell:hover {
  background: var(--hover);
}
.picker-cell[aria-pressed="true"] {
  border-color: var(--accent);
  background: var(--subtle);
  color: var(--accent);
}
.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.swatch {
  width: 20px;
  height: 20px;
  border: 2px solid var(--panel-bg);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--line);
}
.swatch[aria-pressed="true"] {
  box-shadow: 0 0 0 2px var(--accent);
}
.picker-hint {
  color: var(--danger);
  font-size: 11px;
}
.picker-hint:empty {
  display: none;
}
.picker-empty {
  grid-column: 1 / -1;
  color: var(--muted);
}
.picker-tabs {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 8px;
  background: var(--subtle);
}
.picker-tab {
  flex: 1;
  height: 26px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}
.picker-tab[aria-selected="true"] {
  background: var(--panel-bg);
  color: var(--text);
  box-shadow: 0 0 0 1px var(--line);
}
.picker-pane {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.picker-pane[hidden] {
  display: none;
}
.color-area,
.hue-bar {
  position: relative;
  border-radius: 8px;
  touch-action: none;
  cursor: crosshair;
  box-shadow: 0 0 0 1px var(--line);
}
.color-area {
  height: 120px;
}
.hue-bar {
  height: 14px;
  border-radius: 7px;
  background: linear-gradient(
    to right,
    #f00,
    #ff0 17%,
    #0f0 33%,
    #0ff 50%,
    #00f 67%,
    #f0f 83%,
    #f00
  );
}
.color-area[data-active="false"],
.hue-bar[data-active="false"] {
  opacity: 0.55;
}
.color-thumb {
  position: absolute;
  width: 16px;
  height: 16px;
  translate: -50% -50%;
  border: 2px solid #fff;
  border-radius: 50%;
  box-shadow:
    0 0 0 1px #0007,
    0 1px 4px #0006;
  pointer-events: none;
}
.hue-bar .color-thumb {
  top: 50%;
}
.color-area:focus-visible,
.hue-bar:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.hex-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.color-chip {
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  box-shadow: 0 0 0 1px var(--line);
}
.color-chip[data-empty="true"] {
  background: repeating-conic-gradient(var(--hover) 0 25%, var(--subtle) 0 50%)
    0 0 / 10px 10px;
}
.color-clear {
  flex: none;
  min-height: 30px;
  padding: 3px 9px;
}
.color-clear:disabled {
  opacity: 0.45;
  cursor: default;
}
.color-clear:disabled:hover {
  border-color: var(--line);
  color: var(--text);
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
.folder-toggle > svg {
  flex: none;
  transition: transform 0.15s;
}
.folder-toggle[aria-expanded="true"] > svg {
  transform: rotate(90deg);
}
.folder-items {
  margin: 0;
  padding: 0 0 0 14px;
  list-style: none;
}
.folder[data-drop="into"] > .folder-header {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  background: var(--subtle);
}
.bookmark-row[data-drop="before"]::before,
.bookmark-row[data-drop="after"]::after,
.folder[data-drop="before"]::before,
.folder[data-drop="after"]::after {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  z-index: 3;
  height: 3px;
  border-radius: 2px;
  background: var(--accent);
  pointer-events: none;
}
[data-drop="before"]::before {
  top: -3px;
}
[data-drop="after"]::after {
  bottom: -3px;
}
.drop-end {
  display: none;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  margin: 6px 0 2px;
  padding: 8px 12px;
  border: 1px dashed var(--line);
  border-radius: 8px;
  color: var(--muted);
  font-size: 11px;
  text-align: center;
}
.bookmark-list[data-drag="bookmark"] .drop-end {
  display: flex;
}
.drop-end[data-drop="end"] {
  border-color: var(--accent);
  background: var(--subtle);
  color: var(--accent);
}
.icon-button.is-blocked {
  opacity: 0.32;
  cursor: default;
}
.icon-button.is-blocked:hover {
  background: transparent;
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
.bg-picker {
  display: grid;
  gap: 6px;
}
.bg-swatch {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--subtle);
  color: var(--text);
  font-size: 12px;
  text-align: start;
  cursor: pointer;
}
.bg-swatch:hover {
  background: var(--hover);
}
.bg-swatch[aria-pressed="true"] {
  border-color: var(--accent);
  box-shadow: inset 0 0 0 1px var(--accent);
}
.bg-dot {
  flex: none;
  width: 16px;
  height: 16px;
  border: 1px solid var(--line);
  border-radius: 50%;
}
.bg-custom input {
  flex: none;
  width: 16px;
  height: 16px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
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

.bookmark-list[data-drag] .row-actions {
  visibility: hidden;
  pointer-events: none;
}
`;var ne=class{host;root;panel;handle;list;search;searchBox;favorites;settingsView;settingsToggle;editor;editorStatus;editorDirty=!1;picker=null;lang="en";bindings=[];languageSelect;backgroundButtons=[];customBackground;panelTitle;count;addCurrent;pin;status;settings;bookmarks=[];folders=[];drag=null;dropMark=null;pointerY=0;scrollTimer=0;current=null;themeObserver;colorScheme=matchMedia("(prefers-color-scheme: dark)");resizeCleanup=null;oldPadding={left:"",right:""};tr(e,t){return D(this.lang,e,t)}bind(e){this.bindings.push(e),e()}label(e,t,o="text"){this.bind(()=>{let r=this.tr(t);o==="text"&&(e.textContent=r),(o==="label"||o==="both")&&e.setAttribute("aria-label",r),(o==="title"||o==="both")&&(e.title=r),o==="placeholder"&&(e.placeholder=r)})}applyLanguage(){let e=_(this.settings.language);if(!(e===this.lang&&this.bindings.length)){this.lang=e,document.documentElement.dataset.ghbLang=e,this.host.lang=e;for(let t of this.bindings)t();this.list&&(this.renderList(),this.renderSettings())}}constructor(e){this.settings=e.settings,this.lang=_(e.settings.language),this.bookmarks=e.bookmarks,this.folders=e.folders,this.host=document.createElement("gh-bookmarks"),this.root=this.host.attachShadow({mode:"closed"});let t=document.createElement("style");t.textContent=_e,this.root.append(t),this.handle=C("","bookmark","edge-handle"),this.label(this.handle,"openBookmarks","both"),this.handle.addEventListener("click",()=>{this.setSettings({open:!0},!0)}),this.handle.addEventListener("pointerdown",g=>this.startHandleDrag(g)),this.root.append(this.handle),this.panel=document.createElement("aside"),this.panel.className="panel",this.label(this.panel,"panelLabel","label"),this.panel.id="bookmarks-panel",this.root.append(this.panel);let o=document.createElement("header");o.className="panel-header";let r=document.createElement("div");r.className="brand";let a=document.createElement("span");a.className="brand-mark",a.append(B("bookmark",18));let i=document.createElement("div");i.className="brand-text";let s=document.createElement("span");s.className="eyebrow",this.label(s,"eyebrow");let l=document.createElement("strong");this.panelTitle=l,this.label(l,"title"),i.append(s,l),r.append(a,i);let h=document.createElement("div");h.className="header-actions",this.pin=C("","pin"),this.pin.addEventListener("click",()=>{this.setSettings({pinned:!this.settings.pinned})});let c=C("","arrow-left");c.classList.add("side-toggle"),c.addEventListener("click",()=>{this.setSettings({side:this.settings.side==="left"?"right":"left"})});let u=C("","close");this.label(u,"closeSidebar","both"),u.addEventListener("click",()=>{this.setSettings({open:!1},!0)}),h.append(this.pin,c,u),o.append(r,h),this.panel.append(o),this.searchBox=document.createElement("label"),this.searchBox.className="search",this.searchBox.append(B("search")),this.search=document.createElement("input"),this.search.type="search",this.label(this.search,"searchPlaceholder","placeholder"),this.label(this.search,"searchLabel","label"),this.search.addEventListener("input",()=>this.filter()),this.searchBox.append(this.search),this.panel.append(this.searchBox);let v=document.createElement("section");v.className="favorites",this.favorites=v;let y=document.createElement("div");y.className="section-header";let x=document.createElement("h2");this.label(x,"savedRepositories"),this.count=document.createElement("span"),this.count.className="count",y.append(x,this.count);let p=C("","folder-plus");p.classList.add("push-end"),this.label(p,"createFolder","both"),p.addEventListener("click",()=>{this.createFolder()}),y.append(p),this.list=document.createElement("ul"),this.list.className="bookmark-list",this.list.addEventListener("dragstart",g=>this.onDragStart(g)),this.list.addEventListener("dragenter",g=>this.onDragOver(g)),this.list.addEventListener("dragover",g=>this.onDragOver(g)),this.list.addEventListener("dragleave",g=>{let S=this.list.getBoundingClientRect();(g.clientX<S.left||g.clientX>S.right||g.clientY<S.top||g.clientY>S.bottom)&&this.clearDropMark()}),this.list.addEventListener("drop",g=>this.onDrop(g)),this.list.addEventListener("dragend",()=>this.clearDrag()),v.append(y,this.list),this.panel.append(v),this.settingsView=document.createElement("section"),this.settingsView.className="settings-view",this.settingsView.hidden=!0,this.editor=document.createElement("textarea"),this.editorStatus=document.createElement("p"),this.languageSelect=document.createElement("select"),this.buildSettingsView(),this.panel.append(this.settingsView);let k=document.createElement("footer");this.addCurrent=document.createElement("button"),this.addCurrent.type="button",this.addCurrent.className="add-current";let f=document.createElement("span");this.label(f,"addCurrent"),this.addCurrent.append(B("plus"),f),this.addCurrent.addEventListener("click",()=>{this.toggleCurrent()}),this.settingsToggle=C("","settings"),this.label(this.settingsToggle,"settingsAndData","both"),this.settingsToggle.addEventListener("click",()=>this.showSettings(this.settingsView.hidden));let w=C("","sun");this.label(w,"changeTheme","label"),w.addEventListener("click",()=>{this.setSettings({theme:this.host.dataset.theme==="dark"?"light":"dark"})}),w.dataset.action="theme",k.append(this.addCurrent,w,this.settingsToggle),this.panel.append(k);let M=document.createElement("div");M.className="resize",M.setAttribute("role","separator"),this.label(M,"resizeSidebar","label"),M.setAttribute("aria-orientation","vertical"),M.setAttribute("aria-valuemin","260"),M.setAttribute("aria-valuemax","520"),M.tabIndex=0,M.addEventListener("pointerdown",g=>this.startResize(g,M)),M.addEventListener("keydown",g=>{if(g.key!=="ArrowLeft"&&g.key!=="ArrowRight")return;g.preventDefault();let S=this.settings.side==="right"?-1:1;this.setSettings({width:this.settings.width+(g.key==="ArrowRight"?S:-S)*16})}),this.panel.append(M);for(let g of["keydown","keyup","keypress"])this.root.addEventListener(g,S=>S.stopPropagation());this.status=document.createElement("div"),this.status.className="sr-only",this.status.setAttribute("role","status"),this.status.setAttribute("aria-live","polite"),this.root.append(this.status),this.oldPadding={left:document.documentElement.style.paddingLeft,right:document.documentElement.style.paddingRight},document.body.append(this.host),this.themeObserver=new MutationObserver(()=>this.syncTheme()),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","data-dark-theme","class","style"]}),this.colorScheme.addEventListener("change",this.syncTheme),this.syncTheme(),this.render()}setCurrent(e){this.current?.id!==e?.id&&(this.current=e,this.render())}setState(e){let t=JSON.stringify(this.bookmarks)!==JSON.stringify(e.bookmarks),o=JSON.stringify(this.folders)!==JSON.stringify(e.folders);this.bookmarks=e.bookmarks,this.folders=e.folders,this.settings=e.settings,this.picker&&!this.folders.some(r=>r.id===this.picker?.folderId)&&this.closePicker(),(t||o)&&(this.renderList(),!this.settingsView.hidden&&!this.editorDirty&&this.loadEditor(!0)),this.renderSettings(),this.renderFooter()}announce(e){this.status.textContent=e}syncTheme=()=>{let e=document.documentElement,t=e.getAttribute("data-color-mode"),o=t==="dark"||t==="auto"&&this.colorScheme.matches||!t&&(e.getAttribute("data-dark-theme")!==null||getComputedStyle(e).colorScheme.includes("dark")),r=this.settings.theme==="auto"?o?"dark":"light":this.settings.theme;this.host.dataset.theme=r;let a=He(r==="dark"?this.settings.darkBackground:this.settings.lightBackground,r);this.host.style.setProperty("--bg",a.bg),this.host.style.setProperty("--panel-bg",a.bg),this.host.style.setProperty("--subtle",a.subtle),this.host.style.setProperty("--hover",a.hover),this.syncThemeButton(),this.syncBackgroundPicker()};syncThemeButton(){let e=this.root.querySelector('[data-action="theme"]');if(!e)return;let t=this.host.dataset.theme==="dark";e.title=this.tr(t?"themeToLight":"themeToDark"),e.replaceChildren(B(t?"sun":"moon"))}async setSettings(e,t=!1){this.settings={...this.settings,...e},this.renderSettings(),t&&(this.settings.open?this.search:this.handle).focus();try{await H({type:"settings",patch:e})}catch(o){this.announce(R(this.lang,o))}}buildSettingsView(){let e=document.createElement("div");e.className="section-header";let t=document.createElement("h2");this.label(t,"settingsTitle");let o=C("","bookmark");o.classList.add("push-end"),this.label(o,"backToBookmarks","both"),o.addEventListener("click",()=>this.showSettings(!1)),e.append(t,o);let r=document.createElement("div");r.className="settings-body";let a=f=>{let w=document.createElement("h3");return this.label(w,f),w},i=document.createElement("div");i.className="button-row";let s=this.textButton("exportJson","download");s.addEventListener("click",()=>this.exportJson());let l=this.textButton("importJson","upload");l.addEventListener("click",()=>{this.importFile()}),i.append(s,l);let h=document.createElement("p");h.className="hint",this.label(h,"jsonHint"),this.editor.className="json-editor",this.editor.spellcheck=!1,this.editor.rows=14,this.editor.wrap="off",this.label(this.editor,"jsonEditorLabel","label"),this.editor.addEventListener("input",()=>{this.editorDirty=!0,this.setEditorStatus("")});let c=document.createElement("div");c.className="button-row";let u=this.textButton("applyReplace");u.classList.add("primary"),u.addEventListener("click",()=>{this.applyEditor("replace")});let v=this.textButton("merge");v.addEventListener("click",()=>{this.applyEditor("merge")});let y=this.textButton("reset");y.addEventListener("click",()=>this.loadEditor()),c.append(u,v,y),this.editorStatus.className="form-status",this.editorStatus.setAttribute("role","status");let x=[["auto","languageAuto"],["en","languageEn"],["es","languageEs"]];for(let[f]of x)this.languageSelect.append(new Option("",f));this.languageSelect.className="language-select",this.label(this.languageSelect,"languageLabel","label"),this.bind(()=>{x.forEach(([,f],w)=>{let M=this.languageSelect.options[w];M&&(M.textContent=this.tr(f))})}),this.languageSelect.addEventListener("change",()=>{this.setSettings({language:this.languageSelect.value})});let p=document.createElement("p");p.className="hint",this.label(p,"bgHint");let k=this.textButton("manageHosts","settings");k.addEventListener("click",()=>{H({type:"open-options"}).catch(f=>this.setEditorStatus(R(this.lang,f),!0))}),r.append(a("backup"),i,a("editAsJson"),h,this.editor,c,this.editorStatus,a("background"),p,this.buildBackgroundPicker(),a("language"),this.languageSelect,a("githubEnterprise"),k),this.settingsView.append(e,r)}buildBackgroundPicker(){let e=document.createElement("div");e.className="bg-picker";for(let r of Ee){let a=document.createElement("button");a.type="button",a.className="bg-swatch";let i=document.createElement("span");i.className="bg-dot",i.style.background=r.hex;let s=document.createElement("span");this.label(s,r.key),a.append(i,s),a.addEventListener("click",()=>{this.chooseBackground(r.hex)}),this.backgroundButtons.push({element:a,hex:r.hex}),e.append(a)}let t=document.createElement("label");t.className="bg-swatch bg-custom",this.customBackground=document.createElement("input"),this.customBackground.type="color",this.customBackground.addEventListener("change",()=>{this.chooseBackground(this.customBackground.value)});let o=document.createElement("span");return this.label(o,"bgCustom"),t.append(this.customBackground,o),e.append(t),e}async chooseBackground(e){let t=Te(e);await this.setSettings({theme:t,...t==="dark"?{darkBackground:e}:{lightBackground:e}})}syncBackgroundPicker(){if(!this.backgroundButtons.length)return;let t=this.host.dataset.theme==="dark"?this.settings.darkBackground:this.settings.lightBackground;for(let{element:o,hex:r}of this.backgroundButtons)o.setAttribute("aria-pressed",String(r===t));this.customBackground.value=t}textButton(e,t){let o=document.createElement("button");o.type="button",o.className="text-button",t&&o.append(B(t,14));let r=document.createElement("span");return this.label(r,e),o.append(r),o}showSettings(e){this.closePicker(),this.settingsView.hidden=!e,this.favorites.hidden=e,this.searchBox.hidden=e,this.settingsToggle.setAttribute("aria-pressed",String(e)),e&&(this.loadEditor(),this.editor.focus())}loadEditor(e=!1){this.editor.value=ge(this.bookmarks,this.folders),this.editorDirty=!1,e||this.setEditorStatus("")}setEditorStatus(e,t=!1){this.editorStatus.textContent=e,t?this.editorStatus.dataset.state="error":delete this.editorStatus.dataset.state}exportJson(){let e=new Date().toISOString().slice(0,10);qe(this.root,`github-bookmarks-${e}.json`,ge(this.bookmarks,this.folders)),this.setEditorStatus(this.tr("exported",{items:Y(this.lang,"bookmark",this.bookmarks.length)}))}async importFile(){let e=await Ge(this.root);if(e){if(e.size>me*2){this.setEditorStatus(this.tr("fileTooLarge"),!0);return}try{this.editor.value=await e.text(),this.editorDirty=!0,this.setEditorStatus(this.tr("fileLoaded",{name:e.name}))}catch(t){this.setEditorStatus(R(this.lang,t),!0)}}}async applyEditor(e){try{let t=ke(this.editor.value),o=this.bookmarks.filter(a=>!t.bookmarks.some(i=>i.repo.id===a.id)).length;if(e==="replace"&&o>0&&!confirm(this.tr("confirmReplace",{items:Y(this.lang,"repository",o)})))return;let r=await H({type:"import",json:this.editor.value,mode:e});this.loadEditor(!0),this.setEditorStatus(this.tr(e==="merge"?"merged":"applied",{bookmarks:Y(this.lang,"bookmark",r.bookmarks),folders:Y(this.lang,"folder",r.folders)}))}catch(t){this.setEditorStatus(R(this.lang,t),!0)}}render(){this.renderList(),this.renderSettings(),this.renderFooter()}renderSettings(){this.host.dataset.open=String(this.settings.open),this.host.dataset.side=this.settings.side,this.host.style.setProperty("--panel-width",`${this.settings.width}px`),this.host.style.setProperty("--handle-ratio",String(this.settings.handleY/100)),this.syncTheme(),this.applyLanguage(),this.languageSelect.value=this.settings.language;let e=this.root.querySelector(".resize");e?.setAttribute("aria-valuenow",String(this.settings.width)),e?.setAttribute("aria-valuetext",this.tr("pixels",{n:this.settings.width})),this.handle.setAttribute("aria-expanded",String(this.settings.open)),this.handle.setAttribute("aria-controls",this.panel.id),this.panel.setAttribute("aria-hidden",String(!this.settings.open)),this.panel.inert=!this.settings.open,this.pin.setAttribute("aria-pressed",String(this.settings.pinned));let t=this.tr(this.settings.pinned?"unpinSidebar":"pinSidebar");this.pin.setAttribute("aria-label",t),this.pin.title=t;let o=this.root.querySelector(".side-toggle");if(o){let r=this.settings.side==="left"?"right":"left",a=this.tr(r==="left"?"moveSidebarLeft":"moveSidebarRight");o.setAttribute("aria-label",a),o.title=a,o.dataset.target!==r&&(o.dataset.target=r,$e(o,`arrow-${r}`))}document.documentElement.style.paddingLeft=this.settings.open&&this.settings.pinned&&this.settings.side==="left"?`${this.settings.width}px`:this.oldPadding.left,document.documentElement.style.paddingRight=this.settings.open&&this.settings.pinned&&this.settings.side==="right"?`${this.settings.width}px`:this.oldPadding.right}renderFooter(){this.addCurrent.hidden=!this.current||this.bookmarks.some(e=>e.id===this.current?.id)}filter(){this.renderList()}container(e){return e.folderId&&this.folders.some(t=>t.id===e.folderId)?e.folderId:null}siblings(e){return this.bookmarks.filter(t=>this.container(t)===e)}renderList(){this.clearDrag();let e=this.root.activeElement,t=e?.matches(":focus-visible")?e:null,o=t?.closest("[data-id]")?.getAttribute("data-id"),r=t?.dataset.action;this.list.replaceChildren(),this.count.textContent=String(this.bookmarks.length);let a=de(this.bookmarks,this.search.value),i=new Map;for(let h of a){let c=this.container(h),u=i.get(c)??[];u.push(h.id),i.set(c,u)}this.folders.forEach((h,c)=>this.list.append(this.folderGroup(h,a,c,i)));for(let h of a.filter(c=>this.container(c)===null))this.list.append(this.row(h,i.get(null)??[]));let s=document.createElement("li");s.className="drop-end",s.textContent=this.tr("dropUnfiled"),this.list.append(s);let l=document.createElement("li");l.className="empty",l.textContent=this.bookmarks.length?this.tr("emptyNoMatch"):this.tr("emptyNone"),l.hidden=a.length>0,this.list.append(l),o&&r&&this.list.querySelector(`[data-id="${CSS.escape(o)}"] [data-action="${r}"]`)?.focus()}block(e,t){e.setAttribute("aria-disabled",String(t)),e.classList.toggle("is-blocked",t)}folderGroup(e,t,o,r){let a=document.createElement("li");a.className="folder",a.dataset.id=`folder:${e.id}`,a.draggable=!0;let i=document.createElement("div");i.className="folder-header";let s=document.createElement("span");s.className="grip",s.title=this.tr("dragToMove"),s.append(B("grip"));let l=e.collapsed===!0,h=C(this.tr(l?"expand":"collapse",{name:e.name}),"chevron");h.classList.add("folder-toggle"),h.dataset.action="toggle",h.setAttribute("aria-expanded",String(!l));let c=document.createElement("span");c.className="folder-glyph",c.append(we(e,16));let u=document.createElement("span");u.className="folder-name",u.textContent=e.name,h.append(c,u),h.addEventListener("click",()=>{this.toggleFolder(e)});let v=document.createElement("div");v.className="row-actions";let y=C(this.tr("moveFolderUp",{name:e.name}),"up");y.dataset.action="up",this.block(y,o===0),y.addEventListener("click",()=>{this.moveFolderBy(e.id,-1)});let x=C(this.tr("moveFolderDown",{name:e.name}),"down");x.dataset.action="down",this.block(x,o===this.folders.length-1),x.addEventListener("click",()=>{this.moveFolderBy(e.id,1)});let p=C(this.tr("deleteFolder",{name:e.name}),"trash");p.dataset.action="remove",p.addEventListener("click",()=>{H({type:"remove-folder",id:e.id})});let k=C(this.tr("renameFolder",{name:e.name}),"edit");k.dataset.action="rename",k.addEventListener("click",()=>{this.renameFolder(e)});let f=C(this.tr("styleFolder",{name:e.name}),"palette");f.dataset.action="style",f.addEventListener("click",()=>this.openPicker(e)),v.append(f,k,y,x,p),this.releaseMouseFocus(v),i.append(s,h,v);let w=document.createElement("ul");if(w.className="folder-items",!l||this.search.value)for(let M of t.filter(g=>this.container(g)===e.id))w.append(this.row(M,r.get(e.id)??[]));return a.append(i,w),a}row(e,t){let o=document.createElement("li");o.className="bookmark-row",o.dataset.id=e.id,e.id===this.current?.id&&(o.dataset.active="true"),o.draggable=!0;let r=document.createElement("span");r.className="grip",r.title=this.tr("dragToMove"),r.append(B("grip"));let a=document.createElement("a");a.href=e.url,a.draggable=!1,a.className="repo-link",a.dataset.action="link";let i=document.createElement("strong");i.textContent=e.label||`${e.owner} / ${e.name}`,i.title=i.textContent;let s=document.createElement("small");s.textContent=new URL(e.origin).hostname,a.append(i,s);let l=document.createElement("div");l.className="row-actions";let h=t.indexOf(e.id),c=C(this.tr("moveUp",{name:e.name}),"up");c.dataset.action="up",this.block(c,h<=0),c.addEventListener("click",()=>{this.moveBy(e.id,-1)});let u=C(this.tr("moveDown",{name:e.name}),"down");u.dataset.action="down",this.block(u,h<0||h>=t.length-1),u.addEventListener("click",()=>{this.moveBy(e.id,1)});let v=C(this.tr("remove",{name:e.name}),"trash");v.dataset.action="remove",v.addEventListener("click",()=>{this.remove(e.id)});let y=C(this.tr("rename",{name:e.name}),"edit");return y.dataset.action="rename",y.addEventListener("click",()=>{this.rename(e)}),l.append(y,c,u,v),this.releaseMouseFocus(l),o.append(r,a,l),o}async toggleFolder(e){let t=e.collapsed!==!0;this.setCollapsed(e.id,t),this.renderList();try{await H({type:"collapse-folder",id:e.id,collapsed:t})}catch(o){this.setCollapsed(e.id,!t),this.renderList(),this.announce(R(this.lang,o))}}setCollapsed(e,t){this.folders=this.folders.map(o=>{if(o.id!==e)return o;let r={...o};return t?r.collapsed=!0:delete r.collapsed,r})}onDragStart(e){let t=e.target;if(!(t instanceof HTMLElement))return;let o=t.closest(".bookmark-row"),r=t.closest(".folder"),a=null,i=null;o?.dataset.id?(a={kind:"bookmark",id:o.dataset.id},i=o):r?.dataset.id?.startsWith("folder:")&&(a={kind:"folder",id:r.dataset.id.slice(7)},i=r),!(!a||!i)&&(e.dataTransfer&&(e.dataTransfer.clearData(),e.dataTransfer.setData("application/x-github-bookmarks",a.id),e.dataTransfer.effectAllowed="move"),i.classList.add("dragging"),this.drag=a,window.setTimeout(()=>{this.drag&&(this.list.dataset.drag=this.drag.kind)},0))}dropAt(e){let t=this.drag;if(!t)return null;let o={kind:t.kind,folderId:null,beforeId:null,mark:null,where:"none"};if(t.kind==="folder"){let p=Array.from(this.list.querySelectorAll(".folder")).filter(M=>M.dataset.id!==`folder:${t.id}`),k=null;for(let M of p){let g=M.querySelector(".folder-header")?.getBoundingClientRect();if(g&&e<g.top+g.height/2){k=M;break}}let f=k?.dataset.id?.slice(7)??null;if(ce(this.folders,t.id,f)===this.folders)return o;let w=k??p[p.length-1]??null;return{kind:"folder",folderId:null,beforeId:f,mark:w,where:k?"before":"after"}}let r=Array.from(this.list.querySelectorAll(".bookmark-row, .folder-header, .drop-end")).map(p=>({element:p,box:p.getBoundingClientRect()})).filter(p=>p.box.height>0),a,i=1/0;for(let p of r){let k=e<p.box.top?p.box.top-e:e>p.box.bottom?e-p.box.bottom:0;k<i&&(a=p,i=k)}if(!a)return o;let s=(p,k,f,w)=>pe(this.bookmarks,t.id,p,k)===this.bookmarks?o:{kind:"bookmark",folderId:p,beforeId:k,mark:f,where:w},{element:l,box:h}=a;if(l.classList.contains("drop-end"))return s(null,null,l,"end");if(l.classList.contains("folder-header")){let p=l.closest(".folder"),k=p?.dataset.id?.slice(7)??null;if(!p||!k)return o;let f=this.siblings(k).find(w=>w.id!==t.id);return s(k,f?.id??null,p,"into")}let c=this.bookmarks.find(p=>p.id===l.dataset.id);if(!c)return o;let u=this.container(c),v=e<h.top+h.height/2,y=this.siblings(u).filter(p=>p.id!==t.id),x=y[y.findIndex(p=>p.id===c.id)+1];return s(u,v?c.id:x?.id??null,l,v?"before":"after")}showDrop(e){let t=e&&e.where!=="none"?e.mark:null;this.dropMark?.element===t&&this.dropMark?.where===e?.where||(this.clearDropMark(),t&&e&&(t.dataset.drop=e.where,this.dropMark={element:t,where:e.where}))}autoScroll(){let e=this.list.getBoundingClientRect(),t=44,o=0;if(this.pointerY<e.top+t?o=-Math.ceil((e.top+t-this.pointerY)/t*16):this.pointerY>e.bottom-t&&(o=Math.ceil((this.pointerY-(e.bottom-t))/t*16)),!o)return;let r=this.list.scrollTop;this.list.scrollTop+=o,this.list.scrollTop!==r&&this.showDrop(this.dropAt(this.pointerY))}onDragOver(e){this.drag&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this.pointerY=e.clientY,this.showDrop(this.dropAt(e.clientY)),this.scrollTimer||(this.scrollTimer=window.setInterval(()=>this.autoScroll(),40)))}onDrop(e){let t=this.drag,o=this.dropAt(e.clientY);this.clearDrag(),!(!o||!t||o.where==="none")&&(e.preventDefault(),t.kind==="bookmark"?this.placeBookmark(t.id,o.folderId,o.beforeId):this.placeFolder(t.id,o.beforeId))}clearDropMark(){this.dropMark&&delete this.dropMark.element.dataset.drop,this.dropMark=null}clearDrag(){this.clearDropMark(),this.drag=null,window.clearInterval(this.scrollTimer),this.scrollTimer=0,delete this.list.dataset.drag;for(let e of Array.from(this.list.querySelectorAll(".dragging")))e.classList.remove("dragging")}async placeBookmark(e,t,o){let r=this.bookmarks.find(i=>i.id===e),a=!!r&&this.container(r)!==t;try{await H({type:"place-bookmark",id:e,folderId:t,beforeId:o});let i=this.folders.find(s=>s.id===t);this.announce(a?i?this.tr("movedToFolder",{folder:i.name}):this.tr("movedToRoot"):this.tr("bookmarkMoved"))}catch(i){this.announce(R(this.lang,i))}}async placeFolder(e,t){try{await H({type:"place-folder",id:e,beforeId:t}),this.announce(this.tr("folderMoved"))}catch(o){this.announce(R(this.lang,o))}}async moveFolderBy(e,t){let o=this.folders.findIndex(s=>s.id===e),r=this.folders[o+t];if(o<0||!r)return;let a=this.folders.filter(s=>s.id!==e),i=a.findIndex(s=>s.id===r.id);await this.placeFolder(e,t<0?r.id:a[i+1]?.id??null)}async moveBy(e,t){let o=this.bookmarks.find(u=>u.id===e);if(!o)return;let r=this.container(o),a=new Set(de(this.bookmarks,this.search.value).map(u=>u.id)),i=this.siblings(r),s=i.filter(u=>a.has(u.id)),l=s[s.findIndex(u=>u.id===e)+t];if(!l)return;let h=i.filter(u=>u.id!==e),c=h.findIndex(u=>u.id===l.id);await this.placeBookmark(e,r,t<0?l.id:h[c+1]?.id??null)}async remove(e){try{await H({type:"remove",id:e}),this.announce(this.tr("bookmarkRemoved"))}catch(t){this.announce(R(this.lang,t))}}async toggleCurrent(){if(this.current)try{await H({type:"toggle",url:this.current.url}),this.announce(this.tr("repositorySaved"))}catch(e){this.announce(R(this.lang,e))}}async rename(e){let t=prompt(this.tr("promptRename"),e.label??`${e.owner} / ${e.name}`);t!==null&&await H({type:"rename",id:e.id,label:t})}releaseMouseFocus(e){e.addEventListener("click",t=>{t.detail>0&&t.target.closest("button")?.blur()})}closePicker(){this.picker?.dismiss(),this.picker?.element.remove(),this.picker=null}openPicker(e){let t=this.picker?.folderId;if(this.closePicker(),t===e.id)return;let o=Je({parent:this.panel,folder:e,lang:this.lang,onChange:s=>{H({type:"style-folder",id:e.id,...s}).catch(l=>this.announce(R(this.lang,l)))},onClose:s=>{this.closePicker(),s&&this.root.querySelector(`[data-id="folder:${CSS.escape(e.id)}"] [data-action="style"]`)?.focus()}}),r=s=>s.composedPath().some(l=>l===o||l instanceof HTMLElement&&l.dataset.action==="style"),a=s=>{r(s)||this.closePicker()},i=s=>{s.target!==this.host&&this.closePicker()};this.root.addEventListener("pointerdown",a),document.addEventListener("pointerdown",i),this.picker={folderId:e.id,element:o,dismiss:()=>{this.root.removeEventListener("pointerdown",a),document.removeEventListener("pointerdown",i)}}}async renameFolder(e){let t=prompt(this.tr("promptRenameFolder"),e.name);if(!(t===null||!t.trim()||t.trim()===e.name))try{await H({type:"rename-folder",id:e.id,name:t.trim().slice(0,100)})}catch(o){alert(R(this.lang,o))}}async createFolder(){let e=prompt(this.tr("promptFolder"));e?.trim()&&await H({type:"add-folder",name:e.trim().slice(0,100)})}startHandleDrag(e){if(e.button!==0)return;let t=e.clientX,o=e.clientY,r=!1;this.handle.setPointerCapture(e.pointerId);let a=s=>{if(Math.abs(s.clientY-o)+Math.abs(s.clientX-t)>6&&(r=!0),!r)return;let l=(s.clientY-36)/Math.max(1,innerHeight-72);this.settings.handleY=Math.max(0,Math.min(1,l))*100,this.settings.side=s.clientX<innerWidth/2?"left":"right",this.renderSettings()},i=()=>{if(this.handle.removeEventListener("pointermove",a),this.handle.removeEventListener("pointerup",i),this.handle.removeEventListener("pointercancel",i),r){let s=l=>l.stopImmediatePropagation();this.handle.addEventListener("click",s,{capture:!0}),window.setTimeout(()=>this.handle.removeEventListener("click",s,!0),0),this.setSettings({handleY:this.settings.handleY,side:this.settings.side})}};this.handle.addEventListener("pointermove",a),this.handle.addEventListener("pointerup",i),this.handle.addEventListener("pointercancel",i)}startResize(e,t){if(e.button!==0)return;e.preventDefault(),t.setPointerCapture(e.pointerId);let o=e.clientX,r=this.settings.width,a=s=>{let l=this.settings.side==="right"?-1:1;this.settings.width=Math.max(260,Math.min(520,r+(s.clientX-o)*l)),this.renderSettings()},i=()=>{t.removeEventListener("pointermove",a),t.removeEventListener("pointerup",i),t.removeEventListener("pointercancel",i),this.setSettings({width:this.settings.width})};t.addEventListener("pointermove",a),t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),this.resizeCleanup=i}destroy(){this.closePicker(),this.resizeCleanup?.(),this.themeObserver.disconnect(),this.colorScheme.removeEventListener("change",this.syncTheme),document.documentElement.style.paddingLeft=this.oldPadding.left,document.documentElement.style.paddingRight=this.oldPadding.right,this.host.remove()}};var Ye=`.ghb-action-wrap {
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
`;var ct=['[data-testid="repo-header-actions"]',"ul.pagehead-actions",".pagehead-actions"],pt=["#repository-container-header ul",'[data-testid="repository-container-header"] .d-flex',"#repository-container-header",'[data-testid="repository-container-header"]',"#repo-title-component"];document.querySelector("gh-bookmarks")||ut();async function ut(){let n;try{n=await H({type:"state"})}catch{return}if(document.querySelector("gh-bookmarks"))return;let e=new ne(n),t=document.createElement("style");t.dataset.ghb="button",t.textContent=Ye,document.head.append(t);let o=null,r=null,a=null,i="",s=0,l=!1,h=0;function c(){return location.pathname.split("/").filter(Boolean).length===2}function u(){let b=G(location.href);return b&&Re(document,b)?b:null}function v(b){for(let A of b){let L=Array.from(document.querySelectorAll(A)).find(N=>N.getClientRects().length>0);if(L)return L}return null}function y(){let b=v(ct);if(b||!c())return b;let A=v(pt);if(A)return A;let L=Array.from(document.querySelectorAll("header h1, .repohead h1, .pagehead h1, h1")).find(N=>N.textContent?.toLocaleLowerCase().includes(o?.name.toLocaleLowerCase()??"\0"));return L?.closest("header, .repohead, .pagehead")??L?.parentElement??(l?document.body:null)}function x(){return!!a?.isConnected&&!!r?.isConnected&&a.parentElement===y()}let p=()=>_(n.settings.language),k=b=>D(p(),b);function f(){if(!r||!o)return;let b=n.bookmarks.some(L=>L.id===o?.id);r.setAttribute("aria-pressed",String(b)),r.setAttribute("aria-label",k(b?"removeFromFavorites":"addToFavorites")),r.title=k(b?"removeFromFavorites":"addToFavorites");let A=r.querySelector(".ghb-label");A&&(A.textContent=k(b?"favorited":"addFavorite")),r.classList.toggle("ghb-saved",b)}function w(){a?.remove(),a=null,r=null}function M(){let b=o?y():null;if(!b){w();return}if(a?.isConnected&&a.parentElement===b){f();return}w();let A=b.tagName==="UL";a=document.createElement(A?"li":"span"),a.className=b===document.body?"ghb-action-wrap ghb-floating":"ghb-action-wrap",r=document.createElement("button"),r.type="button",r.className="ghb-action",r.append(B("bookmark"),Object.assign(document.createElement("span"),{className:"ghb-label"})),r.addEventListener("click",async L=>{if(L.preventDefault(),L.stopPropagation(),!o)return;let N=o,F=n.bookmarks.some(z=>z.id===N.id);n.bookmarks=F?n.bookmarks.filter(z=>z.id!==N.id):[{...N,addedAt:Date.now()},...n.bookmarks],f(),e.setState(n),e.announce(k(F?"repositoryRemoved":"repositorySaved"));try{await H({type:"toggle",url:N.url})}catch(z){n=await fe(),e.setState(n),f(),e.announce(R(p(),z))}}),a.append(r),b.append(a),f()}function g(){let b=location.href,A=u(),L=b!==i||o?.id!==A?.id;i=b,o=A,L&&e.setCurrent(A),L&&(l=!1,window.clearTimeout(h),h=0),(L||o&&!x())&&M(),o&&c()&&!x()&&!l&&!h&&(h=window.setTimeout(()=>{h=0,l=!0,g()},2500))}function S(){s||(s=window.setTimeout(()=>{s=0,g()},90))}g();let j=new MutationObserver(S);j.observe(document.body,{childList:!0,subtree:!0});for(let b of["turbo:load","turbo:render","soft-nav:end","pjax:end","popstate"])window.addEventListener(b,S);chrome.storage.onChanged.addListener((b,A)=>{A!=="local"||!["bookmarks","settings","hosts","folders"].some(L=>L in b)||fe().then(L=>{n=L,e.setState(n),f()})}),window.addEventListener("pageshow",b=>{b.persisted&&S()}),window.addEventListener("pagehide",b=>{b.persisted||(j.disconnect(),window.clearTimeout(s),window.clearTimeout(h),e.destroy(),w(),t.remove())})}})();
