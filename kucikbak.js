// Kopegin bakimi: adi, toklugu ve buyumesi. Tokken oynanan her dakika biraz buyur, acken durur; yemek eldeki paydan (Mahsuni satar) ya da ucuz.
// Kayit 'kp': [buyume 0-1000, tokluk 0-1000, yemek payi, kac kez beslendi, ad harfleri...]
const $=i=>document.getElementById(i),kis=(v,a,b)=>v<a?a:v>b?b:v;
// tokken tam buyume (dakika), bir ogunun yettigi oyun suresi (dakika)
const BUY=120,TOK=22,ESIK=[[.22,a=>`${a} mezin dibe: êdî ji guran natirse`],[.5,a=>`${a} xurt bû: êdî xurttir gez dike`],[.8,a=>`${a} êdî kûçikekî şivanan e: gur jê ditirsin`]],ONERI=['Şêro','Boz','Reşo','Gurzo','Belek','Kejo'];
export const kucikBakKur=({KUC,ILR,PARA,P,ISL,uyari,ses,panel,oyun,kavga,hikaye})=>{let D=null,kir=0,bt=0,ht=0,acT=300;
 const oku=()=>{const v=ILR.al('kp');if(v&&v.length>=4)D=v.slice();else{const c=ILR.esya('cirok');/* eski kayit: hikayeyi bitirenin kopegi buyuktu, buyuk kalir */D=[c>=8?800:c>=5?120:0,600,3,0]}uygula()},
  yaz=()=>{kir=0;ILR.koy('kp',D.map(Math.round))},ad=()=>D.length>4?String.fromCharCode(...D.slice(4)):'',adK=()=>ad()||'kûçikê xwe',uygula=()=>{KUC.buyu(D[0]/1000)};
 const adKoy=y=>{y=String(y).replace(/[^\p{L} '-]/gu,'').trim().slice(0,12);if(!y)return false;y=y[0].toLocaleUpperCase('ku')+y.slice(1);D.length=4;for(let i=0;i<y.length;i++)D.push(y.charCodeAt(i));yaz();return true},
  art=n=>{const o=D[0]/1000;D[0]=kis(D[0]+n*1000,0,1000);kir=1;const b=D[0]/1000;for(const [e,y] of ESIK)if(o<e&&b>=e){uyari(y(ad()||'Kûçikê te'));KUC.havla(1.2);yaz()}uygula()};
 // ---------------- ad verme penceresi
 const st=document.createElement('style');st.textContent=`#kcA{position:fixed;inset:0;z-index:7;display:grid;place-items:center;background:#0b0906b3;padding:14px}#kcA[hidden]{display:none}#kcA form{width:min(430px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:20px 24px 22px;border-radius:18px;background:#1b1710f7;box-shadow:var(--golge),inset 0 0 0 1px var(--cizgi)}#kcA h2{margin:0 0 4px;font:400 28px/1.15 var(--bas)}#kcA p{margin:0 0 12px;color:var(--soluk);font-size:16px}#kcA input{width:100%;box-sizing:border-box;min-height:48px;padding:0 14px;border-radius:12px;border:1.5px solid #e0b87866;background:#0006;color:#fffaf0;font:600 19px/1 system-ui,sans-serif}#kcA .o{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}#kcA .o button{min-height:44px;padding:0 14px;font-size:16px}`;document.head.append(st);
 const k=document.createElement('div');k.id='kcA';k.hidden=true;k.innerHTML=`<form role="dialog" aria-modal="true" aria-label="Navê kûçik"><h2>Navê kûçikê te çi be?</h2><p>Paşê ji nexşeyê dikarî biguherî.</p><input maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nav"><div class="o">${ONERI.map(o=>`<button type="button" class="i">${o}</button>`).join('')}</div><button type="submit">Temam</button></form>`;document.body.append(k);const f=k.firstChild,g=f.querySelector('input');let bitF=null;
 const kapa=()=>{if(k.hidden)return;k.hidden=true;g.blur();const b=bitF;bitF=null;if(b)b();else panel(false)};
 f.querySelector('.o').addEventListener('click',e=>{const b=e.target.closest('button');if(b)g.value=b.textContent});f.addEventListener('submit',e=>{e.preventDefault();if(!adKoy(g.value||ONERI[0]))return g.focus();const s=ses();s&&s.tamam&&s.tamam();uyari(`Navê kûçikê te: ${ad()}`);kapa()});
 k.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')kapa()});k.addEventListener('keyup',e=>e.stopPropagation());
 // ---------------- besleme: yanindayken E
 const ac=()=>D[1]<550,yakin=()=>!P.bin&&!P.tasi&&KUC.boy&&Math.hypot(P.x-KUC.x,P.z-KUC.z)<1.9&&Math.abs(P.y-KUC.y)<1.2;
 ISL.push(()=>{if(!oyun()||kavga()||hikaye()||!yakin()||KUC.ye>0)return null;if(!ad())return {t:'is',y:'Navekî bide kûçik',f:()=>S.adSor()};if(!ac())return null;return {t:'is',y:`Xwarin bide ${ad()}`,f:()=>S.besle()}});
 PARA.raf({tur:'Xwarin',ad:'Xwarina kûçik',not:()=>`Sê caran têr dike${D&&D[2]?` · li cem te: ${D[2]}`:''}`,fiyat:6,uygun:()=>!KUC.boy||D[2]>=12?2:'',al(){D[2]+=3;yaz()}});
 const S={oku,ad,get aclik(){return ac()},get buyume(){return D[0]/1000},get pay(){return D[2]},art,
  // liste satiri: haritada
  satir(){return D[1]<=0?'Pir birçî ye':ac()?'Birçî ye':D[0]>=1000?'Têr û xurt e':'Têr e, mezin dibe'},
  adSor(son){oku();bitF=son||null;k.hidden=false;panel(true);g.value=ad();setTimeout(()=>{if(!matchMedia('(pointer:coarse)').matches)g.focus()},60)},
  besle(){if(!D[2]){uyari('Xwarina kûçik nemaye: Xalo Mahsun difiroşe');return false}D[2]--;D[1]=1000;D[3]++;KUC.ye=3.2;KUC.havla(.7);const s=ses();s&&s.tamam&&s.tamam();art(.015);yaz();return true},
  // hikayedeki ilk ekmek
  ilk(){D[1]=1000;D[2]=Math.max(D[2],3);yaz()},
  gun(dt){if(!D)oku();if(!KUC.boy||!oyun())return;bt+=dt;if(bt<1)return;const n=bt;bt=0;if(D[1]>0){D[1]=Math.max(0,D[1]-n*1000/(TOK*60));if(D[0]<1000)art(n/(BUY*60))}/* ac kopek arada bir inler, yazi seyrek cikar */else if((acT-=n)<0){acT=420;KUC.havla(.5);uyari(`${ad()||'Kûçikê te'} birçî ye`)}if(kir&&(ht+=n)>25){ht=0;yaz()}}};
 ILR.dinle(oku);return S};
