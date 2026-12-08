
const testData = [
    {
        question: "Что такое семантическая сеть?",
        options: [
            "Способ представления знаний в виде ориентированного графа",
            "Алгоритм сортировки чисел",
            "Язык программирования",
            "Тип компьютерной памяти"
        ],
        correct: 0,
        explanation: "Семантическая сеть представляет знания через узлы и смысловые связи между ними."
    },
    {
        question: "Что обозначают узлы семантической сети?",
        options: [
            "Только числовые значения",
            "Объекты, понятия, классы, экземпляры, события или свойства",
            "Только команды программы",
            "Исключительно временные отметки"
        ],
        correct: 1,
        explanation: "Узлы представляют информационные единицы предметной области."
    },
    {
        question: "Что обозначают дуги семантической сети?",
        options: [
            "Размеры объектов",
            "Порядок выполнения программы",
            "Смысловые отношения между узлами",
            "Цвета вершин"
        ],
        correct: 2,
        explanation: "Дуги связывают узлы и показывают смысл отношения между ними."
    },
    {
        question: "Что означает отношение IS-A?",
        options: [
            "Является частью",
            "Является разновидностью или экземпляром класса в соответствующей модели",
            "Находится рядом",
            "Было создано раньше"
        ],
        correct: 1,
        explanation: "IS-A выражает классификационное отношение; AKO часто используют для отношения подкласса к более общему классу."
    },
    {
        question: "Какое отношение показывает, что один объект является частью другого?",
        options: [
            "ELEMENT-OF",
            "PART-OF",
            "IS-A",
            "AFTER"
        ],
        correct: 1,
        explanation: "PART-OF описывает отношение части и целого."
    },
    {
        question: "Что такое триплет в представлении знаний?",
        options: [
            "Узел, цвет и размер",
            "Субъект, предикат и объект",
            "Класс, подкласс и файл",
            "Причина, время и координата"
        ],
        correct: 1,
        explanation: "Триплет состоит из субъекта, отношения-предиката и объекта."
    },
    {
        question: "Чем однородная семантическая сеть отличается от неоднородной?",
        options: [
            "В однородной используется один тип отношений, в неоднородной — несколько",
            "Однородная не содержит узлов",
            "Неоднородная не содержит связей",
            "Они отличаются только цветом графа"
        ],
        correct: 0,
        explanation: "Критерий классификации — количество используемых типов отношений."
    },
    {
        question: "Что характеризует бинарное отношение?",
        options: [
            "Оно связывает ровно два объекта",
            "Оно обязательно связывает три объекта",
            "Оно не имеет участников",
            "Оно всегда является временным"
        ],
        correct: 0,
        explanation: "Бинарное отношение связывает два объекта. N-арное может связывать больше двух участников."
    },
    {
        question: "Какое свойство имеет дерево как иерархическая структура?",
        options: [
            "У каждого узла обязательно три родителя",
            "У него нет корня",
            "Одна корневая вершина, а у каждого узла, кроме корня, один родитель",
            "В нём обязательно присутствуют циклы"
        ],
        correct: 2,
        explanation: "В дереве есть корень, а каждый другой узел имеет одного родителя."
    },
    {
        question: "Что означает, что граф ациклический?",
        options: [
            "В нём нет вершин",
            "В нём отсутствуют циклы",
            "Все вершины соединены со всеми",
            "В нём есть только один узел"
        ],
        correct: 1,
        explanation: "Ациклический граф не содержит циклов."
    },
    {
        question: "Что такое наследование свойств?",
        options: [
            "Удаление свойств родительского класса",
            "Получение частным объектом или классом свойств более общего класса",
            "Преобразование графа в таблицу",
            "Случайный выбор отношения"
        ],
        correct: 1,
        explanation: "Наследование позволяет использовать свойства более общих понятий для частных объектов и классов."
    },
    {
        question: "Для чего используется наследование по умолчанию?",
        options: [
            "Чтобы применять общее предположение, пока не задано более конкретное исключение",
            "Чтобы запретить добавление новых узлов",
            "Чтобы все отношения стали симметричными",
            "Чтобы полностью удалить иерархию"
        ],
        correct: 0,
        explanation: "Общее правило действует по умолчанию, но может быть переопределено более конкретной информацией."
    },
    {
        question: "Что означает немонотонный вывод?",
        options: [
            "Новые сведения никогда не влияют на выводы",
            "Новые сведения могут изменить или отменить ранее сделанное предположение",
            "Система не использует правила",
            "Граф не содержит направленных дуг"
        ],
        correct: 1,
        explanation: "Немонотонное рассуждение допускает пересмотр ранее полученного вывода при появлении новой информации."
    },
    {
        question: "Что такое множественное наследование?",
        options: [
            "Наследование свойств от нескольких родительских классов",
            "Наличие нескольких корневых файлов",
            "Повторение одного и того же узла",
            "Отсутствие отношений между классами"
        ],
        correct: 0,
        explanation: "При множественном наследовании класс или объект получает характеристики от нескольких родителей."
    },
    {
        question: "Когда можно применять транзитивный вывод?",
        options: [
            "Для любых отношений без исключения",
            "Только если соответствующее отношение обладает свойством транзитивности",
            "Только для пространственных отношений",
            "Когда в сети нет узлов"
        ],
        correct: 1,
        explanation: "Транзитивность не является свойством всех отношений; её нужно учитывать для конкретного типа связи."
    },
    {
        question: "Что такое поиск по образцу или сопоставление подграфов?",
        options: [
            "Поиск фрагмента сети, соответствующего структуре запроса",
            "Изменение всех узлов на одинаковый цвет",
            "Сортировка вершин по алфавиту",
            "Удаление связей, не входящих в дерево"
        ],
        correct: 0,
        explanation: "Система ищет в графе структуру, которая соответствует заданному запросу."
    },
    {
        question: "Кто развивал семантические сети для моделирования организации человеческой памяти?",
        options: [
            "Алан Тьюринг",
            "Росс Куиллиан",
            "Клод Шеннон",
            "Джон фон Нейман"
        ],
        correct: 1,
        explanation: "Росс Куиллиан в 1960-х годах исследовал семантические сети как модель организации понятий и памяти."
    },
    {
        question: "В каких областях могут применяться семантические сети?",
        options: [
            "Только в текстовых редакторах",
            "Только в компьютерных играх",
            "В экспертных системах, обработке языка, интеллектуальном поиске, медицине и образовании",
            "Только для хранения изображений"
        ],
        correct: 2,
        explanation: "Семантические сети применяются в различных интеллектуальных системах, где важно представлять и анализировать связи между знаниями."
    }
];

