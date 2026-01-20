document.addEventListener("DOMContentLoaded", () => {

  // 오늘 날짜 표시
  const todayEl = document.getElementById("today");
  if (todayEl) todayEl.innerText = new Date().toLocaleDateString();

  // 친구 20명
  const friends = [
    "민수","지현","예준","서현","도윤","예린","하준","수아",
    "지후","서윤","준서","하린","시우","채원","현우","서진",
    "유진","민재","나윤","예성"
  ];

  const screen2 = document.getElementById("screen2");

  // 학생 카드 생성
  friends.forEach(name => {
    const card = document.createElement("div");
    card.className = "student-card student";

    card.innerHTML = `
      <h3>${name}</h3>
      <button class="checkInBtn">등원</button>
      <button class="checkOutBtn" disabled>하원</button>
      <button class="lessonBtn">레슨1</button>
      <button class="lessonBtn">레슨2</button>
      <button class="lessonBtn">레슨3</button>
      <button class="detailBtn">상세 보기</button>
      <ul class="log"></ul>
    `;

    screen2.appendChild(card);
  });

  // 화면 전환
  const confirmBtn = document.getElementById("confirmBtn");
  if (confirmBtn) {
    confirmBtn.addEventListener("touchstart", () => {
      document.getElementById("screen1").style.display = "none";
      document.getElementById("screen2").style.display = "block";
    });
  }

  // 학생별 기능
  document.querySelectorAll(".student").forEach(student => {
    const checkInBtn = student.querySelector(".checkInBtn");
    const checkOutBtn = student.querySelector(".checkOutBtn");
    const lessonBtns = student.querySelectorAll(".lessonBtn");
    const detailBtn = student.querySelector(".detailBtn");
    const log = student.querySelector(".log");

    let checkedIn = false;
    let lessonCount = 0;
    let firstLessonTime = null;
    const lessonTimes = [];

    // 레슨 버튼 초기화
    lessonBtns.forEach(btn => { btn.disabled = true; btn.dataset.done = ""; });

    // 등원
    if (checkInBtn) {
      checkInBtn.addEventListener("touchstart", () => {
        checkedIn = true;
        checkInBtn.classList.add("active");
        checkInBtn.innerText = "등원 완료";
        lessonBtns.forEach(btn => { btn.disabled = false; btn.dataset.done = ""; });
        const now = new Date();
        lessonTimes.length = 0;
        if (log) log.innerHTML += `<li>등원: ${now.toLocaleTimeString()}</li>`;
      });
    }

    // 레슨 버튼
    lessonBtns.forEach((btn, index) => {
      btn.addEventListener("touchstart", () => {
        if (!checkedIn) return;
        if (btn.dataset.done === "true") return;

        const now = new Date();
        if (!firstLessonTime) firstLessonTime = now;

        btn.dataset.done = "true";
        btn.innerText = "✔"; // 외관은 체크만
        lessonCount++;
        lessonTimes[index] = now;

        if (log) log.innerHTML += `<li>레슨 ${lessonCount}회 완료</li>`;

        // 레슨 3회 완료 후 하원 조건 체크
        if (lessonCount === 3) {
          const diff = (now - firstLessonTime) / 60000;
          if (diff >= 50) {
            checkOutBtn.disabled = false;
            checkOutBtn.classList.add("active");
          } else {
            if (log) log.innerHTML += `<li>⚠ 50분 후 하원 가능</li>`;
          }
        }
      });
    });

    // 하원
    if (checkOutBtn) {
      checkOutBtn.addEventListener("touchstart", () => {
        if (lessonCount < 3) {
          if (log) log.innerHTML += `<li>⚠ 레슨 3회 완료해야 하원 가능</li>`;
          return;
        }
        const now = new Date();
        const diff = (now - firstLessonTime) / 60000;
        if (diff < 50) {
          if (log) log.innerHTML += `<li>⚠ 50분 경과 후 하원 가능</li>`;
          return;
        }
        if (log) log.innerHTML += `<li>하원: ${now.toLocaleTimeString()}</li>`;
        checkOutBtn.innerText = "하원 완료";
        checkOutBtn.disabled = true;
      });
    }

    // 상세 보기
    if (detailBtn) {
      detailBtn.addEventListener("touchstart", () => {
        let details = `학생 상세 정보\n등원: ${checkedIn ? "완료" : "미완료"}\n레슨 횟수: ${lessonCount}/3\n`;
        lessonTimes.forEach((time, i) => {
          if (time) details += `레슨${i+1}: ${time.toLocaleTimeString()}\n`;
        });
        const canCheckOut = (lessonCount === 3 && firstLessonTime && ((new Date() - firstLessonTime)/60000 >=50));
        details += `하원 가능: ${canCheckOut ? "예" : "아니오"}`;
        alert(details);
      });
    }

  });

});

