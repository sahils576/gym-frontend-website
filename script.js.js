let menu=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menu.onclick=()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
window.onscroll=()=>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}
const typed = new Typed('.Multiple', {
      strings: ['Stay Fit', 'Stay Healthy', 'Push Your Limits', 'Achieve Your Goals','Power Your Performance', 'Transform Your Body'],
       typeSpeed: 60,
  backSpeed: 60,
  backDelay: 1000,
  loop: true,
  showCursor: true,
  cursorChar: '|'
    });