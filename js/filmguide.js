(() => {
const canonicalFilm=n=>({ 'kodakoneshot800':'Kodak FunSaver','kodakoneshot':'Kodak FunSaver','fujifilmoneshot400':'Fujifilm QuickSnap','fujifilmoneshot':'Fujifilm QuickSnap','kodakultramax400':'Kodak UltraMax 400','fujifilmc200':'Fujifilm 200','fujifilm200':'Fujifilm 200'}[String(n).toLowerCase().replace(/[^a-z0-9]/g,'')]||n);
const root=document.getElementById('film-guide');
const catalog=window.filmGuideCatalog || {};
const photos=filmRolls.flatMap(a=>a.photos||[]);const names=Object.keys(catalog);
let active=names[0],tab=0;
root.innerHTML=`<div class="section-heading"><p class="eyebrow">萱萱ㄉ底片手冊</p>
<h2>My First Film</h2>
<p>你是第一次拍底片ㄇ？我教你！</p></div>
<div class="fg-wrap"><div class="fg-small">來看看我都用什麼底片哇</div>
<div class="fg-rolls"></div><div class="fg-paper fg-detail"></div>

<div class="fg-paper"><p class="fg-small">做個小小測驗尋找你的命定</p>
<h3>找找你適合的底片</h3><form class="fg-quiz">
<fieldset><legend>01 / 你最常在哪種光線下拍照？</legend><label><input type="radio" name="light" value="day" required> 晴天戶外</label><label><input type="radio" name="light" value="mixed" required> 陰天或室內外都會ㄟ</label><label><input type="radio" name="light" value="night" required> 夜晚或是較暗的室內</label></fieldset><fieldset><legend>02 / 你喜歡哪種照片風格？</legend><label><input type="radio" name="tone" value="warm" required> 溫暖懷舊</label><label><input type="radio" name="tone" value="fresh" required> 自然清新</label><label><input type="radio" name="tone" value="bold" required> 色彩鮮豔有對比</label><label><input type="radio" name="tone" value="any" required> 選不出來</label></fieldset><button class="fg-action">Find My Film ✧</button> <button type="reset" class="fg-action">重新測驗</button><div class="fg-result" aria-live="polite"></div></form></div>

<div class="fg-paper"><p class="fg-small">萱萱老師開課</p>
<h3>按下快門前你要知道</h3>
<details><summary>常看到ISO這個詞，後面的數字有什麼差別？</summary><p>ISO也就是感光度，常見的底片有 100、200、400 ，ISO越高通常越適合較暗環境，簡單來說就是在同一個環境對光的感知更靈敏，所以拍出來的東西就比較容易成功，但ISO高也會有缺點ㄛ，可以選擇喜歡以及適合的使用！</p></details>
<details><summary>第一卷底片要怎麼選ㄚ？</summary><p>先確認相機是使用 135 還是 120 的規格（或其他），再依照想拍的環境的光源選擇ISO不同的底片。通常會推薦從 ISO 200 和 ISO 400 的開始嘗試！</p></details>
<details><summary>一卷底片可以拍幾張？</summary><p>常見的底片通常是 24 或 36 張。</p></details>
<details><summary>拍完了怎麼看到我拍ㄉ東東⋯⋯？</summary><p>只要拍完之後送專門的沖洗店沖洗並掃描，就能取得數位照片ㄛ。</p></details>
<details><summary>為什麼用同一款底片拍出來顏色長不一樣？</summary><p>底片除了底片本身，拍攝當下的光線、曝光，以及鏡頭使用到店家沖洗及掃描都會影響到色彩，酷ㄅ。</p></details>
<details><summary>底片竟然有有效期限！？</summary><p>因為底片上的酷酷東西會隨著時間變質，導致色彩、感光度與成像變得不穩定，所以拍底片想要好的照片還是建議使用有效期限內的底片ㄛ！（不過拍過期卷也是一種樂趣哇）</p></details></div></div>`;

const wrap=root.querySelector('.fg-wrap');
const children=Array.from(wrap.children);const groups=[children.slice(0,3),[children[3]],[children[4]]];
const lab=document.createElement('div');lab.className='fg-paper';lab.innerHTML='<p class="fg-small">這年頭沖底片ㄉ好難找⋯⋯</p><h3>推推沖洗店家</h3><p>自己選擇喜歡ㄉ，但因為萱本人很急所以底下都是沖洗超快的店ㄏㄏ</p>';const shops=window.filmLabList||[];if(!shops.length){const empty=document.createElement('p');empty.textContent='店家推薦準備中。';lab.append(empty)}for(const [i,shop] of shops.entries()){const card=document.createElement('article');card.style.cssText='border-top:1px solid var(--border-color);padding:20px 0';const h=document.createElement('h3');h.textContent=String(i+1).padStart(2,'0')+'. '+shop.name;card.append(h);for(const k of ['area','note']){const t=document.createElement('p');t.textContent=shop[k]||'';card.append(t)}if(shop.photo){const img=document.createElement('img');img.src=shop.photo;img.alt=shop.name;img.style.cssText='max-width:100%;max-height:240px;object-fit:contain';card.append(img)}for(const [k,label] of [['map','Google Maps'],['instagram','Instagram']]){if(/^https?:\/\//i.test(shop[k]||'')){const link=document.createElement('a');link.href=shop[k];link.target='_blank';link.rel='noopener noreferrer';link.textContent=label+' ↗';link.style.marginRight='20px';card.append(link)}}lab.append(card)}groups.push([lab]);
const nav=document.createElement('div');nav.className='fg-page-nav';wrap.prepend(nav);
const panels=groups.map(items=>{const panel=document.createElement('div');items.forEach(el=>panel.append(el));wrap.append(panel);return panel});
const buttons=['底片圖鑑','底片推薦','新手教室','沖洗推薦'].map((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>switchPage(i);nav.append(b);return b});
function switchPage(i){panels.forEach((p,k)=>p.hidden=k!==i);buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))}switchPage(0);
const questions=Array.from(panels[2].querySelectorAll('details'));
questions.forEach(q=>{q.open=false;q.querySelector('summary').addEventListener('click',()=>{if(!q.open)questions.forEach(other=>{if(other!==q)other.open=false;});});});
const rolls=root.querySelector('.fg-rolls'),detail=root.querySelector('.fg-detail');
function render(){rolls.replaceChildren();if(!names.length){detail.textContent="目前沒有底片介紹。";return;}for(const name of names){const f=catalog[name]||{};const b=document.createElement('button');b.className='fg-roll';b.type='button';b.setAttribute('aria-pressed',String(name===active));const can=document.createElement('span');can.className='fg-can';can.style.setProperty('--can',f.can||'#aab8c1');can.style.setProperty('--band',f.band||'#59636a');const iso=document.createElement('b');iso.textContent=f.iso||'35mm';can.append(iso);b.append(can,document.createTextNode(name));b.onclick=()=>{active=name;tab=0;render()};rolls.append(b)}const f=catalog[active]||{};const matches=photos.filter(p=>canonicalFilm(p.film)===canonicalFilm(active)); if(f.featured) matches.sort((a,b)=>Number(b.src===f.featured)-Number(a.src===f.featured));detail.innerHTML='<p class="fg-small"></p><h3></h3><div class="fg-colors"></div><div class="fg-tabs"></div><div class="fg-content"></div>';detail.querySelector('h3').textContent=active;detail.querySelector('.fg-small').textContent=`ARCHIVE / ${matches.length} 張作品`;for(const c of f.colors||[]){const s=document.createElement('span');s.style.background=c;detail.querySelector('.fg-colors').append(s)}['認識底片','新手指南','實拍作品','我的心得'].forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(tab===i));b.onclick=()=>{tab=i;render()};detail.querySelector('.fg-tabs').append(b)});const content=detail.querySelector('.fg-content');if(tab===0){content.textContent=f.desc||'這款底片的介紹尚待補充。';if(f.iso){const p=document.createElement('p');p.textContent=`ISO ${f.iso} · 35mm · ${f.type||"彩色負片"}`;content.append(p)}if(f.colors){const p=document.createElement('small');p.textContent='色票顏色只是風格參考ㄛ，真的拍出來的顏色等你探索！';content.append(p)}}else if(tab===1){content.textContent=f.tip?`${f.scene}。${f.tip}`:'請先確認底片規格及感光度。'}else if(tab===3){content.textContent=f.note||'再讓我想想啦⋯⋯'}else{if(!matches.length){content.textContent='還沒有實拍圖給你看，等等 me 啊！';return}const strip=document.createElement('div');strip.className='fg-strip';matches.forEach((p,i)=>{const b=document.createElement('button');b.type='button';const img=document.createElement('img');img.src=p.src;img.alt=`${active} 實拍 ${i+1}`;img.loading='lazy';b.append(img);b.onclick=()=>{openPhotoModal(matches,i,active)};strip.append(b)});content.append(strip);const all=document.createElement('button');all.className='fg-action';all.textContent='View All Photos';all.onclick=()=>{openAlbum({name:active,photos:matches});};content.append(all)}}
const quiz=root.querySelector('.fg-quiz');
const result=quiz.querySelector('.fg-result');
quiz.addEventListener('reset',()=>result.replaceChildren());
quiz.addEventListener('change',()=>result.replaceChildren());
quiz.addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(quiz),light=d.get('light'),tone=d.get('tone');
 const profiles=[['Kodak Gold 200',200,'warm','travel'],['Kodak ColorPlus 200',200,'warm','daily'],['Kodak UltraMax 400',400,'bold','street'],['Fujifilm 200',200,'fresh','travel']];
 const ranked=profiles.filter(([name])=>catalog[name]).map(([name,iso,t,p])=>({name,iso:Number(catalog[name].iso)||iso,t,p})).map(f=>({...f,score:(light==='day'?(f.iso===200?8:3):light==='mixed'?(f.iso===400?8:1):(f.iso>=400?8:0))+(tone!=='any'&&tone===f.t?4:0)})).sort((a,b)=>b.score-a.score);
 result.replaceChildren();if(!ranked.length){result.textContent='目前沒有符合條件的底片。';return;}
 const add=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;result.append(el);return el;};
 add('p','選到你ㄌ');add('h3',ranked[0].name);const f=ranked[0];add('p',catalog[f.name].desc||'可依拍攝需求嘗試。');
 if(light==='night')add('p','因為很常夜間拍攝，所以優先考慮 ISO 400 的底片！');
 if(light==='night')add('p','注意：光源不充足仍可能曝光不夠導致無法成像，建議使用閃光燈（非常建議）（一定要）（拜託）');
 for(const item of ranked.slice(0,1)){const btn=add('button','來看看 '+item.name);btn.type='button';btn.className='fg-action';btn.onclick=()=>{active=item.name;tab=0;render();switchPage(0);detail.scrollIntoView({block:'start'});};}
 add('small','  我只負責推薦，不負責你的拍得怎麼樣（哈哈）');
});render();
})();
