# NIFCO 2 실습

압축을 풀고 index.html을 열면 됩니다. VS Code에서는 폴더 전체를 열고 html/index.html에서 Live Server를 실행하세요.

- html/index.html은 오프라인용입니다. CSS scroll-snap과 브라우저 애니메이션을 사용합니다.
- html/swiper.html은 인터넷 연결 시 Swiper 12와 GSAP 타임라인을 쓰는 비교용입니다. 개발자 도구에서 slider가 null이면 기본 방식으로 작동 중입니다.
- html/timeline.html은 참고본의 타임라인 연습입니다. 기존 event와 gsap 실습도 남겨 두었습니다.
- original은 수정 전 코드 비교용입니다. 원본의 영상 경로 오류도 그대로 남아 있습니다.
- scss/layout.scss는 CSS 호환 문법입니다. Sass 컴파일러가 없으면 css/layout.css를 직접 수정하세요. 두 파일을 번갈아 편집하면 컴파일할 때 덮어쓸 수 있습니다.

## 직접 확인하기

1. html/index.html에서 video의 src를 찾으세요. ../는 현재 HTML의 상위 폴더입니다. 실제 파일명은 visual01.mp4입니다.
2. js/main.js에서 changeVideo를 찾으세요. 0번째 영상에서 이전을 눌러도 음수가 나오지 않는 이유를 나머지 연산으로 설명해 보세요.
3. 영상 절반에서 멈추고 진행 바를 보세요. 힌트는 currentTime / duration입니다. loop를 붙이면 ended 이벤트가 발생하지 않아 다음 영상으로 넘어가지 않습니다.
4. 회사 소개로 내려갔다 올라오세요. 사용자가 멈춘 상태와 화면 밖에서 자동으로 멈춘 상태는 어떻게 다를까요?
5. swiper.html에서 reveal의 stagger를 0.4로 바꾸고 제목과 설명 사이의 시간차를 비교하세요. html/timeline.html에서 순차 재생을 더 연습할 수 있습니다.

회사 소개는 참고 자료를 활용했습니다. 제품과 연구·환경·직무 설명은 학습용 예시입니다. 실제 문의, 채용 접수, 기업 공시 기능은 없습니다.
