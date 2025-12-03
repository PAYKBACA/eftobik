let slideIndex = 0;

function showSlide(n){
    var i;
    var slides = document.getElementsByClassName("slide");
    var dots = document.getElementsByClassName("dot");
    if (n >= slides.length){
        slideIndex = 0;
    }
    if (n <0){
        slideIndex = slides.length -1;
    }
    for (var i=0; i< slides.length; i++){
        slides[i].style.display = "none";
    }

    slides[slideIndex].style.display = "block"
    dots[slideIndex].className += " active";
}
showSlide(slideIndex);

function moveSlide(n){
    showSlide(slideIndex += n);
}
