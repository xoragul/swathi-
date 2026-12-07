const navLinks=document.querySelectorAll('.nav-menu .nav-link');
const menuOpenButton=document.querySelector('#menu-open-button');
const menuCloseButton=document.querySelector('#menu-close-button');


/* Toggle mobile menu visibility */
menuOpenButton.addEventListener('click',()=>{
    document.body.classList.toggle('show-mobile-menu')
})

/* Close menu when the close button is clicked */
menuCloseButton.addEventListener('click',()=>
menuOpenButton.click());

/* Close menu when the nav links is clicked */
navLinks.forEach(link =>{
  link.addEventListener("click",()=> menuOpenButton.click());
});




/* ------------------------------------- Initialize Swiper code ----------------------------------------------------*/

const swiper = new Swiper('.slider-wrapper', {
  // Optional parameters
  loop: true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets: true, 
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },


 /* Responsive breakpoint*/ 
  breakpoints:{
    0:{
        slidesPerView:1
    },
    768:{
        slidesPerView:2
    },
    1024:{
        slidesPerView:1
    },

  }

});



