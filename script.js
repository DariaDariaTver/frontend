document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.querySelector(".schedule-grid");
    const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май",
        "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
    const h1 = document.querySelector("h1");
    let allData = {};
    let months = [];
    let currentMonth = 0;


    async function loadData() {
        try {
            const response = await fetch("data.json");
            allData = await response.json();
            months = Object.keys(allData);
            render();
        } catch (error) {
            console.error("Ошибка загрузки:", error);
            grid.innerHTML = "<p>Ошибка загрузки</p>";
        };
    };
    function render() {
        const monthName = months[currentMonth];
        const data = allData[monthName];
        const today = new Date();
        const todayDay = today.getDate();
        const currentMonthName = monthNames[today.getMonth()];
        if (!monthName || !data) {
            console.error("Месяц не найден", monthName);
            grid.innerHTML = "<p>Месяц не найден</p>";
            return;
        }
        const titleText = `График на ${monthName.toLowerCase()}`;
        document.title = titleText;
        h1.textContent = titleText;
        grid.innerHTML = "";
        weekdays.forEach(day => {
            const header = document.createElement("div");
            header.className = "day-header";
            header.textContent = day;
            grid.appendChild(header);
        });
        data.forEach((item, index) => {
            const card = document.createElement("div");
            card.classList.add("day-card");
            if (item.shift === "") {
                card.classList.add("day-off");
            }
            if (item.day === todayDay && monthName === currentMonthName) {
                card.classList.add("today");
            }
            if (index === 0) {
                const dayIndex = weekdays.indexOf(item.weekday);
                if (dayIndex > 0) {
                    card.style.gridColumnStart = dayIndex + 1;
                }
            }
            card.innerHTML = `
                <div class="date-wrapper">
                <span class="date">${item.day}</span>
                <small>(${item.weekday})</small>
                </div>
                <div class="shift">${item.shift}</div>`;
            grid.appendChild(card);
        });
    }
    loadData();

    document.querySelector(".prev-btn").addEventListener("click", () => {
        currentMonth = (currentMonth - 1 + months.length) % months.length;
        render();
    });
    document.querySelector(".next-btn").addEventListener("click", () => {
        currentMonth = (currentMonth + 1) % months.length;
        render();

    });
});
