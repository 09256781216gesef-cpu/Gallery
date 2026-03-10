function upDate(previewPic){

let display = document.getElementById("imageDisplay");

display.style.backgroundImage = "url('" + previewPic.src + "')";
display.innerHTML = previewPic.alt;

console.log("Image hovered:", previewPic.alt);

}

function unDo(){

let display = document.getElementById("imageDisplay");

display.style.backgroundImage = "";
display.innerHTML = "Hover over an image below to display it here.";

}

function initializeGallery(){

console.log("Gallery initialized");

let figures = document.querySelectorAll("figure");

figures.forEach(function(fig, index){

fig.setAttribute("tabindex","0");

let img = fig.querySelector("img");

fig.addEventListener("mouseover", function(){
upDate(img);
});

fig.addEventListener("mouseleave", function(){
unDo();
});

fig.addEventListener("focus", function(){
upDate(img);
});

fig.addEventListener("blur", function(){
unDo();
});

});

}