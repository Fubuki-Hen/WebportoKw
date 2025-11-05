let header = document.getElementById("header");

let title = document.querySelector (".title");

let menu = document.querySelectorAll(".menu ul li a");

function ubahWarnaHeader(){
    if (window.scrollY > 0){
         header.style.backgroundColor = "rgb(185, 25, 25)";
    header.style.borderBottom = "none";
    title.style.color = "white";
    menu.forEach (function(item){
        item.style.color = "white";
    })
    }else{
        header.style.backgroundColor = "transparent";
        header.style.borderBottom = "1px solid rgb(237, 236, 236)";
        title.style.color = "black";
        menu.forEach(function(item){
            item.style.color = "black";
        })
    }
   
}
window.addEventListener("scroll", ubahWarnaHeader)

let floatingbutton = document.getElementById("floating-button");

function susuhidden(){
    if(window.scrollY > 0){
        floatingbutton.style.display = "flex";
    } else{
        floatingbutton.style.display = "none";
    }
}

window.addEventListener("scroll",susuhidden);

function scrollOnTop(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

floatingbutton.onclick = scrollOnTop;

let about = document.querySelector('.menu ul li a[href="#About"]');
let hero = document.querySelector('.menu ul li a[href="#Home"]');

let aboutSection = document.getElementById("About");
let heroSection = document.getElementById("Home");

function scrollToAbouto(event){
    event.preventDefault();
    aboutSection.scrollIntoView({
        behavior: "smooth"
    });
}

function scrollToHome(event){
    event.preventDefault();
    heroSection.scrollIntoView({
        behavior: "smooth"
    });
}

about.onclick = scrollToAbouto;
hero.onclick = scrollToHome;

let menuBars = document.getElementById
("menu-bars");
let sidebarResponsive = document.getElementById("sidebar-responsive");
let closeSidebar =  document.getElementById("close-sidebar");

let resolution =  window.matchMedia("(max-width: 768px)");
function responsiveScreen(screen) {
    if (screen.matches) {
        menuBars.style.display = "block";
        menuBars.addEventListener("click", function () {
            sidebarResponsive.style.display = "block";
            menuBars.style.display = "none";
        });
        closeSidebar.addEventListener("click", function () {
            sidebarResponsive.style.display = "none";
            menuBars.style.display = "block";
        });
    }else{
        sidebarResponsive.style.display = "none";
        menuBars.style.display = "none";
    }
}

responsiveScreen(resolution);
resolution.addEventListener("change", responsiveScreen);