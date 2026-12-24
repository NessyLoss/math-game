const fs = require('node:fs');
const people = [
  {id:'aya', bg:'#394477', hair:'#34315e', shine:'#8c7cce', eye:'#48c9dd', coat:'#405c92', accent:'#ffb56d', kind:'glasses'},
  {id:'ren', bg:'#354e77', hair:'#24395b', shine:'#6b9fbb', eye:'#75d9e8', coat:'#283c67', accent:'#e788a9', kind:'scarf'},
  {id:'yuki', bg:'#574c83', hair:'#c3d6ee', shine:'#f6f7ff', eye:'#9a6bd6', coat:'#d5e5f7', accent:'#77e1f4', kind:'magic'}
];
function human(p) {
const long = p.kind !== 'scarf';
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${p.bg}"/><stop offset="1" stop-color="#161b3d"/></linearGradient>
<linearGradient id="hair" x2=".8" y2="1"><stop stop-color="${p.shine}"/><stop offset=".42" stop-color="${p.hair}"/><stop offset="1" stop-color="#252343"/></linearGradient>
<linearGradient id="skin" x2=".3" y2="1"><stop stop-color="#fff0df"/><stop offset=".7" stop-color="#f6cbbd"/><stop offset="1" stop-color="#e7a7a5"/></linearGradient></defs>
<path fill="url(#bg)" d="M0 0h160v160H0z"/>
<g fill="none" stroke="#c3eaff" opacity=".23"><circle cx="80" cy="68" r="61"/><circle cx="80" cy="68" r="52"/><path d="M0 120L160 20M0 140L160 40"/></g>
<g fill="#e1f5ff" opacity=".8"><circle cx="18" cy="28" r="2"/><circle cx="140" cy="47" r="2"/><circle cx="23" cy="91" r="1.5"/><path d="M133 10v12m-6-6h12" stroke="#d4f6ff"/></g>
<path d="M37 67Q27 21 65 15Q110 4 128 40Q142 72 127 119L139 144L24 144Q40 108 37 67Z" fill="url(#hair)" stroke="#262642" stroke-width="2"/>
<path d="M14 160Q20 131 53 119L65 111H95L109 119Q139 127 149 160Z" fill="${p.coat}" stroke="#252540" stroke-width="2"/>
<path d="M64 98L62 119L80 136L98 119L96 98Z" fill="url(#skin)" stroke="#a87083"/>
<path d="M49 57Q42 47 39 61Q37 74 50 80M111 57Q119 48 122 60Q125 74 110 81" fill="#eab6ae" stroke="#a16f80" stroke-width="1.5"/>
<path d="M48 43Q53 24 83 25Q111 26 115 49L111 82Q105 101 81 113Q63 106 52 88Z" fill="url(#skin)" stroke="#986c80" stroke-width="1.5"/>
<path d="M52 65Q61 56 73 65L71 73Q62 80 54 72ZM87 65Q101 56 109 64L106 73Q95 80 88 72Z" fill="#fff5ef"/>
<g fill="${p.eye}" stroke="#34314d" stroke-width="1.5"><ellipse cx="64" cy="68" rx="6" ry="9"/><ellipse cx="98" cy="68" rx="6" ry="9"/></g>
<g fill="#292744"><ellipse cx="64" cy="67" rx="2.7" ry="5.5"/><ellipse cx="98" cy="67" rx="2.7" ry="5.5"/></g>
<g fill="white"><circle cx="62" cy="63" r="2.5"/><circle cx="96" cy="63" r="2.5"/><circle cx="67" cy="72" r="1.3"/><circle cx="101" cy="72" r="1.3"/></g>
<g fill="none" stroke="#363049" stroke-linecap="round"><path d="M51 64Q61 57 73 64M87 64Q100 56 110 63" stroke-width="3"/><path d="M55 55Q64 51 71 55M90 55Q99 51 106 54" stroke-width="2"/></g>
<path d="M79 72l-3 10 5 1M71 94Q80 99 90 92" fill="none" stroke="#b57b84" stroke-width="1.5" stroke-linecap="round"/>
<g fill="#e79a9e" opacity=".55"><ellipse cx="58" cy="82" rx="7" ry="3"/><ellipse cx="104" cy="82" rx="7" ry="3"/></g>
<path d="M40 61Q34 31 58 20Q84 7 110 25Q126 35 120 62L111 52L103 36Q95 47 81 52L87 34Q74 51 52 58L48 74Z" fill="url(#hair)" stroke="#292744" stroke-width="2"/>
<path d="M46 41Q59 23 80 22M69 36Q83 24 97 25M105 29Q115 37 117 45" fill="none" stroke="${p.shine}" stroke-width="3" stroke-linecap="round" opacity=".85"/>
${long ? '<path d="M44 56Q38 92 51 113L43 132Q34 108 37 83ZM113 53Q124 80 113 113L125 130Q135 90 121 58Z" fill="url(#hair)" stroke="#34304d"/>' : ''}
${p.kind==='glasses' ? '<g fill="#b9f1ff" fill-opacity=".12" stroke="#d5aa75" stroke-width="2.5"><rect x="49" y="58" width="27" height="22" rx="7"/><rect x="85" y="58" width="27" height="22" rx="7"/><path d="M76 65q5-4 9 0M49 65l-6-3M112 65l5-3" fill="none"/></g>' : ''}
<path d="M50 118L63 112L80 127L97 112L111 119L98 136L80 132L62 137Z" fill="${p.accent}" stroke="#474365" stroke-width="1.5"/>
<path d="M80 132v28M32 143l-3 17M128 143l4 17" stroke="#26334e" stroke-width="2" fill="none"/>
${p.kind==='glasses' ? '<path d="M42 126l8-5 9 39H47ZM118 126l-8-5-9 39h12Z" fill="#273c68"/><path d="M46 139l8-2M106 137l8 2" stroke="#eec17b" stroke-width="3"/>' : ''}
${p.kind==='scarf' ? '<path d="M51 115Q80 126 109 115L108 129Q82 139 52 128Z" fill="#e788a9"/><path d="M96 128l13 27 16-6-19-24Z" fill="#d66e97"/>' : ''}
${p.kind==='magic' ? '<path d="M104 31l4 8 9 2-8 4-2 9-4-9-8-3 8-3Z" fill="#a5f4ff" stroke="#6b8ebd"/>' : ''}
</svg>`;
}
for(const p of people) fs.writeFileSync('images/'+p.id+'.svg', human(p));
fs.writeFileSync('images/mika.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
<defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#635385"/><stop offset="1" stop-color="#202447"/></linearGradient><linearGradient id="f" x2=".3" y2="1"><stop stop-color="#f5e3d3"/><stop offset="1" stop-color="#a8a8c6"/></linearGradient></defs>
<path fill="url(#b)" d="M0 0h160v160H0z"/><circle cx="80" cy="74" r="58" stroke="#b5c9e6" fill="none" opacity=".3"/>
<path d="M31 69L27 20L61 43Q80 36 99 43L133 20L129 73Q145 105 120 124Q98 139 80 137Q43 139 27 111Q19 89 31 69Z" fill="url(#f)" stroke="#47415e" stroke-width="2"/>
<path d="M34 31l5 31 16-16ZM126 31l-5 31-16-16Z" fill="#e8a7ae"/>
<path d="M42 78Q54 66 66 79Q55 94 43 83ZM94 79Q107 66 119 78L117 83Q104 94 94 79Z" fill="#83d7ca" stroke="#3b3852" stroke-width="2"/>
<g fill="#30334c"><ellipse cx="55" cy="80" rx="3" ry="8"/><ellipse cx="106" cy="80" rx="3" ry="8"/></g>
<path d="M73 94l7 6 7-6Z" fill="#c47f91"/><path d="M80 100q-6 10-13 3m13-3q6 10 13 3M41 96l-23-4m24 10-24 5m101-11 23-4m-24 10 24 5" fill="none" stroke="#62546c" stroke-width="2"/>
<path d="M76 132l-22-9-2 24 24-9m8-6 22-9 2 24-24-9" fill="#ef88b6" stroke="#873e71" stroke-width="2"/><circle cx="80" cy="135" r="7" fill="#f3bd72"/>
</svg>`);
fs.writeFileSync('images/spirit.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
<defs><linearGradient id="s" x2="1" y2="1"><stop stop-color="#a6eaff"/><stop offset=".5" stop-color="#7285cb"/><stop offset="1" stop-color="#302c68"/></linearGradient></defs>
<path fill="#29234f" d="M0 0h160v160H0z"/><path d="M80 8l17 32 33-16-8 36 28 20-30 20 9 35-33-14-16 31-17-31-34 14 9-35L10 80l29-20-9-36 33 16Z" fill="url(#s)" stroke="#c0ebff" stroke-width="2"/>
<path d="M80 20l-17 42-22 18 39 53 39-53-22-18Z" fill="#768fce" stroke="#b9e8ff"/><path d="M44 71l27 10-18 6Zm72 0L89 81l18 6Z" fill="#e3fcff"/><path d="M66 103q14 11 28 0" fill="none" stroke="#3d467f" stroke-width="3"/>
</svg>`);
