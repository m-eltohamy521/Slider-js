

var images = Array.from(document.querySelectorAll(".row img"));
var poupop = document.getElementById("poupop");
var imgCont = document.getElementById("imgCont");

var close = document.querySelector(".close");
var left = document.querySelector(".left");
var right = document.querySelector(".right");
var globelIndex;
var currentSlider = document.querySelector(".current-slider");
var totalSlider = document.querySelector(".total-slider");
for (let i = 0; i < images.length; i++) {
    
    images[i].addEventListener("click", (e) => {
        document.body.style.overflow = "hidden"
        poupop.style.display = "flex";
        var currentIndex = images.indexOf(e.target);
        globelIndex = currentIndex;
        var targetSrc = e.target.getAttribute("src");
        imgCont.style.backgroundImage = `url("${targetSrc}"`
        totalSlider.innerHTML = images.length;
        currentSlider.innerHTML = currentIndex + 1;
    });
};

function closeSlider() {
    poupop.style.display = "none";
    document.body.style.overflow = "auto"
}
function getPrevSlider() {
    globelIndex++;    
    if (globelIndex >= images.length) {
        globelIndex = globelIndex - images.length;
    }
    imgCont.style.backgroundImage = `url("${images[globelIndex].getAttribute("src")}"`
    currentSlider.innerHTML = globelIndex + 1;
}
function getNextSlider() {
    globelIndex--;
    if (globelIndex < 0) {
        globelIndex = globelIndex + images.length;
    }
    imgCont.style.backgroundImage = `url("${images[globelIndex].getAttribute("src")}"`
    currentSlider.innerHTML = globelIndex+1;
}

close.addEventListener("click", () => {
    closeSlider()
    
})
right.addEventListener("click", () => {
    getPrevSlider()
})
left.addEventListener("click", () => {
    getNextSlider()
})


document.addEventListener("keyup", (e) => {
    if (e.key == "Escape") {
        closeSlider()
        
    }
    if (e.key == "ArrowRight") {
        getPrevSlider()
    }
    if (e.key == "ArrowLeft") {
        getNextSlider()
    }

})
document.addEventListener("click", (e) => {
    if (e.target.id == "poupop") {
        closeSlider()
    }
})

