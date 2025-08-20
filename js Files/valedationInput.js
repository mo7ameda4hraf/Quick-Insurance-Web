// //inputs
// let form = document.getElementById("form");
// let email = document.getElementById("email").value;
// let numperCard = document.getElementById("numperCard");
// let phone = document.getElementById("phone");
// let password = document.getElementById("password");


// //msg error
// let errorEmail = document.getElementById("errorEmail");
// let errorNumperCard = document.getElementById("errorNumperCard");
// let errorPhone = document.getElementById("errorPhone");
// let errorPassword = document.getElementById("errorPassword");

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

    // Email Validation
    if (email.value.trim() === "") {
        errorEmail.textContent = "البريد الإلكتروني مطلوب";
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        errorEmail.textContent = "ادخل بريد إلكتروني صحيح";
        valid = false;
    } else {
        errorEmail.textContent = "";
    }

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

    // Phone Validation (مثال: لازم يبدأ بـ 05 وطوله 10)
    if (phone.value.trim() === "") {
        errorPhone.textContent = "رقم الجوال مطلوب";
        valid = false;
    } else if (!/^01\d{9}$/.test(phone.value)) {
        errorPhone.textContent = "رقم الجوال يجب أن يبدأ بـ 01 ويكون 11 أرقام";
        valid = false;
    } else {
        errorPhone.textContent = "";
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