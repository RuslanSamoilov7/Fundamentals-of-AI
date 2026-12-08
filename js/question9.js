
const PROGRESS_KEY = "ai-exam-progress-v1";
const QUESTION_NUMBER = 9;

const markLearnedButton = document.getElementById("markLearnedButton");
const learningStatus = document.getElementById("learningStatus");
const toggleAllButton = document.getElementById("toggleAllButton");

function getLearnedQuestions() {
    try {
        const saved = localStorage.getItem(PROGRESS_KEY);

        if (!saved) {
            return new Set();
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed)
            ? new Set(parsed.map(Number))
            : new Set();
    } catch (error) {
        return new Set();
    }
}

function saveLearnedQuestions(learned) {
    try {
        localStorage.setItem(
            PROGRESS_KEY,
            JSON.stringify([...learned])
        );
    } catch (error) {
        console.error("Не удалось сохранить прогресс:", error);
    }
}

function updateLearnedState() {
    if (!markLearnedButton || !learningStatus) {
        return;
    }

    const learned = getLearnedQuestions();
    const isLearned = learned.has(QUESTION_NUMBER);

    markLearnedButton.classList.toggle("is-learned", isLearned);

    markLearnedButton.textContent = isLearned
        ? "✓ Выучено"
        : "Отметить как выученный";

    learningStatus.textContent = isLearned
        ? "Этот вопрос отмечен как выученный"
        : "Вопрос ещё не отмечен как выученный";

    markLearnedButton.setAttribute(
        "aria-pressed",
        String(isLearned)
    );
}

if (markLearnedButton) {
    markLearnedButton.addEventListener("click", () => {
        const learned = getLearnedQuestions();

        if (learned.has(QUESTION_NUMBER)) {
            learned.delete(QUESTION_NUMBER);
        } else {
            learned.add(QUESTION_NUMBER);
        }

        saveLearnedQuestions(learned);
        updateLearnedState();
    });
}

if (toggleAllButton) {
    const details = [...document.querySelectorAll("details.topic-block")];

    function updateToggleButton() {
        const allOpen = details.length > 0 && details.every(item => item.open);

        toggleAllButton.textContent = allOpen
            ? "Свернуть все разделы"
            : "Раскрыть все разделы";
    }

    toggleAllButton.addEventListener("click", () => {
        const shouldOpen = !details.every(item => item.open);

        details.forEach(item => {
            item.open = shouldOpen;
        });

        updateToggleButton();
    });

    updateToggleButton();
}

updateLearnedState();
