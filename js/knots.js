(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var box=document.createElement('div');box.className='knots';box.setAttribute('aria-hidden','true');
var n=innerWidth<760?14:26;
for(var i=0;i<n;i++){
var k=document.createElement('i'),size=10+Math.random()*12,time=14+Math.random()*14;
k.style.cssText='left:'+((i+Math.random())*100/n)+'%;width:'+size+'px;height:'+size+'px;opacity:'+(.25+Math.random()*.35)+';animation-duration:'+time+'s;animation-delay:-'+(Math.random()*time)+'s;--drift:'+(Math.random()*80-40)+'px';
box.appendChild(k);
}
document.body.appendChild(box);
})();
