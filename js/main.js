const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");
const btnAll = document.querySelector(".btn-all");
// 화면 폭이 1200px 이하면 모바일로 봄 (CSS의 미디어쿼리와 같은 기준)
const mobile = window.matchMedia("(max-width: 1200px)");

// PC: 메뉴에 마우스를 올리면 하위 메뉴 펼치기
gnb.addEventListener("mouseenter", () => {
  if (mobile.matches) return;
  header.classList.add("active");
});

gnb.addEventListener("mouseleave", () => {
  if (mobile.matches) return;
  header.classList.remove("active");
});

// 모바일: 햄버거 버튼을 누르면 메뉴 열고 닫기
btnAll.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  btnAll.setAttribute("aria-expanded", isOpen);
  // 메뉴를 닫을 때는 펼쳐 둔 하위 메뉴도 모두 접기
  if (!isOpen) closeAllDepth02();
});

// 모바일: 상위 메뉴를 누르면 하위 메뉴 펼치고 접기
const depth01List = document.querySelectorAll(".gnb .depth01");

depth01List.forEach((depth01) => {
  depth01.addEventListener("click", (e) => {
    if (!mobile.matches) return; // PC에서는 원래대로 링크 이동
    e.preventDefault(); // 모바일에서는 페이지 이동 대신 하위 메뉴 펼치기

    const li = depth01.parentElement;
    const wasOpen = li.classList.contains("on");
    closeAllDepth02(); // 다른 하위 메뉴는 접고
    if (!wasOpen) li.classList.add("on"); // 누른 메뉴만 펼치기
  });
});

function closeAllDepth02() {
  document.querySelectorAll(".gnb .list > li.on").forEach((li) => {
    li.classList.remove("on");
  });
}

// ===== 메인 비주얼: 영상 2개 번갈아 재생 =====
const videos = document.querySelectorAll(".main-visual video");

const mainSwiper = new Swiper(".main-visual .swiper", {
  effect: "fade", // 영상이 겹치면서 바뀌게
  fadeEffect: { crossFade: true },
  speed: 1000,
  rewind: true, // 마지막 영상 다음엔 첫 영상으로 (1 → 2 → 1 → 2 ...)
  allowTouchMove: false,
  on: {
    slideChange(swiper) {
      playActiveVideo(swiper.activeIndex);
      playSlogan();
    },
  },
});

// 지금 보이는 영상만 처음부터 재생하고, 나머지는 멈추기
function playActiveVideo(index) {
  videos.forEach((video, i) => {
    if (i === index) {
      video.currentTime = 0;
      video.play().catch(() => {}); // 브라우저가 자동재생을 막아도 에러 없이 넘어가기
    } else {
      video.pause();
    }
  });
}

// 영상이 끝나면 다음 영상으로 넘기기
videos.forEach((video) => {
  video.addEventListener("ended", () => mainSwiper.slideNext());
});

// ===== 메인 비주얼: GSAP 글자 애니메이션 =====
gsap.registerPlugin(SplitText);

let mainCopySplit;

function playSlogan() {
  if (!mainCopySplit) return; // 아직 글자를 나누기 전이면 건너뛰기
  // 글자가 아래에서 한 글자씩 올라오기
  gsap.fromTo(
    mainCopySplit.chars,
    { yPercent: 110 },
    { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.03, delay: 0.3 },
  );
  // 서브 문구는 조금 늦게 아래에서 떠오르기
  gsap.fromTo(
    ".main-visual .sub-copy",
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.9 },
  );
}

// 폰트가 다 불러와진 뒤에 글자를 나눠야 위치가 정확함
document.fonts.ready.then(() => {
  mainCopySplit = SplitText.create(".main-visual .main-copy", {
    type: "words, chars", // 단어 → 글자 단위로 나누기
    mask: "words", // 단어 바깥으로 나간 글자는 안 보이게 (아래에서 올라오는 효과)
  });
  playSlogan();
});
