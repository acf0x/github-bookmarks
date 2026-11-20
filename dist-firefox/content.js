const chrome = globalThis.browser ?? globalThis.chrome;
"use strict";(()=>{var te=["folders","cloud","security","code","data","work","misc"],z={folder:{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'},"folder-open":{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'},"folder-git-2":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/></g>'},"folder-code":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 10.5L8 13l2 2.5m4-5l2 2.5l-2 2.5"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></g>'},"folder-cog":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3m-7.695 8.23l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924m1.624-3.92l.924-.383m-.924 2.679l.924.383"/><circle cx="18" cy="18" r="3"/></g>'},"folder-lock":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="5" x="14" y="17" rx="1"/><path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"/><path d="M20 17v-2a2 2 0 1 0-4 0v2"/></g>'},"folder-heart":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417"/><path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"/></g>'},"folder-archive":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="15" cy="19" r="2"/><path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1m5.9-9v-1m0 7v-2"/></g>'},archive:{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4"/></g>'},"file-text":{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8"/></g>'},"book-open":{group:"folders",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v16m8.001-2A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2z"/>'},notebook:{group:"folders",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 6h4m-4 4h4m-4 4h4m-4 4h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/></g>'},cloud:{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>'},"cloud-cog":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10.852 19.772l-.383.924m2.679-6.468l.383-.923m-.383 6.467a3 3 0 1 0-2.296-5.544l-.383-.923"/><path d="m13.53 20.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383"/><path d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2m-10.772-.348l-.923-.383m.923 2.679l-.923.383"/></g>'},"cloud-upload":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17l4-4l4 4"/></g>'},server:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><path d="M6 6h.01M6 18h.01"/></g>'},"server-cog":{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10.852 14.772l-.383.923m2.679-.923a3 3 0 1 0-2.296-5.544l-.383-.923m2.679.923l.383-.923"/><path d="m13.53 15.696l-.382-.924a3 3 0 1 1-2.296-5.544m3.92 1.624l.923-.383m-.923 2.679l.923.383"/><path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5m-15 4H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5M6 18h.01M6 6h.01m3.218 4.852l-.923-.383m.923 2.679l-.923.383"/></g>'},database:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>'},"hard-drive":{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 16h.01m-7.798-4.423a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zm19.734.436H2.054M6 16h.01"/>'},network:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="6" height="6" x="16" y="16" rx="1"/><rect width="6" height="6" x="2" y="16" rx="1"/><rect width="6" height="6" x="9" y="2" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3m-7-4V8"/></g>'},globe:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20"/></g>'},router:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6m4.01 0H10m5-8v4m2.84-6.83a4 4 0 0 0-5.66 0m8.48-2.83a8 8 0 0 0-11.31 0"/></g>'},wifi:{group:"cloud",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0m-10.5 3.57a5 5 0 0 1 7 0"/>'},container:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/><path d="M10 21.9V14L2.1 9.1M10 14l11.9-6.9M14 19.8v-8.1m4 5.8V9.4"/></g>'},boxes:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3m-5 3v5.17m5-8.17V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zm5 3l-5-3m5 3l4.74-2.85M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3l5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8"/></g>'},package:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12"/><path d="M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15"/></g>'},layers:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></g>'},cpu:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"/><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="8" height="8" x="8" y="8" rx="1"/></g>'},microchip:{group:"cloud",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12h4m-4 5h4M10 7h4m4 5h2m-2 6h2M18 6h2M4 12h2m-2 6h2M4 6h2"/><rect width="12" height="20" x="6" y="2" rx="2"/></g>'},shield:{group:"security",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'},"shield-check":{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12l2 2l4-4"/></g>'},lock:{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></g>'},"key-round":{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></g>'},bug:{group:"security",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v-9m2-4a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4zm.12-3.12L16 2"/><path d="M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13"/></g>'},"git-branch":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/></g>'},"git-merge":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></g>'},"git-pull-request":{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/></g>'},github:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></g>'},terminal:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19h8M4 17l6-6l-6-6"/>'},code:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16 18l6-6l-6-6M8 6l-6 6l6 6"/>'},braces:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1m8 0h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'},workflow:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></g>'},rocket:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/></g>'},zap:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>'},wrench:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>'},hammer:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m15 12l-9.373 9.373a1 1 0 0 1-3.001-3L12 9m6 6l4-4"/><path d="m21.5 11.5l-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></g>'},settings:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></g>'},"flask-conical":{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7"/>'},"test-tube":{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2m-1 0h7m-1 14h-5"/>'},bot:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2m16 0h2m-7-1v2m-6-2v2"/></g>'},brain:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.707-6.706A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294"/><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.465"/><path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.465"/><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/></g>'},sparkles:{group:"code",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/></g>'},puzzle:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.39 4.39a1 1 0 0 0 1.68-.474a2.5 2.5 0 1 1 3.014 3.015a1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474a2.5 2.5 0 1 0-3.014 3.015a1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474a2.5 2.5 0 1 1-3.014-3.015a1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474a2.5 2.5 0 1 0 3.014-3.015a1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>'},plug:{group:"code",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22v-5m3-9V2m2 6a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2"/>'},"chart-bar":{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v16a2 2 0 0 0 2 2h16M7 16h8m-8-5h12M7 6h3"/>'},"chart-line":{group:"data",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9l-5 5l-4-4l-3 3"/></g>'},"chart-pie":{group:"data",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></g>'},activity:{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>'},gauge:{group:"data",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 14l4-4M3.34 19a10 10 0 1 1 17.32 0"/>'},"building-2":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 12h4m-4-4h4m0 13v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/></g>'},factory:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zm5-3h.01"/>'},landmark:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 18v-7m1.119-8.795a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949zM14 18v-7m4 7v-7M3 22h18M6 18v-7"/>'},store:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5m8.774-10.69a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.451 0a1.12 1.12 0 0 0-1.548 0a2.5 2.5 0 0 1-3.452 0a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/></g>'},briefcase:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></g>'},users:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></g>'},user:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>'},mail:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></g>'},"message-square":{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>'},bell:{group:"work",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'},calendar:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 2v3m8-3v3"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></g>'},clock:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></g>'},wallet:{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></g>'},"credit-card":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20M6 14h2"/></g>'},"shopping-cart":{group:"work",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></g>'},star:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>'},heart:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'},bookmark:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>'},flag:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>'},tag:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></g>'},house:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></g>'},map:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"/>'},compass:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></g>'},link:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>'},lightbulb:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4"/>'},flame:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>'},leaf:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 20a10 10 0 0 0 10-10a25.9 25.9 0 0 0-1.04-7.281a1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/></g>'},sun:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></g>'},moon:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'},snowflake:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m8 14l1.25-2.5L18 18M14 4l1.25 2.5L18 6"/><path d="m17 21l-3-6h-4m7-12l-3 6l1.5 3M2 12h6.5L10 9m10 1l-1.5 2l1.5 2"/><path d="M22 12h-6.5L14 15M4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h4"/></g>'},palette:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></g>'},image:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g>'},music:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></g>'},video:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/></g>'},"gamepad-2":{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 11h4M8 9v4m7-1h.01M18 10h.01m-.69-5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>'},smartphone:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></g>'},monitor:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/></g>'},laptop:{group:"misc",body:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2zm2.054 10.987H3.946"/>'},anchor:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 6v16m7-9l2-1a9 9 0 0 1-18 0l2 1m4-2h6"/><circle cx="12" cy="4" r="2"/></g>'},"graduation-cap":{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></g>'},trophy:{group:"misc",body:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 14.66V17a1 1 0 0 1-1 1a2 2 0 0 0-2 2v2m7-7.34V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2m.916-12H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></g>'}};var O={open:!1,pinned:!1,side:"right",width:320,handleY:40,theme:"auto",language:"auto"},ve=new Set(["about","account","apps","codespaces","collections","dashboard","enterprises","events","explore","features","gist","issues","login","logout","marketplace","new","notifications","organizations","orgs","pricing","pulls","search","security","sessions","settings","signup","sponsors","stars","team","topics","trending","users"]),oe=/^[A-Za-z0-9_.-]+$/;function I(n){let e;try{e=new URL(n)}catch{return null}if(e.protocol!=="https:"||e.username||e.password||e.port)return null;let o=e.pathname.split("/").filter(Boolean),t=o[0],r=o[1];if(!t||!r||!oe.test(t)||!oe.test(r)||ve.has(t.toLowerCase())||r==="."||r==="..")return null;let a=e.origin.toLowerCase();return{id:`${a}/${t.toLowerCase()}/${r.toLowerCase()}`,origin:a,owner:t,name:r,url:`${a}/${t}/${r}`}}function re(n,e){let o=n.querySelector('meta[name="octolytics-dimension-repository_nwo"]')?.content;return o?o.trim().toLocaleLowerCase()===`${e.owner}/${e.name}`.toLocaleLowerCase():n.querySelector('meta[name="octolytics-dimension-repository_id"], #repository-container-header, [data-testid="repository-container-header"], [data-testid="repo-header-actions"]')?n.querySelector('[data-testid="repo-header-actions"], #repository-container-header')?!0:Array.from(n.querySelectorAll("header h1, .repohead h1, .pagehead h1, #repository-container-header h1")).some(r=>r.textContent?.toLocaleLowerCase().includes(e.name.toLocaleLowerCase())):!1}function ne(n,e){let o=e.trim().toLocaleLowerCase();return o?n.filter(t=>`${t.owner} ${t.name} ${t.label??""} ${new URL(t.origin).hostname}`.toLocaleLowerCase().includes(o)):n}function ae(n){let e=n&&typeof n=="object"?n:{};return{open:typeof e.open=="boolean"?e.open:O.open,pinned:typeof e.pinned=="boolean"?e.pinned:O.pinned,side:e.side==="left"?"left":"right",width:typeof e.width=="number"&&Number.isFinite(e.width)?Math.max(260,Math.min(520,Math.round(e.width))):O.width,handleY:typeof e.handleY=="number"&&Number.isFinite(e.handleY)?Math.max(0,Math.min(100,e.handleY)):O.handleY,theme:e.theme==="dark"||e.theme==="light"?e.theme:"auto",language:e.language==="en"||e.language==="es"?e.language:"auto"}}function ie(n){if(!Array.isArray(n))return[];let e=new Set,o=[];for(let t of n){if(!t||typeof t!="object"||typeof t.url!="string")continue;let r=I(t.url);!r||e.has(r.id)||typeof t.addedAt!="number"||(e.add(r.id),o.push({...r,addedAt:t.addedAt,...typeof t.label=="string"&&t.label.trim()?{label:t.label.trim().slice(0,100)}:{},...typeof t.folderId=="string"?{folderId:t.folderId}:{}}))}return o}var ye=/^#[0-9a-f]{6}$/i;function P(n){if(typeof n!="string")return;let e=n.trim();return/^#[0-9a-f]{3}$/i.test(e)?`#${[...e.slice(1)].map(o=>o+o).join("")}`.toLowerCase():ye.test(e)?e.toLowerCase():void 0}function U(n){return typeof n=="string"&&Object.hasOwn(z,n)?n:void 0}function se(n){if(!Array.isArray(n))return[];let e=new Set,o=[];for(let t of n){if(!t||typeof t.id!="string"||typeof t.name!="string"||!t.id||!t.name.trim()||e.has(t.id))continue;e.add(t.id);let r=U(t.icon),a=P(t.color);o.push({id:t.id,name:t.name.trim().slice(0,100),...r?{icon:r}:{},...a?{color:a}:{}})}return o}var we={openBookmarks:"Open bookmarks",panelLabel:"Repository bookmarks",eyebrow:"YOUR WORKSPACE",title:"Bookmarks",pinSidebar:"Pin sidebar",unpinSidebar:"Unpin sidebar",moveSidebarLeft:"Move sidebar to left",moveSidebarRight:"Move sidebar to right",closeSidebar:"Close sidebar",searchPlaceholder:"Find a repository\u2026",searchLabel:"Search bookmarks",savedRepositories:"SAVED REPOSITORIES",createFolder:"Create folder",addCurrent:"Add current repository",settingsAndData:"Settings and data",changeTheme:"Change theme",themeToLight:"Switch to light theme",themeToDark:"Switch to dark theme",resizeSidebar:"Resize bookmarks sidebar",pixels:"{n} pixels",settingsTitle:"SETTINGS & DATA",backToBookmarks:"Back to bookmarks",backup:"Backup",exportJson:"Export JSON",importJson:"Import JSON\u2026",editAsJson:"Edit as JSON",jsonHint:'Edit the list directly. Only "url" is required; folders are referenced by name. A plain array of URLs also works.',jsonEditorLabel:"Bookmarks as JSON",applyReplace:"Apply (replace)",merge:"Merge",reset:"Reset",language:"Language",languageLabel:"Interface language",languageAuto:"Automatic (browser)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Manage Enterprise hosts",exported:"Exported: {items}.",fileTooLarge:"That file is too large to import.",fileLoaded:"Loaded {name}. Review it, then press Apply or Merge.",confirmReplace:"Applying this JSON removes {items}. Continue?",merged:"Merged: {bookmarks}, {folders}.",applied:"Applied: {bookmarks}, {folders}.",imported:"Imported: {bookmarks}, {folders}.",confirmReplaceFile:"Replace your current list with the contents of {name}?",bookmarkOne:"bookmark",bookmarkOther:"bookmarks",folderOne:"folder",folderOther:"folders",repositoryOne:"saved repository",repositoryOther:"saved repositories",expand:"Expand {name}",collapse:"Collapse {name}",deleteFolder:"Delete folder {name}",renameFolder:"Rename folder {name}",styleFolder:"Icon and color of folder {name}",iconPickerTitle:"Folder icon and color",iconNone:"No icon",iconSearch:"Search icons\u2026",iconSearchLabel:"Search folder icons",iconNoMatch:"No icons match.",colorLabel:"Color",colorNone:"No color",colorCustom:"Custom color",colorCustomLabel:"Custom color (hex)",colorInvalid:"Use a hex color such as #1f6feb.",colorSwatch:"Color {name}",done:"Done",groupfolders:"Folders",groupcloud:"Cloud & infra",groupsecurity:"Security",groupcode:"Code & tools",groupdata:"Data",groupwork:"Work",groupmisc:"Other",errBadIcon:"Unknown folder icon",errBadColor:"Invalid color",promptRenameFolder:"Folder name",errFolderExists:"A folder with that name already exists",moveFolderUp:"Move folder {name} up",moveFolderDown:"Move folder {name} down",moveUp:"Move {name} up",moveDown:"Move {name} down",remove:"Remove {name}",rename:"Rename {name}",folderFor:"Folder for {name}",noFolder:"No folder",emptyNoMatch:"No repositories match your search.",emptyNone:"No bookmarks yet. Open a repository and save it here.",promptRename:"Bookmark name (leave empty to restore the original)",promptFolder:"New folder name",bookmarkMoved:"Bookmark moved",folderMoved:"Folder moved",bookmarkRemoved:"Bookmark removed",repositorySaved:"Repository saved",repositoryRemoved:"Repository removed",addFavorite:"Add favorite",favorited:"Favorited",addToFavorites:"Add to favorites",removeFromFavorites:"Remove from favorites",optionsTitle:"GitHub Bookmarks \xB7 Enterprise hosts",optionsHeading:"Enterprise hosts",optionsIntro:"Save repositories from your approved GitHub Enterprise Server domains. No token or extra sign-in is needed.",approvedDomains:"Approved domains",approvedHint:"GitHub.com is enabled by default. Each additional host needs its own browser permission.",hostnameLabel:"Enterprise hostname",hostnamePlaceholder:"github.company.example",addHost:"Add host",removeHost:"Remove",removeHostLabel:"Remove {host}",hostsList:"Approved Enterprise hosts",noHosts:"No Enterprise hosts added.",hostRemoved:"{host} removed",hostAdded:"{host} added. Reload any open pages on that host.",hostInvalid:"Enter a valid HTTPS hostname without a path or port.",accessDenied:"Browser access was not granted.",backupIntro:"Export your bookmarks and folders as a JSON file, or import one. Merging keeps your current list; replacing swaps it for the file.",importMerge:"Import & merge",importReplace:"Import & replace",optionsFooter:"After adding a host, reload any Enterprise pages already open. Your bookmarks stay on this device in browser-local extension storage.",errInvalidMessage:"Invalid message",errUnauthorized:"Unauthorized sender",errOrigin:"Repository origin mismatch",errHostSettings:"Host settings require the options page",errUnavailable:"Extension unavailable",errInvalidRepository:"Invalid repository URL",errHostname:"Enter a valid HTTPS hostname",errPermission:"Host permission was not granted",errInvalidHostname:"Invalid hostname",errUnexpected:"Unexpected error",importTooLarge:"The JSON is too large",importInvalidJson:"Invalid JSON: {detail}",importNeedBookmarks:'Expected a "bookmarks" array',importFoldersArray:'"folders" must be an array of names',importTooManyBookmarks:"At most {max} bookmarks can be imported",importTooManyFolders:"At most {max} folders can be imported",importFolderName:"{where}: expected a folder name",importNameTooLong:"{where}: name is too long",importMissingUrl:'{where}: missing "url"',importBadUrl:"{where}: not a repository URL ({url})",importBadIcon:"{where}: unknown folder icon",importBadColor:"{where}: color must be a hex value such as #1f6feb"},xe={openBookmarks:"Abrir marcadores",panelLabel:"Marcadores de repositorios",eyebrow:"TU ESPACIO",title:"Marcadores",pinSidebar:"Fijar barra lateral",unpinSidebar:"Desfijar barra lateral",moveSidebarLeft:"Mover la barra lateral a la izquierda",moveSidebarRight:"Mover la barra lateral a la derecha",closeSidebar:"Cerrar barra lateral",searchPlaceholder:"Buscar un repositorio\u2026",searchLabel:"Buscar marcadores",savedRepositories:"REPOSITORIOS GUARDADOS",createFolder:"Crear carpeta",addCurrent:"A\xF1adir repositorio actual",settingsAndData:"Ajustes y datos",changeTheme:"Cambiar tema",themeToLight:"Cambiar a tema claro",themeToDark:"Cambiar a tema oscuro",resizeSidebar:"Cambiar el ancho de la barra de marcadores",pixels:"{n} p\xEDxeles",settingsTitle:"AJUSTES Y DATOS",backToBookmarks:"Volver a los marcadores",backup:"Copia de seguridad",exportJson:"Exportar JSON",importJson:"Importar JSON\u2026",editAsJson:"Editar como JSON",jsonHint:'Edita la lista directamente. Solo "url" es obligatorio; las carpetas se referencian por nombre. Tambi\xE9n sirve un array simple de URLs.',jsonEditorLabel:"Marcadores en JSON",applyReplace:"Aplicar (reemplazar)",merge:"Combinar",reset:"Restablecer",language:"Idioma",languageLabel:"Idioma de la interfaz",languageAuto:"Autom\xE1tico (navegador)",languageEn:"English",languageEs:"Espa\xF1ol",githubEnterprise:"GitHub Enterprise",manageHosts:"Gestionar hosts de Enterprise",exported:"Exportado: {items}.",fileTooLarge:"Ese archivo es demasiado grande para importarlo.",fileLoaded:"Se carg\xF3 {name}. Rev\xEDsalo y pulsa Aplicar o Combinar.",confirmReplace:"Aplicar este JSON elimina {items}. \xBFContinuar?",merged:"Combinado: {bookmarks}, {folders}.",applied:"Aplicado: {bookmarks}, {folders}.",imported:"Importado: {bookmarks}, {folders}.",confirmReplaceFile:"\xBFReemplazar tu lista actual con el contenido de {name}?",bookmarkOne:"marcador",bookmarkOther:"marcadores",folderOne:"carpeta",folderOther:"carpetas",repositoryOne:"repositorio guardado",repositoryOther:"repositorios guardados",expand:"Expandir {name}",collapse:"Contraer {name}",deleteFolder:"Eliminar la carpeta {name}",renameFolder:"Renombrar la carpeta {name}",styleFolder:"Icono y color de la carpeta {name}",iconPickerTitle:"Icono y color de la carpeta",iconNone:"Sin icono",iconSearch:"Buscar iconos\u2026",iconSearchLabel:"Buscar iconos de carpeta",iconNoMatch:"Ning\xFAn icono coincide.",colorLabel:"Color",colorNone:"Sin color",colorCustom:"Color personalizado",colorCustomLabel:"Color personalizado (hex)",colorInvalid:"Usa un color hexadecimal como #1f6feb.",colorSwatch:"Color {name}",done:"Listo",groupfolders:"Carpetas",groupcloud:"Nube e infraestructura",groupsecurity:"Seguridad",groupcode:"C\xF3digo y herramientas",groupdata:"Datos",groupwork:"Trabajo",groupmisc:"Otros",errBadIcon:"Icono de carpeta desconocido",errBadColor:"Color no v\xE1lido",promptRenameFolder:"Nombre de la carpeta",errFolderExists:"Ya existe una carpeta con ese nombre",moveFolderUp:"Subir la carpeta {name}",moveFolderDown:"Bajar la carpeta {name}",moveUp:"Subir {name}",moveDown:"Bajar {name}",remove:"Quitar {name}",rename:"Renombrar {name}",folderFor:"Carpeta de {name}",noFolder:"Sin carpeta",emptyNoMatch:"Ning\xFAn repositorio coincide con tu b\xFAsqueda.",emptyNone:"A\xFAn no hay marcadores. Abre un repositorio y gu\xE1rdalo aqu\xED.",promptRename:"Nombre del marcador (d\xE9jalo vac\xEDo para restaurar el original)",promptFolder:"Nombre de la nueva carpeta",bookmarkMoved:"Marcador movido",folderMoved:"Carpeta movida",bookmarkRemoved:"Marcador eliminado",repositorySaved:"Repositorio guardado",repositoryRemoved:"Repositorio eliminado",addFavorite:"A\xF1adir favorito",favorited:"En favoritos",addToFavorites:"A\xF1adir a favoritos",removeFromFavorites:"Quitar de favoritos",optionsTitle:"GitHub Bookmarks \xB7 Hosts de Enterprise",optionsHeading:"Hosts de Enterprise",optionsIntro:"Guarda repositorios de tus dominios aprobados de GitHub Enterprise Server. No hace falta token ni iniciar sesi\xF3n de nuevo.",approvedDomains:"Dominios aprobados",approvedHint:"GitHub.com est\xE1 activado por defecto. Cada host adicional necesita su propio permiso del navegador.",hostnameLabel:"Nombre de host de Enterprise",hostnamePlaceholder:"github.empresa.example",addHost:"A\xF1adir host",removeHost:"Quitar",removeHostLabel:"Quitar {host}",hostsList:"Hosts de Enterprise aprobados",noHosts:"No se ha a\xF1adido ning\xFAn host de Enterprise.",hostRemoved:"{host} quitado",hostAdded:"{host} a\xF1adido. Recarga las p\xE1ginas abiertas de ese host.",hostInvalid:"Introduce un nombre de host HTTPS v\xE1lido, sin ruta ni puerto.",accessDenied:"No se concedi\xF3 el acceso del navegador.",backupIntro:"Exporta tus marcadores y carpetas a un archivo JSON, o importa uno. Combinar conserva tu lista actual; reemplazar la sustituye por el archivo.",importMerge:"Importar y combinar",importReplace:"Importar y reemplazar",optionsFooter:"Tras a\xF1adir un host, recarga las p\xE1ginas de Enterprise que ya est\xE9n abiertas. Tus marcadores se quedan en este dispositivo, en el almacenamiento local de la extensi\xF3n.",errInvalidMessage:"Mensaje no v\xE1lido",errUnauthorized:"Remitente no autorizado",errOrigin:"El origen no coincide con el del repositorio",errHostSettings:"Los ajustes de hosts requieren la p\xE1gina de opciones",errUnavailable:"Extensi\xF3n no disponible",errInvalidRepository:"URL de repositorio no v\xE1lida",errHostname:"Introduce un nombre de host HTTPS v\xE1lido",errPermission:"No se concedi\xF3 el permiso para el host",errInvalidHostname:"Nombre de host no v\xE1lido",errUnexpected:"Error inesperado",importTooLarge:"El JSON es demasiado grande",importInvalidJson:"JSON no v\xE1lido: {detail}",importNeedBookmarks:'Se esperaba un array "bookmarks"',importFoldersArray:'"folders" debe ser un array de nombres',importTooManyBookmarks:"Se pueden importar como m\xE1ximo {max} marcadores",importTooManyFolders:"Se pueden importar como m\xE1ximo {max} carpetas",importFolderName:"{where}: se esperaba el nombre de una carpeta",importNameTooLong:"{where}: el nombre es demasiado largo",importMissingUrl:'{where}: falta "url"',importBadUrl:"{where}: no es una URL de repositorio ({url})",importBadIcon:"{where}: icono de carpeta desconocido",importBadColor:"{where}: el color debe ser un valor hexadecimal como #1f6feb"},K={en:we,es:xe};function R(n,e,o={}){return K[n][e].replace(/\{(\w+)\}/g,(t,r)=>r in o?String(o[r]):t)}function V(n,e=typeof navigator>"u"?"en":navigator.language){return n==="en"||n==="es"?n:e.toLowerCase().startsWith("es")?"es":"en"}function D(n,e,o){return`${o} ${R(n,`${e}${o===1?"One":"Other"}`)}`}var Me={"Invalid message":"errInvalidMessage","Unauthorized sender":"errUnauthorized","Repository origin mismatch":"errOrigin","Host settings require the options page":"errHostSettings","Extension unavailable":"errUnavailable","Invalid repository URL":"errInvalidRepository","Enter a valid HTTPS hostname":"errHostname","Host permission was not granted":"errPermission","Invalid hostname":"errInvalidHostname","Unexpected error":"errUnexpected"},S=class extends Error{constructor(o,t={}){super(R("en",o,t));this.key=o;this.params=t;this.name="LocalizedError"}key;params};function T(n,e){if(e instanceof S)return R(n,e.key,e.params);let o=e instanceof Error?e.message:String(e),t=Me[o];return t?R(n,t):o}var Y=2e6,le=5e3,$=500;function Ee(n,e){let o=new Map(e.map(t=>[t.id,t.name]));return{version:1,folders:[...new Map(e.map(t=>[t.name,t.icon||t.color?{name:t.name,...t.icon?{icon:t.icon}:{},...t.color?{color:t.color}:{}}:t.name])).values()],bookmarks:n.map(t=>{let r=t.folderId?o.get(t.folderId):void 0;return{url:t.url,...t.label?{label:t.label}:{},...r?{folder:r}:{},addedAt:t.addedAt}})}}function X(n,e){return`${JSON.stringify(Ee(n,e),null,2)}
`}function _(n){return typeof n=="string"&&n.trim()?n.trim():void 0}function de(n,e){let o=_(n&&typeof n=="object"?n.name:n);if(!o)throw new S("importFolderName",{where:e});if(o.length>100)throw new S("importNameTooLong",{where:e});return o}function ce(n,e,o,t){if(n==null||n==="")return;let r=e(n);if(!r)throw new S(o,{where:t});return r}function Z(n){if(n.length>Y)throw new S("importTooLarge");let e;try{e=JSON.parse(n)}catch(d){throw new S("importInvalidJson",{detail:d instanceof Error?d.message:"parse error"})}let o=e&&typeof e=="object"&&!Array.isArray(e)?e:null,t=Array.isArray(e)?e:o?.bookmarks,r=o?.folders??[];if(!Array.isArray(t))throw new S("importNeedBookmarks");if(!Array.isArray(r))throw new S("importFoldersArray");if(t.length>le)throw new S("importTooManyBookmarks",{max:le});if(r.length>$)throw new S("importTooManyFolders",{max:$});let a=new Map;r.forEach((d,f)=>{let h=`folders[${f}]`,p=de(d,h),b=d&&typeof d=="object"&&!Array.isArray(d)?d:{},g=ce(b.icon,U,"importBadIcon",h),c=ce(b.color,P,"importBadColor",h);a.set(p,{...a.get(p),name:p,...g?{icon:g}:{},...c?{color:c}:{}})});let s=new Set,l=[];if(t.forEach((d,f)=>{let h=`bookmarks[${f}]`,p=d&&typeof d=="object"&&!Array.isArray(d)?d:{url:d},b=_(p.url);if(!b)throw new S("importMissingUrl",{where:h});let g=I(b);if(!g)throw new S("importBadUrl",{where:h,url:b});if(s.has(g.id))return;s.add(g.id);let c=_(p.label)?.slice(0,100),u=p.folder,m=u==null||typeof u=="string"&&!u.trim()?void 0:de(u,`${h}.folder`);m&&!a.has(m)&&a.set(m,{name:m}),l.push({repo:g,...c?{label:c}:{},...m?{folder:m}:{},...typeof p.addedAt=="number"&&Number.isFinite(p.addedAt)&&p.addedAt>=0?{addedAt:p.addedAt}:{}})}),a.size>$)throw new S("importTooManyFolders",{max:$});return{folders:[...a.values()],bookmarks:l}}async function W(){let n=await chrome.storage.local.get(["bookmarks","settings","hosts","folders"]);return{bookmarks:ie(n.bookmarks),folders:se(n.folders),settings:ae(n.settings),hosts:Array.isArray(n.hosts)?n.hosts.filter(e=>typeof e=="string"):[]}}var Ke=Promise.resolve();async function C(n){let e=await chrome.runtime.sendMessage(n);if(!e?.ok)throw e?.errorKey&&e.errorKey in K.en?new S(e.errorKey,e.errorParams):new Error(e?.error??"Extension unavailable");return e.data}var pe={bookmark:"M5 3.5A1.5 1.5 0 0 1 6.5 2h5A1.5 1.5 0 0 1 13 3.5V15l-4-2.8L5 15V3.5Z",close:"M4 4l8 8m0-8-8 8",search:"M11.5 11.5 15 15M13 7.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z",pin:"M5 2h6l-1 4 2 2v1H4V8l2-2-1-4ZM8 9v5",chevron:"m5 3 5 5-5 5",settings:"M2 4h7m3 0h2M2 12h2m3 0h7M9 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM4 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z",sun:"M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",edit:"M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z",trash:"M3 4h9m-7-2h5m1 2-.5 10h-6L4 4m2 2v6m3-6v6",up:"m3 10 4.5-5L12 10",down:"m3 5 4.5 5L12 5",grip:"M5 4h.01M10 4h.01M5 8h.01M10 8h.01M5 12h.01M10 12h.01",plus:"M8 2v12M2 8h12",palette:"M8 2a6 6 0 1 0 0 12c1 0 1.3-.7.9-1.4-.4-.7-.1-1.6.9-1.6H11a3 3 0 0 0 3-3C14 4.6 11.3 2 8 2ZM5 8.2h.01M6.4 5.6h.01M9.4 5.4h.01",folder:"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z","folder-plus":"M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7ZM8 6.9v3.6M6.2 8.7h3.6",download:"M8 2v8m-3-3 3 3 3-3M3 13h10",upload:"M8 10V2M5 5l3-3 3 3M3 13h10","arrow-left":"M13 8H3m4-4L3 8l4 4","arrow-right":"M3 8h10m-4-4 4 4-4 4"};function A(n,e=16){let o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.setAttribute("viewBox","0 0 16 16"),o.setAttribute("width",String(e)),o.setAttribute("height",String(e)),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.6"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),o.setAttribute("aria-hidden","true");let t=document.createElementNS("http://www.w3.org/2000/svg","path");return t.setAttribute("d",pe[n]??pe.bookmark??""),o.append(t),o}var Q="http://www.w3.org/2000/svg",Le=new Set(["g","path","circle","rect","ellipse"]),Se=new Set(["fill","stroke","stroke-linecap","stroke-linejoin","stroke-width","d","cx","cy","r","width","height","x","y","rx","ry"]);function he(n,e){for(let o of Array.from(n.attributes))Se.has(o.name)&&e.setAttribute(o.name,o.value);for(let o of Array.from(n.children)){let t=o.localName;if(!Le.has(t))continue;let r=document.createElementNS(Q,t);he(o,r),e.append(r)}}function ee(n,e=16){let o=document.createElementNS(Q,"svg");o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("width",String(e)),o.setAttribute("height",String(e)),o.setAttribute("fill","none"),o.setAttribute("aria-hidden","true");let t=new DOMParser().parseFromString(`<svg xmlns="${Q}">${n}</svg>`,"image/svg+xml"),r=t.documentElement;return r.localName==="svg"&&!t.querySelector("parsererror")&&he(r,o),o}function ue(n,e){n.querySelector("svg")?.replaceWith(A(e))}function E(n,e,o="icon-button"){let t=document.createElement("button");return t.type="button",t.className=o,t.setAttribute("aria-label",n),t.title=n,t.append(A(e)),t}function me(n,e,o){let t=URL.createObjectURL(new Blob([o],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download=e,r.hidden=!0,n.append(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}function ge(n){return new Promise(e=>{let o=document.createElement("input");o.type="file",o.accept=".json,application/json",o.hidden=!0;let t=r=>{o.remove(),e(r)};o.addEventListener("change",()=>t(o.files?.[0]??null)),o.addEventListener("cancel",()=>t(null)),n.append(o),o.click()})}var Ce=[{name:"Red",value:"#e5484d"},{name:"Orange",value:"#f76b15"},{name:"Amber",value:"#e5a800"},{name:"Green",value:"#30a46c"},{name:"Teal",value:"#12a594"},{name:"Blue",value:"#0969da"},{name:"Purple",value:"#8e4ec6"},{name:"Pink",value:"#d6409f"},{name:"Gray",value:"#8b949e"}];function G(n,e=16){let o=n.icon?z[n.icon]:void 0,t=o?ee(o.body,e):A("folder",e);return n.color&&(t.style.color=n.color),t}function ke(n){let{folder:e,lang:o}=n,t=(x,i)=>R(o,x,i),r=e.icon??null,a=e.color??null,s=document.createElement("div");s.className="picker",s.setAttribute("role","dialog"),s.setAttribute("aria-label",t("iconPickerTitle"));let l=document.createElement("div");l.className="picker-header";let d=document.createElement("strong");d.textContent=e.name;let f=E(t("done"),"close");f.addEventListener("click",()=>n.onClose()),l.append(d,f);let h=document.createElement("input");h.type="search",h.className="picker-search",h.placeholder=t("iconSearch"),h.setAttribute("aria-label",t("iconSearchLabel"));let p=document.createElement("div");p.className="picker-grid";let b=document.createElement("div");b.className="picker-colors";let g=document.createElement("span");g.className="picker-label",g.textContent=t("colorLabel");let c=document.createElement("div");c.className="swatches";let u=document.createElement("input");u.type="text",u.className="picker-hex",u.maxLength=7,u.placeholder="#1f6feb",u.spellcheck=!1,u.setAttribute("aria-label",t("colorCustomLabel"));let m=document.createElement("span");m.className="picker-hint",m.setAttribute("role","status");let M=()=>n.onChange({icon:r,color:a}),k=()=>{for(let i of Array.from(s.querySelectorAll("[data-icon]")))i.setAttribute("aria-pressed",String((i.dataset.icon||null)===r));for(let i of Array.from(s.querySelectorAll("[data-color]")))i.setAttribute("aria-pressed",String((i.dataset.color||null)===a));u.value=a??"",s.querySelector(".picker-preview svg")?.replaceWith(G({...e,icon:r??void 0,color:a??void 0},22))},y=()=>{p.replaceChildren();let x=h.value.trim().toLocaleLowerCase(),i=document.createElement("button");i.type="button",i.className="picker-cell",i.dataset.icon="",i.title=t("iconNone"),i.setAttribute("aria-label",t("iconNone")),i.append(A("folder",18)),i.addEventListener("click",()=>{r=null,k(),M()}),x||p.append(i);let L=0;for(let v of te){let B=Object.entries(z).filter(([N,J])=>J.group===v&&(!x||N.replaceAll("-"," ").includes(x)));if(!B.length)continue;let j=document.createElement("span");j.className="picker-group",j.textContent=t(`group${v}`),p.append(j);for(let[N,J]of B){L++;let F=document.createElement("button");F.type="button",F.className="picker-cell",F.dataset.icon=N,F.title=N,F.setAttribute("aria-label",N),F.append(ee(J.body,18)),F.addEventListener("click",()=>{r=N,k(),M()}),p.append(F)}}if(!L){let v=document.createElement("span");v.className="picker-hint",v.textContent=t("iconNoMatch"),p.append(v)}k()},w=document.createElement("button");w.type="button",w.className="swatch swatch-none",w.dataset.color="",w.title=t("colorNone"),w.setAttribute("aria-label",t("colorNone")),w.addEventListener("click",()=>{a=null,m.textContent="",k(),M()}),c.append(w);for(let x of Ce){let i=document.createElement("button");i.type="button",i.className="swatch",i.dataset.color=x.value,i.style.background=x.value,i.title=x.value,i.setAttribute("aria-label",t("colorSwatch",{name:x.value})),i.addEventListener("click",()=>{a=x.value,m.textContent="",k(),M()}),c.append(i)}u.addEventListener("input",()=>{let x=u.value.trim();if(!x){m.textContent="";return}let i=P(x.startsWith("#")?x:`#${x}`);if(!i){m.textContent=t("colorInvalid");return}m.textContent="",a=i;for(let v of Array.from(s.querySelectorAll("[data-color]")))v.setAttribute("aria-pressed",String((v.dataset.color||null)===a));s.querySelector(".picker-preview svg")?.replaceWith(G({...e,icon:r??void 0,color:a},22)),M()}),h.addEventListener("input",y),s.addEventListener("keydown",x=>{x.key==="Escape"&&(x.stopPropagation(),n.onClose())});let H=document.createElement("span");return H.className="picker-preview",H.append(A("folder",22)),l.prepend(H),b.append(g,c,u,m),s.append(l,h,p,b),n.parent.append(s),y(),h.focus(),s}var fe=`:host {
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
  width: 110px;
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
.picker-colors {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.picker-label {
  width: 100%;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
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
.swatch-none {
  background: linear-gradient(
    135deg,
    transparent 45%,
    var(--danger) 45% 55%,
    transparent 55%
  );
}
.swatch[aria-pressed="true"] {
  box-shadow: 0 0 0 2px var(--accent);
}
.picker-hint {
  color: var(--danger);
  font-size: 11px;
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
`;var q=class{host;root;panel;handle;list;search;searchBox;favorites;settingsView;settingsToggle;editor;editorStatus;editorDirty=!1;picker=null;lang="en";bindings=[];languageSelect;panelTitle;count;addCurrent;pin;status;settings;bookmarks=[];folders=[];collapsed=new Set;current=null;themeObserver;colorScheme=matchMedia("(prefers-color-scheme: dark)");resizeCleanup=null;oldPadding={left:"",right:""};tr(e,o){return R(this.lang,e,o)}bind(e){this.bindings.push(e),e()}label(e,o,t="text"){this.bind(()=>{let r=this.tr(o);t==="text"&&(e.textContent=r),(t==="label"||t==="both")&&e.setAttribute("aria-label",r),(t==="title"||t==="both")&&(e.title=r),t==="placeholder"&&(e.placeholder=r)})}applyLanguage(){let e=V(this.settings.language);if(!(e===this.lang&&this.bindings.length)){this.lang=e,document.documentElement.dataset.ghbLang=e,this.host.lang=e;for(let o of this.bindings)o();this.list&&(this.renderList(),this.renderSettings())}}constructor(e){this.settings=e.settings,this.lang=V(e.settings.language),this.bookmarks=e.bookmarks,this.folders=e.folders,this.host=document.createElement("gh-bookmarks"),this.root=this.host.attachShadow({mode:"closed"});let o=document.createElement("style");o.textContent=fe,this.root.append(o),this.handle=E("","bookmark","edge-handle"),this.label(this.handle,"openBookmarks","both"),this.handle.addEventListener("click",()=>{this.setSettings({open:!0},!0)}),this.handle.addEventListener("pointerdown",w=>this.startHandleDrag(w)),this.root.append(this.handle),this.panel=document.createElement("aside"),this.panel.className="panel",this.label(this.panel,"panelLabel","label"),this.panel.id="bookmarks-panel",this.root.append(this.panel);let t=document.createElement("header");t.className="panel-header";let r=document.createElement("div");r.className="brand";let a=document.createElement("span");a.className="brand-mark",a.append(A("bookmark",18));let s=document.createElement("div");s.className="brand-text";let l=document.createElement("span");l.className="eyebrow",this.label(l,"eyebrow");let d=document.createElement("strong");this.panelTitle=d,this.label(d,"title"),s.append(l,d),r.append(a,s);let f=document.createElement("div");f.className="header-actions",this.pin=E("","pin"),this.pin.addEventListener("click",()=>{this.setSettings({pinned:!this.settings.pinned})});let h=E("","arrow-left");h.classList.add("side-toggle"),h.addEventListener("click",()=>{this.setSettings({side:this.settings.side==="left"?"right":"left"})});let p=E("","close");this.label(p,"closeSidebar","both"),p.addEventListener("click",()=>{this.setSettings({open:!1},!0)}),f.append(this.pin,h,p),t.append(r,f),this.panel.append(t),this.searchBox=document.createElement("label"),this.searchBox.className="search",this.searchBox.append(A("search")),this.search=document.createElement("input"),this.search.type="search",this.label(this.search,"searchPlaceholder","placeholder"),this.label(this.search,"searchLabel","label"),this.search.addEventListener("input",()=>this.filter()),this.searchBox.append(this.search),this.panel.append(this.searchBox);let b=document.createElement("section");b.className="favorites",this.favorites=b;let g=document.createElement("div");g.className="section-header";let c=document.createElement("h2");this.label(c,"savedRepositories"),this.count=document.createElement("span"),this.count.className="count",g.append(c,this.count);let u=E("","folder-plus");u.classList.add("push-end"),this.label(u,"createFolder","both"),u.addEventListener("click",()=>{this.createFolder()}),g.append(u),this.list=document.createElement("ul"),this.list.className="bookmark-list",b.append(g,this.list),this.panel.append(b),this.settingsView=document.createElement("section"),this.settingsView.className="settings-view",this.settingsView.hidden=!0,this.editor=document.createElement("textarea"),this.editorStatus=document.createElement("p"),this.languageSelect=document.createElement("select"),this.buildSettingsView(),this.panel.append(this.settingsView);let m=document.createElement("footer");this.addCurrent=document.createElement("button"),this.addCurrent.type="button",this.addCurrent.className="add-current";let M=document.createElement("span");this.label(M,"addCurrent"),this.addCurrent.append(A("plus"),M),this.addCurrent.addEventListener("click",()=>{this.toggleCurrent()}),this.settingsToggle=E("","settings"),this.label(this.settingsToggle,"settingsAndData","both"),this.settingsToggle.addEventListener("click",()=>this.showSettings(this.settingsView.hidden));let k=E("","sun");this.label(k,"changeTheme","label"),k.addEventListener("click",()=>{this.setSettings({theme:this.host.dataset.theme==="dark"?"light":"dark"})}),k.dataset.action="theme",m.append(this.addCurrent,k,this.settingsToggle),this.panel.append(m);let y=document.createElement("div");y.className="resize",y.setAttribute("role","separator"),this.label(y,"resizeSidebar","label"),y.setAttribute("aria-orientation","vertical"),y.setAttribute("aria-valuemin","260"),y.setAttribute("aria-valuemax","520"),y.tabIndex=0,y.addEventListener("pointerdown",w=>this.startResize(w,y)),y.addEventListener("keydown",w=>{if(w.key!=="ArrowLeft"&&w.key!=="ArrowRight")return;w.preventDefault();let H=this.settings.side==="right"?-1:1;this.setSettings({width:this.settings.width+(w.key==="ArrowRight"?H:-H)*16})}),this.panel.append(y);for(let w of["keydown","keyup","keypress"])this.root.addEventListener(w,H=>H.stopPropagation());this.status=document.createElement("div"),this.status.className="sr-only",this.status.setAttribute("role","status"),this.status.setAttribute("aria-live","polite"),this.root.append(this.status),this.oldPadding={left:document.documentElement.style.paddingLeft,right:document.documentElement.style.paddingRight},document.body.append(this.host),this.themeObserver=new MutationObserver(()=>this.syncTheme()),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-color-mode","data-dark-theme","class","style"]}),this.colorScheme.addEventListener("change",this.syncTheme),this.syncTheme(),this.render()}setCurrent(e){this.current?.id!==e?.id&&(this.current=e,this.render())}setState(e){let o=JSON.stringify(this.bookmarks)!==JSON.stringify(e.bookmarks),t=JSON.stringify(this.folders)!==JSON.stringify(e.folders);this.bookmarks=e.bookmarks,this.folders=e.folders,this.settings=e.settings,this.picker&&!this.folders.some(r=>r.id===this.picker?.folderId)&&this.closePicker(),(o||t)&&(this.renderList(),!this.settingsView.hidden&&!this.editorDirty&&this.loadEditor(!0)),this.renderSettings(),this.renderFooter()}announce(e){this.status.textContent=e}syncTheme=()=>{let e=document.documentElement,o=e.getAttribute("data-color-mode"),t=o==="dark"||o==="auto"&&this.colorScheme.matches||!o&&(e.getAttribute("data-dark-theme")!==null||getComputedStyle(e).colorScheme.includes("dark"));this.host.dataset.theme=this.settings.theme==="auto"?t?"dark":"light":this.settings.theme};async setSettings(e,o=!1){this.settings={...this.settings,...e},this.renderSettings(),o&&(this.settings.open?this.search:this.handle).focus();try{await C({type:"settings",patch:e})}catch(t){this.announce(T(this.lang,t))}}buildSettingsView(){let e=document.createElement("div");e.className="section-header";let o=document.createElement("h2");this.label(o,"settingsTitle");let t=E("","bookmark");t.classList.add("push-end"),this.label(t,"backToBookmarks","both"),t.addEventListener("click",()=>this.showSettings(!1)),e.append(o,t);let r=document.createElement("div");r.className="settings-body";let a=m=>{let M=document.createElement("h3");return this.label(M,m),M},s=document.createElement("div");s.className="button-row";let l=this.textButton("exportJson","download");l.addEventListener("click",()=>this.exportJson());let d=this.textButton("importJson","upload");d.addEventListener("click",()=>{this.importFile()}),s.append(l,d);let f=document.createElement("p");f.className="hint",this.label(f,"jsonHint"),this.editor.className="json-editor",this.editor.spellcheck=!1,this.editor.rows=14,this.editor.wrap="off",this.label(this.editor,"jsonEditorLabel","label"),this.editor.addEventListener("input",()=>{this.editorDirty=!0,this.setEditorStatus("")});let h=document.createElement("div");h.className="button-row";let p=this.textButton("applyReplace");p.classList.add("primary"),p.addEventListener("click",()=>{this.applyEditor("replace")});let b=this.textButton("merge");b.addEventListener("click",()=>{this.applyEditor("merge")});let g=this.textButton("reset");g.addEventListener("click",()=>this.loadEditor()),h.append(p,b,g),this.editorStatus.className="form-status",this.editorStatus.setAttribute("role","status");let c=[["auto","languageAuto"],["en","languageEn"],["es","languageEs"]];for(let[m]of c)this.languageSelect.append(new Option("",m));this.languageSelect.className="language-select",this.label(this.languageSelect,"languageLabel","label"),this.bind(()=>{c.forEach(([,m],M)=>{let k=this.languageSelect.options[M];k&&(k.textContent=this.tr(m))})}),this.languageSelect.addEventListener("change",()=>{this.setSettings({language:this.languageSelect.value})});let u=this.textButton("manageHosts","settings");u.addEventListener("click",()=>{C({type:"open-options"}).catch(m=>this.setEditorStatus(T(this.lang,m),!0))}),r.append(a("backup"),s,a("editAsJson"),f,this.editor,h,this.editorStatus,a("language"),this.languageSelect,a("githubEnterprise"),u),this.settingsView.append(e,r)}textButton(e,o){let t=document.createElement("button");t.type="button",t.className="text-button",o&&t.append(A(o,14));let r=document.createElement("span");return this.label(r,e),t.append(r),t}showSettings(e){this.closePicker(),this.settingsView.hidden=!e,this.favorites.hidden=e,this.searchBox.hidden=e,this.settingsToggle.setAttribute("aria-pressed",String(e)),e&&(this.loadEditor(),this.editor.focus())}loadEditor(e=!1){this.editor.value=X(this.bookmarks,this.folders),this.editorDirty=!1,e||this.setEditorStatus("")}setEditorStatus(e,o=!1){this.editorStatus.textContent=e,o?this.editorStatus.dataset.state="error":delete this.editorStatus.dataset.state}exportJson(){let e=new Date().toISOString().slice(0,10);me(this.root,`github-bookmarks-${e}.json`,X(this.bookmarks,this.folders)),this.setEditorStatus(this.tr("exported",{items:D(this.lang,"bookmark",this.bookmarks.length)}))}async importFile(){let e=await ge(this.root);if(e){if(e.size>Y*2){this.setEditorStatus(this.tr("fileTooLarge"),!0);return}try{this.editor.value=await e.text(),this.editorDirty=!0,this.setEditorStatus(this.tr("fileLoaded",{name:e.name}))}catch(o){this.setEditorStatus(T(this.lang,o),!0)}}}async applyEditor(e){try{let o=Z(this.editor.value),t=this.bookmarks.filter(a=>!o.bookmarks.some(s=>s.repo.id===a.id)).length;if(e==="replace"&&t>0&&!confirm(this.tr("confirmReplace",{items:D(this.lang,"repository",t)})))return;let r=await C({type:"import",json:this.editor.value,mode:e});this.loadEditor(!0),this.setEditorStatus(this.tr(e==="merge"?"merged":"applied",{bookmarks:D(this.lang,"bookmark",r.bookmarks),folders:D(this.lang,"folder",r.folders)}))}catch(o){this.setEditorStatus(T(this.lang,o),!0)}}render(){this.renderList(),this.renderSettings(),this.renderFooter()}renderSettings(){this.host.dataset.open=String(this.settings.open),this.host.dataset.side=this.settings.side,this.host.style.setProperty("--panel-width",`${this.settings.width}px`),this.host.style.setProperty("--handle-ratio",String(this.settings.handleY/100)),this.syncTheme(),this.applyLanguage(),this.languageSelect.value=this.settings.language;let e=this.root.querySelector('[data-action="theme"]');if(e){let a=this.host.dataset.theme==="dark"?"light":"dark";e.title=this.tr(a==="dark"?"themeToDark":"themeToLight"),e.setAttribute("aria-pressed",String(this.host.dataset.theme==="dark"))}let o=this.root.querySelector(".resize");o?.setAttribute("aria-valuenow",String(this.settings.width)),o?.setAttribute("aria-valuetext",this.tr("pixels",{n:this.settings.width})),this.handle.setAttribute("aria-expanded",String(this.settings.open)),this.handle.setAttribute("aria-controls",this.panel.id),this.panel.setAttribute("aria-hidden",String(!this.settings.open)),this.panel.inert=!this.settings.open,this.pin.setAttribute("aria-pressed",String(this.settings.pinned));let t=this.tr(this.settings.pinned?"unpinSidebar":"pinSidebar");this.pin.setAttribute("aria-label",t),this.pin.title=t;let r=this.root.querySelector(".side-toggle");if(r){let a=this.settings.side==="left"?"right":"left",s=this.tr(a==="left"?"moveSidebarLeft":"moveSidebarRight");r.setAttribute("aria-label",s),r.title=s,r.dataset.target!==a&&(r.dataset.target=a,ue(r,`arrow-${a}`))}document.documentElement.style.paddingLeft=this.settings.open&&this.settings.pinned&&this.settings.side==="left"?`${this.settings.width}px`:this.oldPadding.left,document.documentElement.style.paddingRight=this.settings.open&&this.settings.pinned&&this.settings.side==="right"?`${this.settings.width}px`:this.oldPadding.right}renderFooter(){this.addCurrent.hidden=!this.current||this.bookmarks.some(e=>e.id===this.current?.id)}filter(){this.renderList()}renderList(){let e=this.root.activeElement,o=e?.closest("[data-id]")?.getAttribute("data-id"),t=e?.dataset.action;this.list.replaceChildren(),this.count.textContent=String(this.bookmarks.length);let r=ne(this.bookmarks,this.search.value);for(let s of this.folders)this.list.append(this.folderGroup(s,r));for(let s of r.filter(l=>!l.folderId||!this.folders.some(d=>d.id===l.folderId)))this.list.append(this.row(s));let a=document.createElement("li");a.className="empty",a.textContent=this.bookmarks.length?this.tr("emptyNoMatch"):this.tr("emptyNone"),a.hidden=r.length>0,this.list.append(a),o&&t&&this.list.querySelector(`[data-id="${CSS.escape(o)}"] [data-action="${t}"]`)?.focus()}folderGroup(e,o){let t=document.createElement("li");t.className="folder",t.dataset.id=`folder:${e.id}`,t.draggable=!0;let r=document.createElement("div");r.className="folder-header";let a=document.createElement("span");a.className="grip",a.append(A("grip"));let s=this.collapsed.has(e.id),l=E(this.tr(s?"expand":"collapse",{name:e.name}),"chevron");l.classList.add("folder-toggle"),l.dataset.action="toggle",l.setAttribute("aria-expanded",String(!s));let d=document.createElement("span");d.className="folder-glyph",d.append(G(e,16));let f=document.createElement("span");f.className="folder-name",f.textContent=e.name,l.append(d,f),l.addEventListener("click",()=>{this.collapsed.delete(e.id)||this.collapsed.add(e.id),this.renderList()});let h=document.createElement("div");h.className="row-actions";let p=E(this.tr("moveFolderUp",{name:e.name}),"up");p.dataset.action="up",p.addEventListener("click",()=>{this.moveFolderBy(e.id,-1)});let b=E(this.tr("moveFolderDown",{name:e.name}),"down");b.dataset.action="down",b.addEventListener("click",()=>{this.moveFolderBy(e.id,1)});let g=E(this.tr("deleteFolder",{name:e.name}),"trash");g.dataset.action="remove",g.addEventListener("click",()=>{C({type:"remove-folder",id:e.id})});let c=E(this.tr("renameFolder",{name:e.name}),"edit");c.dataset.action="rename",c.addEventListener("click",()=>{this.renameFolder(e)});let u=E(this.tr("styleFolder",{name:e.name}),"palette");u.dataset.action="style",u.addEventListener("click",()=>this.openPicker(e)),h.append(u,c,p,b,g),r.append(a,l,h);let m=document.createElement("ul");if(m.className="folder-items",!s||this.search.value)for(let k of o.filter(y=>y.folderId===e.id))m.append(this.row(k));let M=k=>{let y=k.dataTransfer?.getData("text/plain")??"";return y.startsWith("folder:")?y.slice(7):null};return t.addEventListener("dragstart",k=>{k.target===t&&(k.dataTransfer?.setData("text/plain",`folder:${e.id}`),k.dataTransfer&&(k.dataTransfer.effectAllowed="move"),t.classList.add("dragging"))}),t.addEventListener("dragend",()=>t.classList.remove("dragging")),t.addEventListener("dragover",k=>{k.preventDefault(),t.classList.add("drop-target")}),t.addEventListener("dragleave",k=>{t.contains(k.relatedTarget)||t.classList.remove("drop-target")}),t.addEventListener("drop",k=>{k.preventDefault(),t.classList.remove("drop-target");let y=M(k);if(y){y!==e.id&&this.reorderFolders(y,e.id);return}let w=k.dataTransfer?.getData("text/plain");w&&C({type:"move-folder",id:w,folderId:e.id})}),t.append(r,m),t}row(e){let o=document.createElement("li");o.className="bookmark-row",o.dataset.id=e.id,e.id===this.current?.id&&(o.dataset.active="true"),o.draggable=!0,o.addEventListener("dragstart",c=>{c.stopPropagation(),c.dataTransfer?.setData("text/plain",e.id),c.dataTransfer&&(c.dataTransfer.effectAllowed="move"),o.classList.add("dragging")}),o.addEventListener("dragend",()=>o.classList.remove("dragging")),o.addEventListener("dragover",c=>{c.dataTransfer?.types.includes("text/plain")&&o.classList.add("drop-target"),c.preventDefault()}),o.addEventListener("dragleave",()=>o.classList.remove("drop-target")),o.addEventListener("drop",c=>{o.classList.remove("drop-target");let u=c.dataTransfer?.getData("text/plain");!u||u.startsWith("folder:")||(c.preventDefault(),c.stopPropagation(),this.reorder(u,e.id))});let t=document.createElement("span");t.className="grip",t.append(A("grip"));let r=document.createElement("a");r.href=e.url,r.className="repo-link",r.dataset.action="link";let a=document.createElement("strong");a.textContent=e.label||`${e.owner} / ${e.name}`,a.title=a.textContent;let s=document.createElement("small");s.textContent=new URL(e.origin).hostname,r.append(a,s);let l=document.createElement("div");l.className="row-actions";let d=e.label||e.name,f=E(this.tr("moveUp",{name:e.name}),"up");f.dataset.action="up",f.addEventListener("click",()=>{this.moveBy(e.id,-1)});let h=E(this.tr("moveDown",{name:e.name}),"down");h.dataset.action="down",h.addEventListener("click",()=>{this.moveBy(e.id,1)});let p=E(this.tr("remove",{name:e.name}),"trash");p.dataset.action="remove",p.addEventListener("click",()=>{this.remove(e.id)});let b=E(this.tr("rename",{name:e.name}),"edit");b.dataset.action="rename",b.addEventListener("click",()=>{this.rename(e)});let g=document.createElement("select");g.setAttribute("aria-label",this.tr("folderFor",{name:d})),g.append(new Option(this.tr("noFolder"),""));for(let c of this.folders)g.append(new Option(c.name,c.id));return g.value=e.folderId??"",g.addEventListener("change",()=>{C({type:"move-folder",id:e.id,folderId:g.value||null})}),l.append(g,b,f,h,p),o.append(t,r,l),o}async reorder(e,o){try{await C({type:"reorder",id:e,targetId:o}),this.announce(this.tr("bookmarkMoved"))}catch(t){this.announce(T(this.lang,t))}}async reorderFolders(e,o){try{await C({type:"reorder-folder",id:e,targetId:o}),this.announce(this.tr("folderMoved"))}catch(t){this.announce(T(this.lang,t))}}async moveFolderBy(e,o){let t=this.folders.findIndex(a=>a.id===e),r=this.folders[t+o];r&&await this.reorderFolders(e,r.id)}async moveBy(e,o){let t=this.bookmarks.findIndex(a=>a.id===e),r=this.bookmarks[t+o];r&&await this.reorder(e,r.id)}async remove(e){try{await C({type:"remove",id:e}),this.announce(this.tr("bookmarkRemoved"))}catch(o){this.announce(T(this.lang,o))}}async toggleCurrent(){if(this.current)try{await C({type:"toggle",url:this.current.url}),this.announce(this.tr("repositorySaved"))}catch(e){this.announce(T(this.lang,e))}}async rename(e){let o=prompt(this.tr("promptRename"),e.label??`${e.owner} / ${e.name}`);o!==null&&await C({type:"rename",id:e.id,label:o})}closePicker(){this.picker?.element.remove(),this.picker=null}openPicker(e){let o=this.picker?.folderId;if(this.closePicker(),o===e.id)return;let t=ke({parent:this.panel,folder:e,lang:this.lang,onChange:r=>{C({type:"style-folder",id:e.id,...r}).catch(a=>this.announce(T(this.lang,a)))},onClose:()=>{this.closePicker(),this.root.querySelector(`[data-id="folder:${CSS.escape(e.id)}"] [data-action="style"]`)?.focus()}});this.picker={folderId:e.id,element:t}}async renameFolder(e){let o=prompt(this.tr("promptRenameFolder"),e.name);if(!(o===null||!o.trim()||o.trim()===e.name))try{await C({type:"rename-folder",id:e.id,name:o.trim().slice(0,100)})}catch(t){alert(T(this.lang,t))}}async createFolder(){let e=prompt(this.tr("promptFolder"));e?.trim()&&await C({type:"add-folder",name:e.trim().slice(0,100)})}startHandleDrag(e){if(e.button!==0)return;let o=e.clientX,t=e.clientY,r=!1;this.handle.setPointerCapture(e.pointerId);let a=l=>{if(Math.abs(l.clientY-t)+Math.abs(l.clientX-o)>6&&(r=!0),!r)return;let d=(l.clientY-36)/Math.max(1,innerHeight-72);this.settings.handleY=Math.max(0,Math.min(1,d))*100,this.settings.side=l.clientX<innerWidth/2?"left":"right",this.renderSettings()},s=()=>{if(this.handle.removeEventListener("pointermove",a),this.handle.removeEventListener("pointerup",s),this.handle.removeEventListener("pointercancel",s),r){let l=d=>d.stopImmediatePropagation();this.handle.addEventListener("click",l,{capture:!0}),window.setTimeout(()=>this.handle.removeEventListener("click",l,!0),0),this.setSettings({handleY:this.settings.handleY,side:this.settings.side})}};this.handle.addEventListener("pointermove",a),this.handle.addEventListener("pointerup",s),this.handle.addEventListener("pointercancel",s)}startResize(e,o){if(e.button!==0)return;e.preventDefault(),o.setPointerCapture(e.pointerId);let t=e.clientX,r=this.settings.width,a=l=>{let d=this.settings.side==="right"?-1:1;this.settings.width=Math.max(260,Math.min(520,r+(l.clientX-t)*d)),this.renderSettings()},s=()=>{o.removeEventListener("pointermove",a),o.removeEventListener("pointerup",s),o.removeEventListener("pointercancel",s),this.setSettings({width:this.settings.width})};o.addEventListener("pointermove",a),o.addEventListener("pointerup",s),o.addEventListener("pointercancel",s),this.resizeCleanup=s}destroy(){this.resizeCleanup?.(),this.themeObserver.disconnect(),this.colorScheme.removeEventListener("change",this.syncTheme),document.documentElement.style.paddingLeft=this.oldPadding.left,document.documentElement.style.paddingRight=this.oldPadding.right,this.host.remove()}};var be=`.ghb-action-wrap {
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
`;var He=['[data-testid="repo-header-actions"]',"ul.pagehead-actions",".pagehead-actions"],Ne=["#repository-container-header ul",'[data-testid="repository-container-header"] .d-flex',"#repository-container-header",'[data-testid="repository-container-header"]',"#repo-title-component"];document.querySelector("gh-bookmarks")||Be();async function Be(){let n;try{n=await C({type:"state"})}catch{return}if(document.querySelector("gh-bookmarks"))return;let e=new q(n),o=document.createElement("style");o.dataset.ghb="button",o.textContent=be,document.head.append(o);let t=null,r=null,a=null,s="",l=0,d=!1,f=0;function h(){return location.pathname.split("/").filter(Boolean).length===2}function p(){let i=I(location.href);return i&&re(document,i)?i:null}function b(i){for(let L of i){let v=Array.from(document.querySelectorAll(L)).find(B=>B.getClientRects().length>0);if(v)return v}return null}function g(){let i=b(He);if(i||!h())return i;let L=b(Ne);if(L)return L;let v=Array.from(document.querySelectorAll("header h1, .repohead h1, .pagehead h1, h1")).find(B=>B.textContent?.toLocaleLowerCase().includes(t?.name.toLocaleLowerCase()??"\0"));return v?.closest("header, .repohead, .pagehead")??v?.parentElement??(d?document.body:null)}function c(){return!!a?.isConnected&&!!r?.isConnected&&a.parentElement===g()}let u=()=>V(n.settings.language),m=i=>R(u(),i);function M(){if(!r||!t)return;let i=n.bookmarks.some(v=>v.id===t?.id);r.setAttribute("aria-pressed",String(i)),r.setAttribute("aria-label",m(i?"removeFromFavorites":"addToFavorites")),r.title=m(i?"removeFromFavorites":"addToFavorites");let L=r.querySelector(".ghb-label");L&&(L.textContent=m(i?"favorited":"addFavorite")),r.classList.toggle("ghb-saved",i)}function k(){a?.remove(),a=null,r=null}function y(){let i=t?g():null;if(!i){k();return}if(a?.isConnected&&a.parentElement===i){M();return}k();let L=i.tagName==="UL";a=document.createElement(L?"li":"span"),a.className=i===document.body?"ghb-action-wrap ghb-floating":"ghb-action-wrap",r=document.createElement("button"),r.type="button",r.className="ghb-action",r.append(A("bookmark"),Object.assign(document.createElement("span"),{className:"ghb-label"})),r.addEventListener("click",async v=>{if(v.preventDefault(),v.stopPropagation(),!t)return;let B=t,j=n.bookmarks.some(N=>N.id===B.id);n.bookmarks=j?n.bookmarks.filter(N=>N.id!==B.id):[{...B,addedAt:Date.now()},...n.bookmarks],M(),e.setState(n),e.announce(m(j?"repositoryRemoved":"repositorySaved"));try{await C({type:"toggle",url:B.url})}catch(N){n=await W(),e.setState(n),M(),e.announce(T(u(),N))}}),a.append(r),i.append(a),M()}function w(){let i=location.href,L=p(),v=i!==s||t?.id!==L?.id;s=i,t=L,v&&e.setCurrent(L),v&&(d=!1,window.clearTimeout(f),f=0),(v||t&&!c())&&y(),t&&h()&&!c()&&!d&&!f&&(f=window.setTimeout(()=>{f=0,d=!0,w()},2500))}function H(){l||(l=window.setTimeout(()=>{l=0,w()},90))}w();let x=new MutationObserver(H);x.observe(document.body,{childList:!0,subtree:!0});for(let i of["turbo:load","turbo:render","soft-nav:end","pjax:end","popstate"])window.addEventListener(i,H);chrome.storage.onChanged.addListener((i,L)=>{L!=="local"||!["bookmarks","settings","hosts","folders"].some(v=>v in i)||W().then(v=>{n=v,e.setState(n),M()})}),window.addEventListener("pageshow",i=>{i.persisted&&H()}),window.addEventListener("pagehide",i=>{i.persisted||(x.disconnect(),window.clearTimeout(l),window.clearTimeout(f),e.destroy(),k(),o.remove())})}})();
