/* ========== 1. TE DHENAT DHE CMIMET ========== */
const USERS_KEY = "apexUsers";
const CURRENT_USER_KEY = "apexCurrentUser";
const REMEMBER_KEY = "apexRememberedEmail";
const PLAN_KEY = "apexSelectedPlan";
const APPLICATIONS_KEY = "apexApplications";

// Cmimet mujore duhet te jene te njejta me ato ne membership.html dhe apply.html
const PLAN_NAMES = { basic: "Basic", premium: "Premium", vip: "VIP" };
const PLAN_PRICES = { basic: 20, premium: 30, vip: 45 };
const DURATION_NAMES = { 1: "1 Month", 3: "3 Months", 6: "6 Months", 12: "1 Year" };
const DISCOUNTS = { 1: 0, 3: 5, 6: 10, 12: 15 };

// Lexon nje vlere nga localStorage (ruhet si tekst JSON)
const getData = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
};

const saveData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const getUsers = () => getData(USERS_KEY, []);

// Kthen perdoruesin e kycur, ose null nese nuk ka asnje
const getCurrentUser = () => {
    const email = localStorage.getItem(CURRENT_USER_KEY);
    return getUsers().find((user) => user.email === email) || null;
};

// Llogarit cmimin: origjinali = cmimi mujor x muajt, pastaj zbritja
const calculatePrice = (monthlyPrice, months) => {
    const original = monthlyPrice * months;
    const discount = DISCOUNTS[months];
    const total = original - (original * discount) / 100;
    return { original: original, discount: discount, total: total };
};

const formatPrice = (amount) => "\u20AC" + amount.toFixed(2);


/* ========== 2. FUNKSIONE NDIHMESE PER GABIMET ========== */

// Shfaq (ose fshin kur message = "") gabimin e nje fushe. Kthen true nese nuk ka gabim.
const setError = (id, message) => {
    const errorBox = document.getElementById(id + "-error");
    const field = document.getElementById(id);

    if (errorBox) {
        errorBox.textContent = message;
    }
    if (field) {
        if (message !== "") {
            field.classList.add("invalid");
        } else {
            field.classList.remove("invalid");
        }
    }
    return message === "";
};

const clearErrors = (form) => {
    form.querySelectorAll(".error").forEach((box) => {
        box.textContent = "";
    });
    form.querySelectorAll(".invalid").forEach((field) => {
        field.classList.remove("invalid");
    });
};

// Fokuson fushen e pare qe ka gabim
const focusFirstError = (form) => {
    const boxes = Array.from(form.querySelectorAll(".error"));
    const firstBox = boxes.find((box) => box.textContent !== "");
    if (!firstBox) {
        return;
    }
    const field = firstBox.parentElement.querySelector("input, select");
    if (field) {
        field.focus();
    }
};

// type: "success", "error" ose "" (per ta fshire mesazhin)
const showMessage = (id, text, type) => {
    const box = document.getElementById(id);
    box.textContent = text;
    box.className = type === "" ? "form-message" : "form-message msg-" + type;
};


/* ========== 3. VALIDIMI I FUSHAVE ========== */
// Cdo funksion check... kthen true (valide) ose false (gabim)

const isValidEmail = (email) => /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

const isValidName = (name) => /^[A-Za-z\u00C0-\u00FF' -]{2,30}$/.test(name);

const isValidPhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return /^\+?[0-9 ]+$/.test(phone) && digits.length >= 8 && digits.length <= 15;
};

const checkName = (id, label) => {
    const value = document.getElementById(id).value.trim();
    if (value === "") {
        return setError(id, label + " is required.");
    }
    if (!isValidName(value)) {
        return setError(id, label + " must have 2 to 30 letters (no numbers).");
    }
    return setError(id, "");
};

const checkEmail = (id) => {
    const value = document.getElementById(id).value.trim();
    if (value === "") {
        return setError(id, "Email is required.");
    }
    if (!isValidEmail(value)) {
        return setError(id, "Please enter a valid email, for example name@mail.com.");
    }
    return setError(id, "");
};

const checkPhone = (id) => {
    const value = document.getElementById(id).value.trim();
    if (value === "") {
        return setError(id, "Phone number is required.");
    }
    if (!isValidPhone(value)) {
        return setError(id, "Enter 8 to 15 digits, for example +383 44 123 456.");
    }
    return setError(id, "");
};

const checkSelect = (id, message) => {
    const value = document.getElementById(id).value;
    return setError(id, value === "" ? message : "");
};

const checkExperience = () => {
    const chosen = document.querySelector('input[name="experience"]:checked');
    return setError("experience", chosen ? "" : "Please choose your experience level.");
};

const checkPassword = () => {
    const value = document.getElementById("password").value;
    if (value === "") {
        return setError("password", "Password is required.");
    }
    if (value.length < 8) {
        return setError("password", "Password must have at least 8 characters.");
    }
    return setError("password", "");
};

const checkConfirmPassword = () => {
    const value = document.getElementById("confirmPassword").value;
    if (value === "") {
        return setError("confirmPassword", "Please confirm your password.");
    }
    if (value !== document.getElementById("password").value) {
        return setError("confirmPassword", "Passwords do not match.");
    }
    return setError("confirmPassword", "");
};

const checkTerms = () => {
    const accepted = document.getElementById("terms").checked;
    return setError("terms", accepted ? "" : "You must accept the terms to continue.");
};


