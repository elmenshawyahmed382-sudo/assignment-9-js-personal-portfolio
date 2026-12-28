
var projects = [
  { name: "money-manger", image: "images/money-manger.jpg" },
  { name: "Games Arena",  image: "images/games-arena.jpg" },
  { name: "Elite Homes",  image: "images/elite-homes.jpg" },
  { name: "What's For Dinner", image: "images/dinner.jpg" },
  { name: "the-ux-review",  image: "images/the-ux-review.jpg" }
];
var projectsBox = document.getElementById("projects");
for (var p = 0; p < projects.length; p++) {
  projectsBox.innerHTML +=
    '<div class="box project-card" data-category="' + projects[p].type + '">' +
    '<img src="' + projects[p].image + '" alt="' + projects[p].name + '">' +
    '<h3>' + projects[p].name + '</h3></div>';
}

var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll("nav a");

function updateActiveLink() {
  var currentId = "";
  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 150) {
      currentId = sections[i].getAttribute("id");
    }
  }
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    currentId = "contact";
  }
  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("href") === "#" + currentId) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}


var html = document.querySelector("html");
if (localStorage.getItem("theme") === "light") {
  html.classList.remove("dark");
}
document.getElementById("theme-btn").addEventListener("click", function () {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});


var tabs = document.querySelectorAll(".tab-btn");
var cards = document.querySelectorAll(".project-card");

function filterProjects(e) {
  var filter = e.currentTarget.getAttribute("data-filter");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
  }
  e.currentTarget.classList.add("active");
  for (var j = 0; j < cards.length; j++) {
    if (filter === "all" || cards[j].getAttribute("data-category") === filter) {
      cards[j].style.display = "";
    } else {
      cards[j].style.display = "none";
    }
  }
}
for (var a = 0; a < tabs.length; a++) {
  tabs[a].addEventListener("click", filterProjects);
}


var track = document.getElementById("track");
var slides = document.querySelectorAll(".testimonial");
var dotsBox = document.getElementById("dots");

function getMaxIndex() {
  if (window.innerWidth >= 1024) {
    return slides.length - 3;
  } else if (window.innerWidth >= 768) {
    return slides.length - 2;
  }
  return slides.length - 1;
}

function goToSlide(index) {
  track.style.transform = "translateX(" + index * slides[0].offsetWidth + "px)";
  var dots = dotsBox.children;
  for (var i = 0; i < dots.length; i++) {
    if (i === index) {
      dots[i].classList.add("active");
    } else {
      dots[i].classList.remove("active");
    }
  }
}

function clickDot(e) {
  goToSlide(Number(e.target.getAttribute("data-index")));
}

function createDots() {
  dotsBox.innerHTML = "";
  for (var i = 0; i <= getMaxIndex(); i++) {
    var dot = document.createElement("button");
    dot.classList.add("dot");
    dot.setAttribute("data-index", i);
    dot.addEventListener("click", clickDot);
    dotsBox.appendChild(dot);
  }
  goToSlide(0);
}
window.addEventListener("resize", createDots);
createDots();


var sidebar = document.getElementById("sidebar");
var colorBtns = document.querySelectorAll(".color-btn");
var fontBtns = document.querySelectorAll(".font-btn");

document.getElementById("gear-btn").addEventListener("click", function () {
  sidebar.classList.toggle("open");
});
document.getElementById("close-btn").addEventListener("click", function () {
  sidebar.classList.remove("open");
});

function setColors(color1, color2) {
  html.style.setProperty("--color-primary", color1);
  html.style.setProperty("--color-secondary", color2);
  localStorage.setItem("color1", color1);
  localStorage.setItem("color2", color2);
}
function setFont(font) {
  document.body.style.fontFamily = font;
  localStorage.setItem("font", font);
}
for (var c = 0; c < colorBtns.length; c++) {
  colorBtns[c].addEventListener("click", function (e) {
    setColors(e.currentTarget.getAttribute("data-color1"), e.currentTarget.getAttribute("data-color2"));
  });
}
for (var f = 0; f < fontBtns.length; f++) {
  fontBtns[f].addEventListener("click", function (e) {
    setFont(e.currentTarget.getAttribute("data-font"));
  });
}
if (localStorage.getItem("color1")) {
  setColors(localStorage.getItem("color1"), localStorage.getItem("color2"));
}
if (localStorage.getItem("font")) {
  setFont(localStorage.getItem("font"));
}

var topBtn = document.getElementById("top-btn");

function handleScroll() {
  updateActiveLink();
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
}
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", handleScroll);
handleScroll();