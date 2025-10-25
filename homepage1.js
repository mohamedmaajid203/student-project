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

// $('.owl-carousel').owlCarousel({
//   loop: true,
//   margin: 20,
//   nav: true,
//   dots: false,
//   autoplay : true,
//   autoplayTimeout : 2000,
//   autoplayHoverPause : true,
  
//   responsive: {
//     0: {
//       items: 1
//     },
//     600: {
//       items: 2
//     },
//     1000: {
//       items: 3
//     }
//   }
// });

  $('.owl-carousel').owlCarousel({
    loop: true,
    margin: 20,
    nav: true,
    dots: false,
    autoplay: true,
    autoplayTimeout: 1000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1   // 📱 Mobile: 1 image
      },
      600: {
        items: 2   // 📱 Tablets: 2 images
      },
      1000: {
        items: 3   // 💻 Desktop: 3 images
      },
      1400: {
        items: 4   // 🖥️ Large screen: 4 images
      }
    }
  });

//   const navLinks = document.querySelectorAll('.nav-link');
// navLinks.forEach(link => {
//   link.addEventListener('click', e => {
//     e.preventDefault();
//     const targetId = link.getAttribute('href').substring(1);
//     const target = document.getElementById(targetId);
//     target.scrollIntoView({ behavior: 'smooth' });
//   });
// });

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('open');
});

// Owl Carousel
// $(document).ready(function(){
//   $(".owl-carousel").owlCarousel({
//     loop:true,
//     margin:20,
//     nav:true,
//     autoplay:true,
//     autoplayTimeout:4000,
//     responsive:{
//       0:{ items:1 },
//       576:{ items:1 },
//       768:{ items:2 },
//       992:{ items:3 }
//     }
//   });
// });