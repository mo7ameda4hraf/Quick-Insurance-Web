let form = document.getElementById("form");

let email = document.getElementById("email");
let numperCard = document.getElementById("numperCard");
let phone = document.getElementById("phone");
let password = document.getElementById("password");

// msg error
let errorEmail = document.getElementById("errorEmail");
let errorNumperCard = document.getElementById("errorNumperCard");
let errorPhone = document.getElementById("errorPhone");
let errorPassword = document.getElementById("errorPassword");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Numper Card Validation (مثال: لازم يكون 10 أرقام)
    if (numperCard.value.trim() === "") {
        errorNumperCard.textContent = "رقم الهوية مطلوب";
        valid = false;
    } else if (!/^\d{10}$/.test(numperCard.value)) {
        errorNumperCard.textContent = "رقم الهوية يجب أن يكون 10 أرقام";
        valid = false;
    } else {
        errorNumperCard.textContent = "";
    }

    // Password Validation (مثال: 6 حروف على الأقل)
    if (password.value.trim() === "") {
        errorPassword.textContent = "كلمة المرور مطلوبة";
        valid = false;
    } else if (password.value.length < 6) {
        errorPassword.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
        valid = false;
    } else {
        errorPassword.textContent = "";
    }

    if (valid) {
        alert("تم الإرسال بنجاح ✅");
        form.submit();
    }
});