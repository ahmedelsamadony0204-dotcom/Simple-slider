var mainImage=document.getElementById("mainImage")
var imageItem=document.querySelectorAll(".imageItem")
for(var i=0;i<imageItem.length;i++){
imageItem[i].addEventListener("click",function(e){
var clickItem=e.target
var imgSrc=clickItem.getAttribute("src")
mainImage.setAttribute("src",imgSrc)
})

}