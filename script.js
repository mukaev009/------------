
const participants = [
    "Мукаев Бек",
    "Даниярова Айлэн",
    "Джунусова Айгерим",
    "Уметалиева Амина",
    "Аскарбекова Айдина",
    "Мирланова Адеми",
    "Бердикулов Нуркалый",
    "Шакриллаев Абдулла",
    "Караев Эрлан"
    
];

const ideas = [
    "🎁 Набор сладостей и шоколада — до 1000 сом",
    "☕ Красивая кружка, чай и шоколад — до 1000 сом",
    "🧦 Тёплые носки и праздничные сладости — до 1000 сом",
    "🎲 Настольная игра — до 1000 сом",
    "📓 Стильный блокнот и ручка — до 1000 сом",
    "🧴 Набор ухода за руками — до 1000 сом",
    "🍪 Набор печенья, какао и маршмеллоу — до 1000 сом",
    "🧸 Мягкая игрушка — до 1000 сом",
    "🎄 Новогодний набор с украшениями — до 1000 сом",
    "💡 Ночник для комнаты — до 1000 сом"
];

const greetings = [
    "С Новым годом! Желаю счастья, радости и исполнения всех желаний! 🎄",
    "Пусть новый год принесёт много улыбок, удачи и приятных сюрпризов! ✨",
    "Желаю волшебного праздника, отличного настроения и ярких моментов! 🎅",
    "Пусть каждый день нового года будет наполнен теплом и счастьем! ❄️",
    "Желаю здоровья, успехов, хороших друзей и исполнения мечты! 🎁"
];

const nameSelect = document.getElementById("nameSelect");
const revealBtn = document.getElementById("revealBtn");
const result = document.getElementById("result");
const recipient = document.getElementById("recipient");
const giftIdea = document.getElementById("giftIdea");
const greeting = document.getElementById("greeting");
const status = document.getElementById("status");

let assignments = {};
let drawn = [];

// Случайное перемешивание

function shuffle(array) {
    let result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// Распределение имён без повторов

function createAssignments() {
    let shuffled;

    do {
        shuffled = shuffle(participants);
    } while (
        shuffled.some((name, index) => name === participants[index])
    );

    participants.forEach((santa, index) => {
        assignments[santa] = shuffled[index];
    });
}

// Заполнение списка участников

participants.forEach(name => {
    const option = document.createElement("option");

    option.value = name;
    option.textContent = name;

    nameSelect.appendChild(option);
});

// Начальное распределение

createAssignments();

// Открытие подарка

revealBtn.addEventListener("click", function() {
    const santa = nameSelect.value;

    if (santa === "") {
        status.textContent = "Сначала выбери своё имя!";
        return;
    }

    if (drawn.includes(santa)) {
        status.textContent = "Ты уже открыл свой подарок!";
        return;
    }

    const receiver = assignments[santa];

    recipient.textContent = receiver;

    giftIdea.textContent =
        ideas[Math.floor(Math.random() * ideas.length)];

    greeting.textContent =
        greetings[Math.floor(Math.random() * greetings.length)];

    result.classList.remove("hidden");

    drawn.push(santa);

    nameSelect.querySelector(
        `option[value="${santa}"]`
    ).disabled = true;

    status.textContent =
        "🤫 Не рассказывай никому, кому ты даришь подарок!";
});

// Новогодний снег

const snow = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");

    flake.className = "flake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";

    flake.style.fontSize =
        Math.random() * 15 + 8 + "px";

    flake.style.animationDuration =
        Math.random() * 9 + 6 + "s";

    flake.style.animationDelay =
        -Math.random() * 12 + "s";

    snow.appendChild(flake);
}
    