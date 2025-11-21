const searchButton = document.getElementById("search-button");
const searchField = document.getElementById("search-field");
const displayCards = document.getElementById("display-cards");
const detailsCard = document.getElementById("details-card");
const isFound = document.getElementById("is-found");


const handleSearch = async () => {
    displayCards.innerHTML = "";
    detailsCard.innerHTML = "";
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchField.value}`);
    const data = await response.json();
    console.log(data.meals);

    if (data.meals == null) {
        isFound.classList.remove("d-none");
    } else {
        isFound.classList.add("d-none");

        data.meals.forEach(meal => {
            const card = document.createElement("div");
            card.innerHTML = `
        <div class="card" style="width: 18rem;"">
            <img src=${meal?.strMealThumb} class="card-img-top" alt="...">
            <div class="card-body">
            <h5 class="card-title text-center">${meal?.strMeal}</h5>
            </div>
        </div>
        `;
            displayCards.appendChild(card);

            card.querySelector(".card").addEventListener("click", () => showMealDetails(meal.idMeal));
        });
    }
}


const showMealDetails = async (mealId) => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    const data = await response.json();
    const meal = data.meals[0];

    detailsCard.innerHTML = `
        <div class="card" style="width: 18rem;">
            <img src=${meal?.strMealThumb} class="card-img-top" alt="...">
            <div class="card-body">
                <h4 class="card-title">${meal?.strMeal}</h5>
                    <h5>Ingredients</h6>
                        <ul>
                            <li>${meal?.strIngredient1}</li>
                            <li>${meal?.strIngredient2}</li>
                            <li>${meal?.strIngredient3}</li>
                            <li>${meal?.strIngredient4}</li>
                            <li>${meal?.strIngredient5}</li>
                        </ul>
            </div>
        </div>
    `;
};
