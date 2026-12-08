
const QUESTION_TITLES = [
    "Основные понятия искусственного интеллекта",
    "Интеллектуальное ПО",
    "Системы BI",
    "Данные, знания, информация",
    "Теория фреймов. Основные понятия",
    "Система фреймов, способы образования. Трансформация фреймов",
    "Особенности (свойства) фреймовой организации памяти",
    "Вывод (поиск, распознавание …) по сети фреймов",
    "Семантические сети",
    "Извлечение знаний (Data Mining). Основные понятия",
    "Предметно-ориентированные аналитические системы",
    "Эволюционное программирование",
    "Нечеткие когнитивные схемы",
    "Деревья решений (Decision Trees)",
    "Детерминационный анализ. Поиск ассоциаций",
    "Системы поиска на основе аналогичных случаев",
    "Базы знаний и экспертные системы: основные понятия",
    "Классификация и примеры ЭС",
    "Вывод и рассуждения в экспертных системах",
    "Нейронные сети. Основные понятия",
    "Этапы построения нейросети",
    "Архитектура нейросети. Виды архитектур",
    "Схемы обучения и применения нейросети",
    "Обучение нейросети (вид, параметры управления обучением, типы данных для обучения)",
    "Генетические алгоритмы. Основные понятия",
    "Схемы работы и использования генетического алгоритма",
    "Генетические операторы",
    "Основные параметры (настройки) работы ГА",
    "Стратегии ГА",
    "Общее понятие «Artificial Life», свойства моделей «Искусственной жизни»",
    "Клеточный автомат, формальная модель клеточного автомата",
    "Муравьиные алгоритмы",
    "Продукционные системы",
    "Системы логического вывода. Логика высказываний",
    "Системы логического вывода. Логика предикатов",
    "Основы теории нечетких множеств",
    "Нечеткая арифметика",
    "Нечеткая логика. Нечеткие выводы. Метод обобщения Заде",
    "Теория хаоса",
    "Многоагентный подход"
];

const QUESTION_DESCRIPTIONS = {
    1: "Интеллект, творческие задачи, измерение интеллекта и методы ИИ.",
    9: "Понятие семантических сетей, типы связей, наследование и вывод знаний."
};

const AVAILABLE_QUESTIONS = [1, 9];

const QUESTIONS = QUESTION_TITLES.map((title, index) => {
    const number = index + 1;

    return {
        number,
        title,
        description: QUESTION_DESCRIPTIONS[number] || "Материал будет добавлен позже.",
        available: AVAILABLE_QUESTIONS.includes(number),
        href: `questions/question${number}.html`
    };
});

const PROGRESS_KEY = "ai-exam-progress-v1";

function getLearnedQuestions() {
    try {
        const saved = localStorage.getItem(PROGRESS_KEY);

        if (!saved) {
            return new Set();
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            return new Set();
        }

        return new Set(
            parsed
                .map(Number)
                .filter(number =>
                    Number.isInteger(number) &&
                    number >= 1 &&
                    number <= 40
                )
        );
    } catch (error) {
        console.warn("Не удалось загрузить прогресс:", error);
        return new Set();
    }
}

function updateProgress() {
    const learned = getLearnedQuestions();

    const count = learned.size;
    const remaining = 40 - count;
    const percent = Math.round((count / 40) * 100);

    document.getElementById("learnedCount").textContent = count;
    document.getElementById("remainingCount").textContent = remaining;
    document.getElementById("progressPercent").textContent = percent + "%";
    document.getElementById("progressBar").style.width = percent + "%";
}

function createQuestionCard(question, learned) {
    const number = String(question.number).padStart(2, "0");
    const isLearned = learned.has(question.number);

    const statusText = isLearned
        ? "Выучен"
        : question.available
            ? "Материал готов"
            : "В разработке";

    const statusClass = isLearned ? "learned" : "";

    const bottomText = isLearned
        ? "Повторить вопрос"
        : question.available
            ? "Открыть ответ"
            : "Скоро появится";

    const arrow = question.available ? "→" : "—";

    const cardContent = `
        <div class="card-top">
            <span class="question-number">ВОПРОС ${number}</span>
            <span class="card-status ${statusClass}">${statusText}</span>
        </div>

        <div>
            <h3>${question.title}</h3>
            <p class="card-description">${question.description}</p>
        </div>

        <div class="card-bottom">
            <span>${bottomText}</span>
            <span class="card-arrow">${arrow}</span>
        </div>
    `;

    if (question.available) {
        return `
            <a
                href="${question.href}"
                class="question-card"
                aria-label="Открыть вопрос ${number}: ${question.title}"
            >
                ${cardContent}
            </a>
        `;
    }

    return `
        <article class="question-card is-disabled" aria-disabled="true">
            ${cardContent}
        </article>
    `;
}

function renderQuestions() {
    const grid = document.getElementById("questionsGrid");
    const emptyState = document.getElementById("emptyState");
    const searchInput = document.getElementById("searchInput");

    const searchText = searchInput.value.trim().toLowerCase();
    const learned = getLearnedQuestions();

    const activeButton = document.querySelector(".filter-button.active");
    const activeFilter = activeButton
        ? activeButton.dataset.filter
        : "all";

    const filteredQuestions = QUESTIONS.filter(question => {
        const isLearned = learned.has(question.number);

        const matchesSearch = [
            question.number,
            question.title,
            question.description
        ]
            .join(" ")
            .toLowerCase()
            .includes(searchText);

        const matchesFilter =
            activeFilter === "all" ||
            (activeFilter === "learned" && isLearned) ||
            (activeFilter === "not-learned" && !isLearned);

        return matchesSearch && matchesFilter;
    });

    grid.innerHTML = filteredQuestions
        .map(question => createQuestionCard(question, learned))
        .join("");

    emptyState.hidden = filteredQuestions.length > 0;
}

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", renderQuestions);

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderQuestions();
    });
});

updateProgress();
renderQuestions();
