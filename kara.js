// Kara kutu: ekran karti baglantisi koparsa son saniyelerde karta ne gittigini soyler. Yalniz sayar, cizime dokunmaz
export const karaKur=ren=>{const g=ren.getContext(),A={b:0,d:0,p:0,t:0},SON={b:-1,d:-1,p:-1,t:-1},t0=performance.now(),H=[];let yer=0;
 for(const [ad,k] of [['createBuffer','b'],['texStorage2D','d'],['linkProgram','p'],['texSubImage2D','t']]){const e=g[ad];g[ad]=function(...q){A[k]++;SON[k]=performance.now();return e.apply(g,q)}}
 return {kare(){H[yer++%120]=[ren.info.render.calls,ren.info.render.triangles,performance.now()]},
  // sure, en cok cizim ve ucgen, kac saniye once yeni sekil/doku/program gitti, son kareden beri gecen sure, toplam doku yazma, bellek
  yaz(){const s=performance.now(),L=H.filter(q=>q&&s-q[2]<6000),m=i=>L.reduce((a,q)=>Math.max(a,q[i]),0),o=k=>SON[k]<0?'-':((s-SON[k])/1000).toFixed(1),js=performance.memory;return `${((s-t0)/6e4).toFixed(1)}dk c${m(0)} u${Math.round(m(1)/1e3)}k b${o('b')} d${o('d')} p${o('p')} t${A.t} k${L.length?((s-Math.max(...L.map(q=>q[2])))/1000).toFixed(1):'-'} js${js?Math.round(js.usedJSHeapSize/1e6):'-'}`}}};
