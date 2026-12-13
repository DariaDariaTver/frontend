document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.querySelector(".schedule-grid");
    console.log("работает");
    const btnRefresh = document.querySelector(".refresh-btn");

    async function loadData() {
        try {
            const response = await fetch("data.json");
            const data = await response.json();
            grid.innerHTML = "";
            const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
            weekdays.forEach(day => {
                const header = document.createElement("div");
                header.className = "day-header";
                header.textContent = day;
                grid.appendChild(header);
            });
            data.forEach((item, index) => {
                const card = document.createElement("div");
                card.classList.add("day-card");
                if (index === 0 && item.weekday === "Вт") {
                    card.style.gridColumnStart = 2;
                }
                card.innerHTML = `
                <div class="date-wrapper">
                <span class="date">${item.day}</span>
                <small>(${item.weekday})</small>
                </div><div class="shift">${item.shift}</div>`;
                grid.appendChild(card)
            });
        } catch (error) {
            console.error("Ошибка загрузки:", error);
            grid.innerHTML = "<p>Ошибка загрузки</p>";
        }
    }
    loadData();
    btnRefresh.addEventListener("click", () => { loadData(); })

});

