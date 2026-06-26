// 중학교 2학년 눈높이에 맞춘 도덕적 추론 퀴즈 데이터
const quizData = [
    {
        question: "친한 친구가 조별 과제에 전혀 참여하지 않았습니다. 하지만 점수를 못 받으면 유학 기회가 취소된다며 이름을 넣어달라고 간청합니다. 도덕적 추론에 근거한 가장 올바른 행동은 무엇일까요?",
        choices: [
            "친구의 안타까운 상황이 우선이므로 조원들 모래 이름을 올려준다.",
            "친구의 간청을 거절하고, 성실히 참여한 다른 조원들의 권리와 공정함을 지킨다.",
            "귀찮은 일에 휘말리기 싫으니 조장에게 판단을 떠넘기고 모른 척한다."
        ],
        correct: 1, // 두 번째 선택지가 정답 (0부터 시작)
        explanation: "도덕적 추론에서는 개인의 친분보다 '공정성'과 '정의'의 가치를 고려하는 것이 더 높은 단계의 추론입니다. 성실하게 참여한 다른 사람에게 피해를 주지 않는 것이 옳습니다."
    },
    {
        question: "SNS 단체 대화방에서 반 친구들이 특정 친구에 대한 확인되지 않은 소문을 퍼뜨리며 비난하고 있습니다. 이때 도덕적 상상력을 발휘한 대처는 무엇일까요?",
        choices: [
            "소문이 사실일 수도 있으니 가만히 지켜보며 동조하지는 않는다.",
            "나도 단톡방 분위기에 맞춰 가벼운 이모티콘을 보내며 동참한다.",
            "동조를 거부하고, 비난받는 친구가 느낄 고통을 생각하여 대화를 제지하거나 대화방을 나온 뒤 선생님께 알린다."
        ],
        correct: 2,
        explanation: "타인의 고통에 공감하는 '도덕적 상상력'을 발휘한다면, 방관하는 것에서 나아가 잘못된 행동을 멈추려고 노력하는 적극적인 행동이 필요합니다."
    },
    {
        question: "무인 점포에서 간식을 고른 후 계산하려는데, 마침 기계 고장으로 결제가 되지 않고 주변에 감시하는 사람도 없습니다. 이때 올바른 도덕적 성찰을 바탕으로 한 행동은?",
        choices: [
            "아무도 보지 않고 기계 탓이므로 그냥 물건을 가지고 집으로 간다.",
            "가게에 적혀 있는 사장님 연락처로 전화하거나, 물건을 제자리에 두고 나온다.",
            "다음에 올 때 두 배로 계산하기로 마음먹고 일단 물건을 가져간다."
        ],
        correct: 1,
        explanation: "도덕적 행동은 '아무도 보지 않을 때'에도 자신의 양심에 따라 부끄럽지 않게 행동하는 것입니다(신독). 정직의 가치는 상황에 따라 변하지 않습니다."
    }
];

let currentQuiz = 0;
let score = 0;

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const progress = document.getElementById("progress");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices-container");
const explanationContainer = document.getElementById("explanation-container");
const feedbackTitle = document.getElementById("feedback-title");
const explanationText = document.getElementById("explanation-text");

// 퀴즈 시작
function loadQuiz() {
    // 해설창 숨기기
    explanationContainer.classList.add("hidden");
    
    // 진행바 업데이트
    const progressPercent = (currentQuiz / quizData.length) * 100;
    progress.style.width = `${progressPercent}%`;

    // 질문 삽입
    const currentQuizData = quizData[currentQuiz];
    questionNumber.innerText = `Q${currentQuiz + 1}.`;
    questionText.innerText = currentQuizData.question;

    // 선택지 버튼 생성
    choicesContainer.innerHTML = "";
    currentQuizData.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.classList.add("choice-btn");
        button.innerText = choice;
        button.addEventListener("click", () => selectAnswer(index));
        choicesContainer.appendChild(button);
    });
}

// 선택지 클릭 이벤트
function selectAnswer(selectedIndex) {
    const currentQuizData = quizData[currentQuiz];
    const allButtons = document.querySelectorAll(".choice-btn");

    // 모든 버튼 비활성화
    allButtons.forEach(btn => btn.disabled = true);

    // 정답 체크 및 피드백 시각화
    if (selectedIndex === currentQuizData.correct) {
        score++;
        feedbackTitle.innerText = "⭕ 올바른 도덕적 추론입니다!";
        feedbackTitle.className = "feedback-title feedback-correct";
        allButtons[selectedIndex].style.borderColor = "#16a34a";
        allButtons[selectedIndex].style.backgroundColor = "#f0fdf4";
    } else {
        feedbackTitle.innerText = "❌ 다시 한번 생각해보면 좋을 선택입니다.";
        feedbackTitle.className = "feedback-title feedback-wrong";
        allButtons[selectedIndex].style.borderColor = "#dc2626";
        allButtons[selectedIndex].style.backgroundColor = "#fef2f2";
        // 정답인 버튼도 살짝 표시
        allButtons[currentQuizData.correct].style.borderColor = "#16a34a";
    }

    // 해설 출력
    explanationText.innerText = currentQuizData.explanation;
    explanationContainer.classList.remove("hidden");
}

// 다음 문제로 이동
function nextQuestion() {
    currentQuiz++;

    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        // 결과창 보여주기
        progress.style.width = "100%";
        quizBox.classList.add("hidden");
        resultBox.classList.remove("hidden");
        document.getElementById("score-text").innerText = `${score} / ${quizData.length}`;
    }
}

// 다시 풀기
function restartQuiz() {
    currentQuiz = 0;
    score = 0;
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuiz();
}

// 초기 로드
loadQuiz();
