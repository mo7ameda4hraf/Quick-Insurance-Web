let checkerHead = document.querySelectorAll(".checkerHead");

checkerHead.forEach((lable) => {
    lable.addEventListener("click", () => {
        checkerHead.forEach((o) => o.classList.remove('active'));
        lable.classList.add('active');
    });
});

//--------------------------------------------------

let comprehensive = document.getElementById("comprehensive"); // شامل
let againstOthers = document.getElementById("againstOthers"); // ضد الغير
let watchAll = document.getElementById("watchAll"); // مشاهدة الكل

let cards = document.querySelectorAll(".card"); //الكروت

function change(handle) {
    cards.forEach((card) => {
        let type = card.querySelector(".type").textContent;
        if (type.includes(handle)) {
            card.style.display = "none";
        } else { card.style.display = "block"; }
    })
}
comprehensive.onclick = () => change("النوع: تأمين مركبات ضد الغير")
againstOthers.onclick = () => change("النوع: تأمين مركبات شامل")
watchAll.onclick = () => change("cv")

//-----------------------------------------------------------------

let sortCards = document.querySelector(".sort-cards"); // زر الترتيب
let container = document.querySelector(".cards-container");
let contentSortCard = document.querySelector(".sort-cards p");
let sortState = "asc";

function sortAndRender(order) {

    let pricesCards = Array.from(container.querySelectorAll(".card"));

    pricesCards.sort((a, b) => {

        let priceA = parseFloat(a.querySelector(".btn").textContent.replace(/[^\d.]/g, ""));
        let priceB = parseFloat(b.querySelector(".btn").textContent.replace(/[^\d.]/g, ""));
        return order === "asc" ? priceA - priceB : priceB - priceA;
    });

    container.innerHTML = "";

    pricesCards.forEach(card => container.appendChild(card));
}
let Sortimg = document.querySelector(".sort-cards img");

function handleButton(buttonText, state = null, styleColor = null, styleBackground = null, styleFontWeight = null, styleBorder = "10px") {
    contentSortCard.textContent = buttonText
    sortState = state
    contentSortCard.style.color = styleColor
    contentSortCard.style.fontWeight = styleFontWeight
    Sortimg.style.backgroundColor = styleBackground
    Sortimg.style.borderRadius = styleBorder
}

sortCards.onclick = function() {
    if (sortState === "asc") {
        sortAndRender("desc");
        handleButton("الترتيب بالأعلى سعرا", "desc", "rgba(10, 179, 177, 0.4)", "rgba(10, 179, 177, 0.4)", "bold")
    } else {
        sortAndRender("asc");
        handleButton("الترتيب بالأقل سعرا", "asc", "rgba(115, 115, 115, 1)", "rgba(182, 179, 179, 1)", "400")
    }
};