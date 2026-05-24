const recipes = [

    {
        id:1,
        name:"Карбонара",
        category:"Горячее",
        image:"images/паста.jpg",
        desc:"Нежная паста с беконом",
        ingredients:"Спагетти, бекон, сливки, сыр",
        steps:"Сварить пасту и смешать",
        time:"55 мин",
        views:235,
        likes:24
    },
    
    {
        id:2,
        name:"малиновый тортик",
        category:"Десерт",
        image:"images/торт.jpg",
        desc:"класичиский торт",
        steps:"Смешать ингредиенты",
        time:"3 часа",
        views:180,
        likes:12
    },
    
    {
        id:3,
        name:"блинчмкм с нутелой",
        category:"Десерт",
        image:"images/блинчики с нутелой.jpg",
        ingredients:"мука яйца молоко",
        steps:"сделать тесто и пожарить блинчики",
        time:"2 ч",
        views:410,
        likes:33
    },

    {
        id:3,
        name:"мохито",
        category:"Напитки",
        image:"images/мохито.jpg",
        desc:"прохладный напиток с лаймом, мятой и льдои",
        ingredients:"газированая вода, лайм, мята",
        steps:"смешать газированую воду с ингредиентами",
        time:"10 мин",
        views:755,
        likes:240
    },
    ];
 const recipesContainer =

document.getElementById("recipesContainer");

function renderRecipes(data){

    recipesContainer.innerHTML = "";

    data.forEach(recipe=>{

        recipesContainer.innerHTML += `

        <div class="card">

            <img src="${recipe.image}">

            <div class="card-content">

                <h2>${recipe.name}</h2>

                <span class="category ${recipe.category}">

                    ${recipe.category}

                </span>

                <p>${recipe.desc}</p>

                <div class="recipe-info">

                    <span>⏰ ${recipe.time}</span>

                    <span>👁 ${recipe.views}</span>

                    <span>❤️ ${recipe.likes}</span>

                </div>

                <button

                    class="like-btn"

                    onclick="addToFavorites(${recipe.id})"

                >

                    ❤️ В избранное

                </button>

            </div>

        </div>

        `;

    });

}

renderRecipes(recipes);

const filterButtons =

document.querySelectorAll(".filter-btn");

const searchInput =

document.getElementById("search");

let currentCategory = "Все";

function filterRecipes(){

    const search =

    searchInput.value.toLowerCase();

    let filtered =

    recipes.filter(recipe=>{

        const matchCategory =

            currentCategory === "Все" ||

            recipe.category === currentCategory;

        const matchSearch =

            search.length < 2 ||

            recipe.name

            .toLowerCase()

            .includes(search);

        return matchCategory && matchSearch;

    });

    renderRecipes(filtered);

}

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        document

        .querySelector(".filter-btn.active")

        ?.classList.remove("active");

        button.classList.add("active");

        currentCategory =

        button.dataset.category;

        filterRecipes();

    });

});

searchInput.addEventListener(

    "input",

    filterRecipes

);

let favorites = [];

const favoritesContainer =

document.getElementById("favoritesContainer");

function addToFavorites(id){

    const recipe =

    recipes.find(r=>r.id === id);

    const exists =

    favorites.some(r=>r.id === id);

    if(!exists){

        favorites.push(recipe);

        renderFavorites();

        window.alert(

            "Добавлено в избранное ❤️"

        );

    }

}

function renderFavorites(){

    favoritesContainer.innerHTML = "";

    favorites.forEach(recipe=>{

        favoritesContainer.innerHTML += `

        <div class="card">

            <img src="${recipe.image}">

            <div class="card-content">

                <h2>${recipe.name}</h2>

                <p>${recipe.desc}</p>

                <button

                    class="like-btn"

                    onclick="removeFavorite(${recipe.id})"

                >

                    Удалить

                </button>

            </div>

        </div>

        `;

    });

}

function removeFavorite(id){

    favorites =

    favorites.filter(r=>r.id !== id);

    renderFavorites();

}

const favoritesSection =

document.getElementById("favoritesSection");

const profileSection =

document.getElementById("profileSection");

const recipeForm =

document.getElementById("recipeForm");

const catalogTab =

document.getElementById("catalogTab");

const favoriteTab =

document.getElementById("favoriteTab");

const addTab =

document.getElementById("addTab");

const profileTab =

document.getElementById("profileTab");

catalogTab.addEventListener("click",()=>{

    recipesContainer.style.display = "grid";

    favoritesSection.style.display = "none";

    recipeForm.style.display = "none";

    profileSection.style.display = "none";

});

favoriteTab.addEventListener("click",()=>{

    recipesContainer.style.display = "none";

    favoritesSection.style.display = "block";

    recipeForm.style.display = "none";

    profileSection.style.display = "none";

});

addTab.
addEventListener("click",()=>{

    recipesContainer.style.display = "none";

    favoritesSection.style.display = "none";

    recipeForm.style.display = "flex";

    profileSection.style.display = "none";

});

profileTab.addEventListener("click",()=>{

    recipesContainer.style.display = "none";

    favoritesSection.style.display = "none";

    recipeForm.style.display = "none";

    profileSection.style.display = "block";

});

const authModal =
document.getElementById("authModal");

const registerBtn =
document.getElementById("registerBtn");

const closeAuth =
document.querySelector(".close-auth");

const regName =
document.getElementById("regName");

const regEmail =
document.getElementById("regEmail");

const regPassword =
document.getElementById("regPassword");

const regAvatar =
document.getElementById("regAvatar");

function checkForm(){

    if(

        regName.value.length > 0 &&

        regEmail.value.length > 0 &&

        regPassword.value.length > 0 &&

        regAvatar.files.length > 0

    ){

        registerBtn.disabled = false;

        registerBtn.style.background =
        "#D67FA1";

        registerBtn.style.boxShadow =
        "0 0 20px rgba(214,127,161,0.7)";

        registerBtn.style.cursor =
        "pointer";

    }

    else{

        registerBtn.disabled = true;

        registerBtn.style.background =
        "#d8c2cb";

        registerBtn.style.boxShadow =
        "none";

        registerBtn.style.cursor =
        "not-allowed";
    }
}
regName.addEventListener(
    "input",
    checkForm
);

regEmail.addEventListener(
    "input",
    checkForm
);

regPassword.addEventListener(
    "input",
    checkForm
);

regAvatar.addEventListener(
    "change",
    checkForm
);

closeAuth.addEventListener("click",()=>{

    authModal.style.display = "none";
});

registerBtn.addEventListener("click",()=>{

    const imageURL =
    URL.createObjectURL(
        regAvatar.files[0]
    );

    document.getElementById(
        "profileName"
    ).textContent =
    regName.value;

    document.getElementById(
        "profileEmail"
    ).textContent =
    regEmail.value;

    document.querySelector(
        ".profile-avatar"
    ).src =
    imageURL;

    authModal.style.display =
    "none";

    window.alert(
        "Регистрация успешна ❤️"
    );
});
const openForm =
document.getElementById("openForm");

openForm.addEventListener("click",()=>{

    recipesContainer.style.display = "none";

    favoritesSection.style.display = "none";

    profileSection.style.display = "none";

    recipeForm.style.display = "flex";
});
const openAuthFromProfile =
document.getElementById(
    "openAuthFromProfile"
);

openAuthFromProfile.addEventListener(
    "click",
    ()=>{

        authModal.style.display =
        "flex";
    }
);
regName.oninput = checkForm;

regEmail.oninput = checkForm;

regPassword.oninput = checkForm;

regAvatar.onchange = checkForm;