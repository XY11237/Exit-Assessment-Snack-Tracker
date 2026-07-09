const list = document.querySelector("#list");
const error = document.querySelector("#error");
const search = document.querySelector("#search");
const form = document.querySelector("#form");
const snackName = document.querySelector('input[name="name"]');
const snackCategory = document.querySelector('input[name="category"]');
const snackCalories = document.querySelector('input[name="calories"]');

let snacks = [];

function renderSnacks(snacksList) {
    list.innerHTML = "";

    snacksList.forEach(function (snack) {
        const item = document.createElement("li");

        item.addEventListener("click", function () {
            item.classList.toggle("eaten");
        });

        item.textContent = snack.name + "---" + snack.category + "---" + snack.calories + " cal";
        list.appendChild(item);
    });
}

async function loadSnacks() {
    try {
        const response = await fetch("./data.json");
        const data = await response.json();

        snacks = data.snacks;
        renderSnacks(snacks);
    } catch (err) {
        error.textContent = "Failed to load snacks.";
    }
}

loadSnacks();

search.addEventListener("input", function () {
    const searchText = search.value.toLowerCase();
    const filteredSnacks = snacks.filter(function (snack) {
        return snack.name.toLowerCase().includes(searchText);
    });
    renderSnacks(filteredSnacks);
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = snackName.value.trim();
    const category = snackCategory.value.trim();
    const calories = Number(snackCalories.value);

    if (name === "" || category === "" || calories <= 0) {
        error.textContent = "Invalid snacks.";
        return;
    }

    error.textContent = "";

    const newSnack = {
        id: Date.now(),
        name: name,
        category: category,
        calories: calories
    };

    snacks.push(newSnack);
    renderSnacks(snacks);

    snackName.value = "";
    snackCategory.value = "";
    snackCalories.value = "";
});