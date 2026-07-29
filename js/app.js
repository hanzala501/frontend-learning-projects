// JavaScript function to toggle the navigation menu
function toggleNav() {
  var nav = document.querySelector('.navbar');
  nav.classList.toggle('active');

  var yourElement = document.querySelector('.nav-toggle');
  yourElement.classList.toggle('new-class');
}


// JavaScript to toggle the dropdown on click
const dropdownItems = document.querySelectorAll('.dropdown');
dropdownItems.forEach((item) => {
  const toggleButton = item.querySelector('a'); // The link that triggers the dropdown
  const submenu = item.querySelector('.dropdown-menu');

  toggleButton.addEventListener('click', function (e) {
    e.preventDefault(); // Prevent the link from navigating to a new page
    submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
  });

  // Close the dropdown when clicking outside of it
  document.addEventListener('click', function (e) {
    if (submenu.style.display === 'block' && !item.contains(e.target)) {
      submenu.style.display = 'none';
    }
  });

  // Prevent clicks inside the submenu from closing it
  submenu.addEventListener('click', function (e) {
    e.stopPropagation();
  });
});




// const slider = document.querySelector('.slider');
// let slideIndex = 0;

// function showSlide(index) {
//   slider.style.transform = `translateX(-${index * 100}%)`;
// }

// function autoSlide() {
//   slideIndex = (slideIndex + 1) % 3; // Adjust the number of slides
//   showSlide(slideIndex);
// }

// function prevSlide() {
//   slideIndex = (slideIndex - 1 + 3) % 3; // Ensure a positive index
//   showSlide(slideIndex);
// }

// function nextSlide() {
//   slideIndex = (slideIndex + 1) % 3; // Adjust the number of slides
//   showSlide(slideIndex);
// }

// // Set an interval to auto-slide every 5 seconds (5000 milliseconds)
// const slideInterval = setInterval(autoSlide, 5000);











// const sliders = document.querySelector('.sliders');
// let currentIndex = 0;
// const numCards = 11; // Number of cards in the slider
// const cardWidth = 700 / numCards; // Width of each card in percentage

// function showSlide(index) {
//   const translateX = -index * cardWidth;
//   sliders.style.transform = `translateX(${translateX}%)`;
// }

// function autoSlide() {
//   currentIndex = (currentIndex + 1) % numCards;
//   showSlide(currentIndex);
// }

// const slidesInterval = setInterval(autoSlide, 3000); // Adjust the interval as needed (3 seconds in this example)

// // Support for swiping to next card
// let startX = null;

// sliders.addEventListener('touchstart', (e) => {
//   startX = e.touches[0].clientX;
// });

// sliders.addEventListener('touchmove', (e) => {
//   if (startX !== null) {
//     const currentX = e.touches[0].clientX;
//     const deltaX = currentX - startX;

//     if (deltaX > 30) {
//       // Swipe to the right (previous card)
//       currentIndex = (currentIndex - 1 + numCards) % numCards;
//       showSlide(currentIndex);
//     } else if (deltaX < -30) {
//       // Swipe to the left (next card)
//       currentIndex = (currentIndex + 1) % numCards;
//       showSlide(currentIndex);
//     }

//     startX = null;
//   }
// });

// // Pause auto sliding while holding a card
// sliders.addEventListener('touchstart', () => {
//   clearInterval(slideInterval);
// });

// sliders.addEventListener('touchend', () => {
//   slideInterval = setInterval(autoSlide, 3000); // Resume auto sliding after releasing the card
// });



