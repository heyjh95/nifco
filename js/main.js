// 1. 메뉴의 화면 상태와 스크린 리더 상태를 함께 바꾼다.
const header = document.querySelector(".header");
const toggle = document.querySelector(".btn-all");
const links = document.querySelectorAll("nav a");

function setMenu(open) {
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
toggle.onclick = () => {
  const open = !header.classList.contains("open");
  setMenu(open);
  if (open) links[0].focus();
};
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
header.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
});
matchMedia("(max-width: 900px)").onchange = () => setMenu(false);

function updateHeader() {
  header.classList.toggle("solid", window.scrollY > 24);
  const sections = [...links].map((link) => document.querySelector(link.hash));
  const current = sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.42).pop();
  const target = sections.find((el) => "#" + el.id === location.hash);
  const inView = target && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().top < innerHeight;
  const active = "#" + (inView ? target : current || sections[0]).id;
  links.forEach((link) => {
    if (link.hash === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", updateHeader);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// 2. 재생 의도와 화면 노출 여부를 분리하면 스크롤 후에도 일시 정지가 유지된다.
const videos = document.querySelectorAll("video");
const play = document.querySelector("#play");
const bar = document.querySelector(".bar");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let index = 0;
let paused = reduced.matches;
let visible = false;

function syncPlayback() {
  const active = videos[index];
  play.textContent = paused ? "▶" : "Ⅱ";
  play.setAttribute("aria-label", paused ? "재생" : "일시 정지");
  if (paused || !visible || document.hidden) {
    active.pause();
    return;
  }
  active.play().catch((error) => {
    if (error.name === "AbortError" || active !== videos[index]) return;
    paused = true;
    syncPlayback();
  });
}

// 3. 이전과 다음은 같은 함수에서 방향만 바꾼다.
// 라이브러리 실습 페이지에서는 Swiper의 slideChange가 화면을 갱신한다.
const slider = window.Swiper
  ? new Swiper(".swiper", {
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: reduced.matches ? 0 : 700,
      rewind: true,
      allowTouchMove: false,
      on: {
        slideChange(swiper) {
          showVideo(swiper.activeIndex);
        },
      },
    })
  : null;

function changeVideo(step) {
  const next = (index + step + videos.length) % videos.length;
  if (slider) slider.slideTo(next);
  else showVideo(next);
}

function showVideo(next) {
  videos[index].pause();
  videos[index].classList.remove("current");
  index = next;
  videos[index].currentTime = 0;
  videos[index].classList.add("current");
  document.querySelector("output").textContent = String(index + 1).padStart(2, "0");
  bar.style.transform = "scaleX(0)";
  syncPlayback();
  reveal(".slogan");
}
document.querySelector("#prev").onclick = () => changeVideo(-1);
document.querySelector("#next").onclick = () => changeVideo(1);
play.onclick = () => {
  paused = !paused;
  syncPlayback();
};
videos.forEach((video) => {
  video.onended = () => {
    if (video === videos[index]) changeVideo(1);
  };
  video.ontimeupdate = () => {
    if (video !== videos[index] || !video.duration) return;
    bar.style.transform = "scaleX(" + video.currentTime / video.duration + ")";
  };
});
document.addEventListener("visibilitychange", syncPlayback);

// 4. 제목과 설명을 순서대로 표시한다. 화면 밖에서는 영상도 멈춘다.
function reveal(selector) {
  if (reduced.matches) return;
  if (window.gsap) {
    const timeline = gsap.timeline();
    timeline.fromTo(
      selector + " > *",
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.13, ease: "power3.out", overwrite: true },
    );
    return;
  }
  document.querySelectorAll(selector + " > *").forEach((el, i) => {
    el.getAnimations().forEach((animation) => animation.cancel());
    el.animate(
      [
        { opacity: 0, transform: "translateY(32px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 750, delay: i * 130, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
    );
  });
}
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.target.id === "home") {
        visible = entry.intersectionRatio >= 0.25;
        syncPlayback();
        if (visible) reveal(".slogan");
      } else if (entry.intersectionRatio >= 0.25) {
        reveal(".company-info div");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.25 },
);
observer.observe(document.querySelector("#home"));
observer.observe(document.querySelector("#company"));

const number01 = document.querySlector(".number01");
const digits = number01.textContent.split(""); //(digits+1) 1985+1 / split("") 1 9 8 5 / split("/") 1/9/8/5
//split("구분자")은 괄호안에 구분자를 통해서 글자를 찢어서 배열로 반환한다.
//만약 아무것도 쓰지 않으면 글자를 공백으로 쪼개준다.
console.log(digits);
// console.log(Number(digits) + 1); 넘버 함수를 쓰면  숫자로 바뀔 수 있다.
number01.innerHTML = "";
digits.forEach((digit,index) => {
  console.log(digit,"===" index);
});
