let select = document.getElementById("selectQuestion");
let hidden = document.getElementById("hidden");

select.addEventListener("change", function() {
    if (this.value === "نعم") {
        hidden.classList.remove("d-none");
    } else {
        hidden.classList.add("d-none");
    }
});
//------------------------------------------------------------------------------

let changeForms = [
    { input: ".checkCity", target: ".select-city" },
    { input: ".checkLicese", target: ".licese" },
    { input: ".checkFear", target: ".fear" },
    { input: ".checkCharity", target: ".charity" },
]

changeForms.forEach(({ input, target }) => {
    const checkbox = document.querySelector(input);
    const element = document.querySelector(target);

    checkbox.addEventListener("change", () => {
        element.classList.toggle("d-none", !checkbox.checked);
    });
});

//-------------------------------------------------------

const checkboxes = [
    { input: ".checkCity-Add", target: ".select-city-Add" },
    { input: ".checkLicese-Add", target: ".licese-Add" },
    { input: ".checkFear-Add", target: ".fear-Add" },
    { input: ".checkCharity-Add", target: ".charity-Add" },
    { input: ".check-AddOrder", target: ".AddOrder" }
];


checkboxes.forEach(({ input, target }) => {
    const checkbox = document.querySelector(input);
    const element = document.querySelector(target);

    checkbox.addEventListener("change", () => {
        element.classList.toggle("d-none", !checkbox.checked);
    });
});


//-----------------------------------------------------------------

let addLicense = document.querySelector(".add-license");
let deleteLicense = document.querySelector(".delete-license");
let containerLicense = document.querySelector(".container-licese");

// console.log(addLicense);
// console.log(deleteLicense);

function clickBtnAdd() {

    let content = document.createElement("div");
    content.className = "licese d-flex justify-content-between align-items-center";
    content.style.marginTop = "-40px";
    content.style.padding = "20px";
    // content.style.flexDirection = "column"


    content.innerHTML = `
                            <div style="display: flex; flex-direction: column;">
                                <label for="">الدولة</label>
                                <select name="" id="">
                                <option value="">مصر</option>
                                <option value="">اليمن</option>
                                <option value="">المغرب</option>
                            </select>
                            </div>
                            <div style="display: flex; flex-direction: column;">
                                <label for="">عدد سنوات امتلاك الرخصة</label>
                                <select name="" id="">
                                <option value="">2</option>
                                <option value="">4</option>
                                <option value="">5</option>
                            </select>
                            </div>
                            <div style="margin-bottom: -11px;" class="add-license" onclick="clickBtnAdd()">
                                <img src="photo/dataCar Image/add-square.svg" alt="">
                                <span>اضف الرخصه</span>
                            </div>
                            <div style="margin-bottom: -11px;" class="delete-license">
                                <img src="photo/dataCar Image/trush-square.svg" alt="">
                                <span>حذف الرخصه</span>
                            </div>
                        `

    containerLicense.appendChild(content);
};
addLicense.onclick = () => clickBtnAdd();

containerLicense.addEventListener("click", (e) => {
    if (e.target.closest(".delete-license")) {

        e.target.closest(".licese").remove();
    }
});