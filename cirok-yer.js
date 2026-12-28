// Hikayenin yerleri (x, z). Koylulerin ve yollarin yerleri oyundan gelir
export const AGIL={x:197,z:-360,r:7,kapi:-.437},ATES=[[184,-347],[207,-364],[205,-351.5]];
export const YER={sivan:[190.2,-352.2,-.3],
 // kecinin saklandigi yer ve urkunce kactigi iki yer; keciYol: aramaya baslanacak yol kenari
 keci:[[396,58],[390,47],[401,68]],keciYol:[383,62],
 izYol:[[449,-133],[452,-166],[455,-198]],reis:[452,-236],
 // Xoce yavruyu buraya getirir: koku izinin ustunde, agila yuz metre
 xoce:[112.2,-323.4,2.2],
 // yavru kopegin koku izi: Bibi'nin oradan agila, sokaklardan (rota.js ile bir kez hesaplandi)
 kopekYol:[[-55.3,-297.5],[-55.8,-294.8],[-54.8,-292.8],[-53.5,-292.1],[-49.4,-292.7],[-48.3,-294.3],[-48,-300.3],[-33.3,-313.7],[-31.6,-314.5],[-11.1,-314],[-4.8,-312.2],[.3,-311.7],[3.3,-314.2],[10.7,-316.9],[24.1,-316.6],[25.7,-318.6],[28.1,-329],[30.5,-330.5],[70,-328.1],[113.9,-325.5],[117.1,-323.7],[138.9,-302.4],[139.8,-301.7],[141.8,-301.5],[166.7,-319.1],[191.3,-342.3],[193.1,-345.4]],
 tasY:[246,-357],kuzu:[334,-372],reis2:[320,-368],
 oturma:[0,1,2,3,4,5].map(i=>{const a=-2.2+i*1.047;return [ATES[0][0]+Math.sin(a)*2.3,ATES[0][1]+Math.cos(a)*2.3]})};
// izler: noktalar arasinda dort ayakli yuruyus; durak basinda kume
export const izler=()=>{const L=[];let s=5;const R=(a,b)=>{s=(s*16807)%2147483647;return a+(b-a)*s/2147483647},Y=[[441,-121],...YER.izYol];for(let k=1;k<Y.length;k++){const [ax,az]=Y[k-1],[bx,bz]=Y[k],l=Math.hypot(bx-ax,bz-az),a=Math.atan2(bx-ax,bz-az),n=Math.floor(l/.62);for(const [w,o0] of [[0,0],[1,.55]])for(let i=0;i<n;i++){const t=(i+w*.4)/n,q=.5*Math.sin(t*7+k+w),o=(i%2?.11:-.11)+o0+q,c=Math.cos(a),e=Math.sin(a);L.push([ax+(bx-ax)*t+c*o,az+(bz-az)*t-e*o,a+R(-.2,.2)])}}return L};
