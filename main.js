

const daysList = document.querySelector("#days-list");
daysList.innerHTML = "";

weatherData.forEach((item) => {

    const card = `
        <div class="days-list__card">
            <div class="days-list__header">
                <p class="days-list__day">${item.day}</p>
                <p class="days-list__date">${item.date}</p>
            </div>

            <img class="days-list__icon" src="${item.icon}" alt="weather icon">

            <div class="days-list__info">
                <p class="days-list__temp">${item.temp}</p>
                <p class="days-list__feels-like">Ощущается как ${item.feelsLike}</p>
            </div>

            <p class="days-list__forecast">${item.forecast}</p>
        </div>
    `;

    daysList.insertAdjacentHTML("beforeend", card);
});