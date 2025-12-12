
window.addEventListener("load", function() {
    const loader = document.querySelector('.preloader');
    loader.classList.add("hide")

})
document.addEventListener('DOMContentLoaded', () => {

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) =>{
    console.log(entry)
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.fade');
hiddenElements.forEach((el) => observer.observe(el));



let items = document.querySelectorAll('.pcontents #propp');
    let next = document.getElementById('next');
    let prev = document.getElementById('prev');
    
    let active = 2;
    function loadShow(){
        let stt = 0;
        items[active].style.transform = 'none';
        items[active].style.zIndex = 1;
        items[active].style.filter = 'none';
        items[active].style.opacity = 1;
        for(var i = active + 1; i < items.length; i++){
            stt++;
            items[i].style.transform = `translateX(${120*stt}px) scale(${1 - 0.1*stt}) perspective(16px) `;
            items[i].style.zIndex = -stt;
            items[i].style.filter = 'blur(3px)';
            items[i].style.opacity = stt > 2 ? 0 : 0.6;
        }
        stt = 0;
        for(var i = active - 1; i >= 0; i--){
            stt++;
            items[i].style.transform = `translateX(${-120*stt}px) scale(${1 - 0.1*stt}) perspective(16px) `;
            items[i].style.zIndex = -stt;
            items[i].style.filter = 'blur(5px)';
            items[i].style.opacity = stt > 2 ? 0 : 0.6;
        }
    }
    loadShow();
    next.onclick = function(){
        active = active + 1 < items.length ? active + 1 : active;
        loadShow();
    }
    prev.onclick = function(){
        active = active - 1 >= 0 ? active - 1 : active;
        loadShow();
    }

    let item = document.querySelectorAll('.wcontents #int');
    let nextt = document.getElementById('nextt');
    let prevv = document.getElementById('prevv');
    
    let activea = 2;
    function loadShoww(){
        let att = 0;
        item[activea].style.transform = 'none';
        item[activea].style.zIndex = 1;
        item[activea].style.filter = 'none';
        item[activea].style.opacity = 1;
        for(var j = activea + 1; j < item.length; j++){
            att++;
            item[j].style.transform = `translateX(${120*att}px) scale(${1 - 0.1*att}) perspective(16px) `;
            item[j].style.zIndex = -att;
            item[j].style.filter = 'blur(3px)';
            item[j].style.opacity = att > 2 ? 0 : 0.6;
        }
        att = 0;
        for(var j = activea - 1; j >= 0; j--){
            att++;
            item[j].style.transform = `translateX(${-120*att}px) scale(${1 - 0.1*att}) perspective(16px) `;
            item[j].style.zIndex = -att;
            item[j].style.filter = 'blur(5px)';
            item[j].style.opacity = att > 2 ? 0 : 0.6;
        }
    }
    loadShoww();
    nextt.onclick = function(){
        activea = activea + 1 < item.length ? activea + 1 : activea;
        loadShoww();
    }
    prevv.onclick = function(){
        activea = activea - 1 >= 0 ? activea - 1 : activea;
        loadShoww();
    }



})
const hamMenu = document.querySelector('.ham-menu');
const offScreenMenu = document.querySelector('.off-screen-menu');

hamMenu.addEventListener('click' , () => {
    hamMenu.classList.toggle('active');
    offScreenMenu.classList.toggle('active');
})
