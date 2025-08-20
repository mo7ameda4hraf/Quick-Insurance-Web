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