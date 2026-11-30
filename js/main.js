(function(){
  var b=document.getElementById("burger"),m=document.getElementById("mobmenu");
  if(!b||!m){return;}
  b.addEventListener("click",function(){
    var o=m.classList.toggle("open");
    b.setAttribute("aria-expanded",o?"true":"false");
    b.textContent=o?"✕":"☰";
  });
})();