const testQuestionsContainer = document.getElementById("testQuestions");
const knowledgeTestForm = document.getElementById("knowledgeTestForm");
const resetTestButton = document.getElementById("resetTestButton");
const testResults = document.getElementById("testResults");

function renderTest() {
    if (!testQuestionsContainer) {
        return;
    }

    testQuestionsContainer.innerHTML = testData.map((item, index) => `
        <fieldset class="test-question">
            <legend>
                <span class="test-question-number">
                    Вопрос ${index + 1} из ${testData.length}
                </span>
                ${item.question}
            </legend>
            <div class="test-options">
                ${item.options.map((option, optionIndex) => `
                    <label class="test-option">
                        <input type="radio" name="q${index + 1}" value="${optionIndex}">
                        <span>${option}</span>
                    </label>
                `).join("")}
            </div>
            <div class="test-feedback" id="feedback${index + 1}" hidden></div>
        </fieldset>
    `).join("");
}

function checkTest() {
    let score = 0;
    let answered = 0;

    testData.forEach((item, index) => {
        const selected = knowledgeTestForm.querySelector(`input[name="q${index + 1}"]:checked`);
        const feedback = document.getElementById(`feedback${index + 1}`);

        if (!feedback) {
            return;
        }

        feedback.hidden = false;

        if (!selected) {
            feedback.textContent = `Ответ не выбран. Правильный ответ: ${item.options[item.correct]}. ${item.explanation}`;
            feedback.classList.remove("is-correct");
            feedback.classList.add("is-incorrect");
            return;
        }

        answered += 1;

        if (Number(selected.value) === item.correct) {
            score += 1;
            feedback.textContent = `Верно. ${item.explanation}`;
            feedback.classList.add("is-correct");
            feedback.classList.remove("is-incorrect");
        } else {
            feedback.textContent = `Неверно. Правильный ответ: ${item.options[item.correct]}. ${item.explanation}`;
            feedback.classList.remove("is-correct");
            feedback.classList.add("is-incorrect");
        }
    });

    if (testResults) {
        const percentage = Math.round((score / testData.length) * 100);
        let assessment = "Повторите материал и попробуйте ещё раз.";

        if (percentage >= 90) {
            assessment = "Отличный результат! Вы хорошо усвоили тему.";
        } else if (percentage >= 70) {
            assessment = "Хороший результат. Повторите вопросы, в которых были ошибки.";
        } else if (percentage >= 50) {
            assessment = "Основы темы понятны, но материал стоит повторить.";
        }

        testResults.innerHTML = `
            <strong>Результат: ${score} из ${testData.length}</strong>
            <p>Правильно отвечено: ${answered} из ${testData.length} вопросов.</p>
            <p>${percentage}% — ${assessment}</p>
        `;
        testResults.hidden = false;
    }
}

function resetTest() {
    if (knowledgeTestForm) {
        knowledgeTestForm.reset();
    }

    testData.forEach((item, index) => {
        const feedback = document.getElementById(`feedback${index + 1}`);

        if (feedback) {
            feedback.textContent = "";
            feedback.hidden = true;
            feedback.classList.remove("is-correct", "is-incorrect");
        }
    });

    if (testResults) {
        testResults.innerHTML = "";
        testResults.hidden = true;
    }
}

if (knowledgeTestForm) {
    knowledgeTestForm.addEventListener("submit", event => {
        event.preventDefault();
        checkTest();
    });
}

if (resetTestButton) {
    resetTestButton.addEventListener("click", resetTest);
}

renderTest();
