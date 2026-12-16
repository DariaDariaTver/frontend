document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.querySelector(".schedule-grid");
    console.log("работает");
    const btnRefresh = document.querySelector(".refresh-btn");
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
        document.querySelector("h1").textContent = `График на ${monthName.toLowerCase()}`;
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
            if (item.shift === "") {
                card.classList.add("day-off");
            }
            if (index === 0 && item.weekday === "Вт") {
                card.style.gridColumnStart = 2;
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
    btnRefresh.addEventListener("click", () => {
        loadData();
    });

    document.querySelector(".pred-btn").addEventListener("click", () => {
        currentMonth = (currentMonth - 1 + months.length) % months.length;
        render();
        document.querySelector(".next-btn").addEventListener("click", () => {
            currentMonth = (currentMonth + 1 + months.length) % months.length;
            render();

        });
    });
});
