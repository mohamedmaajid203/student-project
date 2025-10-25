// $('.owl-carousel').owlCarousel({
//     loop:true,
//     margin:10,
//     nav:true,
//     responsive:{
//         0:{
//             items:1
//         },
//         600:{
//             items:2,
//             margin:10,
//         },
//         1000:{
//             items:5
//         }
//     }
// })

$(document).ready(function(){
  // Owl Carousel for Gallery
  $(".owl-carousel").owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    dots:true,
    autoplay:true,
    autoplayTimeout:3000,
    autoplayHoverPause:true,
    responsive:{
      0:{ items:1 },
      576:{ items:1 },
      768:{ items:2 },
      992:{ items:3 },
      1400:{ items:4 }
    }
  });

  // Smooth scroll for navbar links
  $('.nav-link').on('click', function(e){
    e.preventDefault();
    var target = $(this).attr('href');
    $('html, body').animate({
      scrollTop: $(target).offset().top - 70
    }, 800);
  });
});