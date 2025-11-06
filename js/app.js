
let toggler=document.querySelector("#navtogglar");
let navlist=document.querySelector(".navlist");

// console.log(togglar, navlist);


toggler.addEventListener("click", listDisplay);

function listDisplay(){
    // alert('clicked')
    navlist.classList.toggle("showlist");
}



 const swiper = new Swiper(".mySwiper", {
    loop: true,
    speed: 600,
    slidesPerView: 1,         // one testimonial row at a time
    allowTouchMove: true,     // enable swipe on mobile
    navigation: {
      prevEl: ".slider-btn-left",   // LEFT button goes to previous
      nextEl: ".slider-btn-right",  // RIGHT button goes to next
    },
    keyboard: { enabled: true },
    a11y: {
      enabled: true,
      prevSlideMessage: "Previous testimonials",
      nextSlideMessage: "Next testimonials",
    },
  });