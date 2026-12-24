var root = document.documentElement;
var scaleBtns = document.querySelectorAll(".scale-btn");
var toggles = document.querySelectorAll(".cond-toggle");
var navLinks = document.querySelectorAll(".nav-link");

function setScale(size) {
  if (size !== "large" && size !== "xl") size = "default";
  root.dataset.scale = size;
  for (var i = 0; i < scaleBtns.length; i++) {
    var active = scaleBtns[i].dataset.scale === size;
    scaleBtns[i].classList.toggle("active", active);
    scaleBtns[i].setAttribute("aria-pressed", active);
  }
  try { localStorage.setItem("wd-scale", size); } catch (e) {}
}
for (var i = 0; i < scaleBtns.length; i++) {
  scaleBtns[i].addEventListener("click", function () {
    setScale(this.dataset.scale);
  });
}
try { setScale(localStorage.getItem("wd-scale")); } catch (e) {}

function setOpen(card, open) {
  card.dataset.open = open;
  card.querySelector(".cond-toggle").setAttribute("aria-expanded", open);
}
for (var j = 0; j < toggles.length; j++) {
  toggles[j].addEventListener("click", function () {
    var isOpen = this.getAttribute("aria-expanded") === "true";
    setOpen(this.closest(".condition"), !isOpen);
  });
}

function openFromHash() {
  var target = document.getElementById(location.hash.slice(1));
  if (target && target.classList.contains("condition")) setOpen(target, true);
}
window.addEventListener("hashchange", openFromHash);
openFromHash();

function onScroll() {
  var max = root.scrollHeight - window.innerHeight;
  var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

  var current = "";
  for (var k = 0; k < navLinks.length; k++) {
    var id = navLinks[k].getAttribute("href");
    var section = document.querySelector(id);
    if (section && section.offsetTop <= window.scrollY + 120) current = id;
  }
  if (pct >= 0.99 && navLinks.length) current = navLinks[navLinks.length - 1].getAttribute("href");
  for (var k = 0; k < navLinks.length; k++) {
    navLinks[k].classList.toggle("active", navLinks[k].getAttribute("href") === current);
  }
}
window.addEventListener("scroll", onScroll);
onScroll();

var checkForm = document.getElementById("checkForm");
var checkOut = document.getElementById("checkOut");

checkForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var total = 0;
  var answered = 0;
  for (var q = 1; q <= 6; q++) {
    var picked = checkForm.querySelector('input[name="q' + q + '"]:checked');
    if (picked) {
      total += Number(picked.value);
      answered++;
    }
  }

  if (answered < 6) {
    checkOut.innerHTML = "<strong>Almost there</strong>Answer all six questions, then press check again.";
  } else if (total >= 8) {
    checkOut.innerHTML = "<strong>Several signs line up</strong>Your answers suggest some real, everyday struggles. That is worth a calm conversation with a school counsellor, GP or psychologist — this page cannot diagnose, but you can bring these notes to them. <a href=\"#help\">Where to get help</a>";
  } else if (total >= 4) {
    checkOut.innerHTML = "<strong>A few things stand out</strong>Some answers point to difficulty in one or two areas. Try one small change this week — see the support list above — and talk to a teacher if it keeps affecting your day. <a href=\"#help\">Where to get help</a>";
  } else {
    checkOut.innerHTML = "<strong>No strong signs</strong>Nothing in your answers points to a big struggle right now. If that ever changes, the entries above explain what to look for.";
  }
  checkOut.hidden = false;
  checkOut.style.animation = "none";
  void checkOut.offsetWidth;
  checkOut.style.animation = "";
});
