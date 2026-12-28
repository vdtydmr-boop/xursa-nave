// Can: kucuk haritanin sol yanindaki bes dilimli yay. Vurulunca bir dilim gider, ekranin kenarlari kizarir;
// bir sure vurulmayinca yavasca dolar, oturup dinlenince daha cabuk. Biterse canKur'u cagiran bayilmayi oynatir
export const canKur=({hrt,arka})=>{let N=5,AC=26,BO=6.5;const kis=(v,a,b)=>Math.min(b,Math.max(a,v)),
 // yay: 180 derece (sol) ortada, alttan uste dolar
 bas=180-65,no=a=>{const q=a*Math.PI/180;return [50+47.4*Math.cos(q),50+47.4*Math.sin(q)].map(v=>v.toFixed(2)).join(' ')},yay=(a,b)=>`M${no(a)}A47.4 47.4 0 0 1 ${no(b)}`,dil=(i,q)=>{const a=bas+AC*i+BO/2;return yay(a,a+(AC-BO)*q)};
 const s=document.createElement('div');s.id='can';s.setAttribute('role','meter');s.setAttribute('aria-label','Can');s.setAttribute('aria-valuemin',0);s.setAttribute('aria-valuemax',N);
 const dilY=()=>{let y='';for(let i=0;i<N;i++){const d=dil(i,1);y+=`<path class="z" d="${d}"/><path class="d" d="${d}"/>`}return y};
 s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${dilY()}</svg><i><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.500C4.500 15 2 11.200 2 7.300 2 4.300 4.300 2 7.100 2 9.100 2 10.900 3.100 12 5c1.100-1.900 2.900-3 4.900-3C19.700 2 22 4.300 22 7.300c0 3.900-2.500 7.700-10 13.200z"/></svg></i><b id="sev"></b>`;hrt.append(s);
 let D=[...s.querySelectorAll('.d')];const K=document.createElement('div');K.id='kan';arka.after(K);let c=N,t=99,son=-1;
 const yaz=()=>{if(Math.abs(c-son)<.012&&(c<N||son===N))return;son=c;D.forEach((d,i)=>{const q=kis(c-i,0,1);d.setAttribute('d',dil(i,Math.max(q,.02)));d.style.opacity=q>.02?1:0});s.className=(c>=N?'dolu':'')+(c<=1.05?' az':c<=2.05?' orta':'');K.className=c<=1.05?'az':'';s.setAttribute('aria-valuenow',Math.ceil(c-.01))};yaz();
 return {get can(){return c},get N(){return N},
  // seviye atladikca yay daha cok dilime bolunur (5 ile 10 arasi)
  boy(n){if(n===N)return;c=c>=N?n:Math.min(c,n);N=n;AC=130/n;BO=n>8?4.4:n>6?5.4:6.5;s.setAttribute('aria-valuemax',N);s.firstElementChild.innerHTML=dilY();D=[...s.querySelectorAll('.d')];son=-1;yaz()},/* true: can bitti */vur(n=1){if(c<=0||window.GEC&&GEC.olmez/* yonetici gucu */)return false;c=Math.max(0,Math.ceil(c-.35)-n);t=0;yaz();K.animate([{opacity:1},{opacity:.75,offset:.2},{opacity:c<=1.05?.4:0}],{duration:850,easing:'ease-out'});s.animate([{transform:'scale(1)'},{transform:'scale(1.09)',offset:.25},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});return c<=0},
  iyi(n=1){if(c<=0)return;c=Math.min(N,c+n);yaz()},dol(){c=N;t=99;yaz()},gun(dt,{kov,otur}){t+=dt;if(c<=0||c>=N)return;if(!kov&&t>(otur?3:8)){c=Math.min(N,c+dt*(otur?.45:.2));yaz()}}}};
