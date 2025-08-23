let buttons = document.querySelectorAll(".radio-inputs label");
const forms = document.querySelectorAll(".form-container");


buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach((o) => o.classList.remove('active'));
        forms.forEach(f => f.classList.add("d-none"));

        btn.classList.add("active");
        const id = "form-" + btn.dataset.method;

        const formCheck = document.getElementById(id);

        if (formCheck) {
            formCheck.classList.remove("d-none");
        }
    })
})


// input cards:

let inputs = document.querySelectorAll(".cardNumber");

let realValues = new Map();

inputs.forEach((input, index) => {
    realValues.set(index, "");

    input.addEventListener("beforeinput", function(e) {
        let realValue = realValues.get(index);

        if (/\d/.test(e.data)) {
            realValue += e.data;
        }

        if (e.inputType === "deleteContentBackward") {
            realValue = realValue.slice(0, -1);
        }

        let masked = "";
        if (realValue.length > 4) {
            masked = "*".repeat(realValue.length - 4) + realValue.slice(-4);
        } else {
            masked = realValue;
        }

        e.target.value = masked;

        realValues.set(index, realValue);

        e.preventDefault();
    });
});

document.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        inputs.forEach((inp, i) => {
            console.log(`الرقم الحقيقي للـ input رقم ${i + 1}:`, realValues.get(i));
        });
    }
});