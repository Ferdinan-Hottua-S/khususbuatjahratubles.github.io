
const $=s=>document.querySelector(s),main=$('main'),ink='#582648'
const palette={x:ink,p:'#ff5893',r:'#db286b',w:'#fffaf1',l:'#ffbed6',y:'#ffdd59',o:'#ff983f',b:'#c88aff',d:'#e4bdd4'}
const love=['.xx...xx.','xppx.xppx','xwppxpppx','xpppppprx','.xpppprx.','..xpprx..','...xrx...','....x....']

function sprite(c,rows,X=0,Y=0){rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(palette[v]){c.fillStyle=palette[v];
c.fillRect(X+i,Y+j,1,1)}}))}

function setup(el,w,h){el.width=w;
el.height=h;
return el.getContext('2d')}
sprite(setup($('#heart'),9,8),love)

function landscape(){
let w=Math.round(innerWidth/(innerWidth>800?4:3)),h=Math.round(innerHeight/(innerWidth>800?4:3)),c=setup($('#sky'),w,h),seed=21,r=()=> (seed=seed*16807%2147483647)/2147483647
let g=c.createLinearGradient(0,0,0,h);
config.langit.forEach((v,i)=>g.addColorStop(i/2,v));
c.fillStyle=g;
c.fillRect(0,0,w,h)
for(let i=0;i<w*h/390;
i++){let x=~~(r()*w),y=~~(r()*h);
c.fillStyle='#fff8db';
c.fillRect(x,y,1,1);
if(r()<.18){c.fillRect(x-1,y,3,1);
c.fillRect(x,y-2,1,5)}}

function cloud(x,y){for(let k of [3,0]){c.fillStyle=k?'#ffadc8':'#fff5eb';
for(let [a,b,m] of [[0,4,53],[4,8,43],[10,13,19],[14,17,11],[32,11,10]])c.fillRect(x+a,y-b+k,m,b)}}
for(let i=0;i<4;
i++){cloud(~~(w*.08)-37+i%2*12,~~(h*(.24+i*.18)));
cloud(~~(w*.92)-19-i%2*13,~~(h*(.18+i*.19)))}
for(let j=0;
j<3;
j++)for(let x=0;
x<w;
x++){let y=~~(h*(.79+j*.075)+Math.sin(x*.04+j*4)*5-12*Math.abs(x/w-.5));
c.fillStyle=['#c39ae9','#76bd98','#9bdb8d'][j];
c.fillRect(x,y,1,h);
c.fillStyle=['#e3b9f7','#ade49e','#def59a'][j];
c.fillRect(x,y,1,3)}
for(let i=0;i<w*.57;
i++){let x=~~(r()*w),y=~~(h*(.93+r()*.08));
c.fillStyle='#68b98d';
c.fillRect(x,y,2,1);
if(i%6===0)sprite(c,i%12?['.w.','wyw','.w.']:['.p.','pyp','.p.'],x,y-3)}
}
onresize=landscape;
landscape()
const letters={H:'101101101111101101101',a:'000110001111101101111',p:'000110101101110100100',y:'000101101111001101111',B:'110101101110101101110',i:'1001111',r:'000101110100100100100',t:'010010111010010010011',h:'100100110101101101101',d:'001001011101101101111','!':'1111101'}

function title(){
let c=setup($('#title'),104,44)
for(let [line,word] of ['Happy','Birthday!'].entries()){let a=[...word].map(v=>letters[v]),x=(104-a.reduce((s,v)=>s+v.length/7*3+3,0)+3)/2
let dots=[];
for(let v of a){let n=v.length/7;
[...v].forEach((b,i)=>{if(+b)dots.push([Math.floor(x)+i%n*3,2+line*20+Math.floor(i/n)*2.5|0])});
x+=3*n+3}
for(let [pad,dy,color] of [[2,2,ink],[2,0,ink],[1,0,'#fff9ee'],[0,0,line?'#ff5594':'#fff5cb']]){c.fillStyle=color;
for(let [u,v] of dots)c.fillRect(u-pad,v-pad+dy,3+pad*2,3+pad*2)}}
}

function art(){
let c=setup($('#art'),92,49)

function rect(x,y,w,h,color){c.fillStyle=color;
c.fillRect(x,y,w,h)}
rect(9,44,74,3,'#e589af');
rect(15,47,62,1,'#e589af')
const bun=['...xxx...xxx...','..xwwwx.xwwwx..','..xwlwx.xwlwx..','..xwlwx.xwlwx..','..xwlwx.xwlwx..','..xwwwxxxwwwx..','.xwwwwwwwwwwwx.','xwwwwwwwwwwwwwx','xwwwxwwwwwxwwwx','xwlwxwwwwwxwlwx','xwllwwxwxwwllwx','.xwwwwwxwwwwwx.','..xxwwwwwwwxx..','..xwwxwwwxwwx..','..xwwxwwwxwwx..','..xdddddddddx..','..xwwwxxxwwwx..','...xxx...xxx...']
c.save();
c.scale(2,2);
sprite(c,bun,6,5);
c.restore()
for(let k of [-1,1]){c.save();
c.translate(56,20);
c.scale(k,1);
sprite(c,['.......xxxxx..','.....xxpppppx.','....xppwwwpppx','...xpppxxxpppx','..xpppx..xpppx','.xpppx..xppprx','xppppxxxppprx.','xrrrrrrrrrrx..','xxxxxxxxxxx...'],0,-10);
c.restore()}
for(let [x,y,w,h] of [[39,24,34,22],[36,18,40,9]]){rect(x,y,w,h,ink);
rect(x+2,y+2,w-4,h-4,'#ff548d');
rect(x+2,y+2,w-4,2,y==24?'#db286b':'#ffb3c9');
rect(x+w-6,y+2,4,h-4,'#dc2864');
rect(51,y,10,h,ink);
rect(53,y+2,6,h-4,'#ffdc54');
rect(53,y+2,2,h-4,'#fff598')}
sprite(c,love,33,1);
sprite(c,love,77,11)
for(let [x,y] of [[5,23],[84,32],[46,6]])sprite(c,['..x..','..x..','.xyx.','xwwwx','.xyx.','..x..'],x,y)
}
