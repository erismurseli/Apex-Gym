/* ===== 1. VARIABLA DHE FUNKSIONE NDIHMESE ===== */

const emailRegex = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/;
const phoneRegex = /^\+?[0-9\s-]{8,15}$/;

const cmimet = { basic: 20, premium: 30, vip: 45 };
const emratPaketave = { basic: 'Basic', premium: 'Premium', vip: 'VIP' };
const emratKohezgjatjes = { 1: '1 Month', 3: '3 Months', 6: '6 Months', 12: '1 Year' };
const zbritjet = { 1: 0, 3: 5, 6: 10, 12: 15 };

// Ruajm perdoruesit si tekst i thjesht: emri|mbiemri|email|tel|qellimi|eksperienca|pass|newsletter;;
function merrPerdoruesit() {
    const teksti = localStorage.getItem('apexUsers');
    if (!teksti) return [];

    const rreshtat = teksti.split(';;');
    const lista = [];

    for (let i = 0; i < rreshtat.length; i++) {
        if (rreshtat[i] === '') continue;
        const p = rreshtat[i].split('|');
        lista.push({
            firstName: p[0],
            lastName: p[1],
            email: p[2],
            phone: p[3],
            goal: p[4],
            experience: p[5],
            password: p[6],
            newsletter: p[7] === 'true'
        });
    }
    return lista;
}

function ruajPerdoruesit(lista) {
    let teksti = '';
    for (let i = 0; i < lista.length; i++) {
        const u = lista[i];
        teksti += u.firstName + '|' + u.lastName + '|' + u.email + '|' +
                  u.phone + '|' + u.goal + '|' + u.experience + '|' +
                  u.password + '|' + u.newsletter + ';;';
    }
    localStorage.setItem('apexUsers', teksti);
}

// Kthen userin qe eshte i kycur (ose null) - i ruajtur si tekst me '|'
function merrUserin() {
    const teksti = localStorage.getItem('apexCurrentUser');
    if (!teksti) return null;

    const p = teksti.split('|');
    return {
        firstName: p[0],
        lastName: p[1],
        email: p[2],
        phone: p[3]
    };
}

function ruajUserinAktual(u) {
    const teksti = u.firstName + '|' + u.lastName + '|' + u.email + '|' + u.phone;
    localStorage.setItem('apexCurrentUser', teksti);
}

// Shfaq mesazhin e gabimit poshte fushes
function shfaqGabim(idFushes, mesazhi) {
    document.getElementById(idFushes + '-error').textContent = mesazhi;
}

// Fshin te gjitha mesazhet e gabimit te nje forme
function pastroGabimet(forma) {
    const gabimet = forma.querySelectorAll('.error');
    for (let i = 0; i < gabimet.length; i++) {
        gabimet[i].textContent = '';
    }
}

// Shfaq mesazh suksesi ose gabimi poshte formes
function shfaqMesazhin(elementi, tekst, eshteSukses) {
    elementi.textContent = tekst;
    elementi.className = eshteSukses ? 'form-message success' : 'form-message error-message';
}


/* ===== 2. MENUJA PER CELULAR (hamburger) ===== */

const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const eshteHapur = navMenu.classList.contains('open');
        navToggle.setAttribute('aria-expanded', eshteHapur);
    });
}


/* ===== 3. NAVIGIMI: GUEST / USER + LOGOUT ===== */

const userIKyqur = merrUserin();
const elementetGuest = document.querySelectorAll('.nav-guest');
const elementetUser = document.querySelectorAll('.nav-user');
const navUsername = document.getElementById('nav-username');
const logoutBtn = document.getElementById('logout-btn');

for (let i = 0; i < elementetGuest.length; i++) {
    elementetGuest[i].hidden = userIKyqur !== null;
}
for (let i = 0; i < elementetUser.length; i++) {
    elementetUser[i].hidden = userIKyqur === null;
}
if (navUsername && userIKyqur) {
    navUsername.textContent = 'Hi, ' + userIKyqur.firstName;
}

function dil() {
    localStorage.removeItem('apexCurrentUser');
    window.location.href = 'index.html';
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', dil);
}


/* ===== 4. SHOW / HIDE PASSWORD ===== */

const butonatFjalekalim = document.querySelectorAll('.toggle-password');

for (let i = 0; i < butonatFjalekalim.length; i++) {
    butonatFjalekalim[i].addEventListener('click', (ngjarja) => {
        const butoni = ngjarja.target;
        const fusha = document.getElementById(butoni.dataset.target);

        if (fusha.type === 'password') {
            fusha.type = 'text';
            butoni.textContent = 'Hide';
            butoni.setAttribute('aria-label', 'Hide password');
        } else {
            fusha.type = 'password';
            butoni.textContent = 'Show';
            butoni.setAttribute('aria-label', 'Show password');
        }
    });
}

/* ===== 5. SLIDER (index.html) ===== */

const sliderTrack = document.getElementById('slider-track');

if (sliderTrack) {
    const slides = sliderTrack.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    let indeksi = 0;

    function shfaqSlide() {
        sliderTrack.style.transform = 'translateX(-' + (indeksi * 100) + '%)';
    }

    nextBtn.addEventListener('click', () => {
        indeksi = (indeksi + 1) % slides.length;
        shfaqSlide();
    });

    prevBtn.addEventListener('click', () => {
        indeksi = (indeksi - 1 + slides.length) % slides.length;
        shfaqSlide();
    });
}


/* ===== 6. SIGN UP (signup.html) ===== */

const signupForm = document.getElementById('signup-form');

if (signupForm) {
    const signupMesazhi = document.getElementById('signup-message');

    signupForm.addEventListener('submit', (ngjarja) => {
        ngjarja.preventDefault();
        pastroGabimet(signupForm);
        signupMesazhi.textContent = '';

        const emri = document.getElementById('firstName');
        const mbiemri = document.getElementById('lastName');
        const emaili = document.getElementById('email');
        const telefoni = document.getElementById('phone');
        const qellimi = document.getElementById('goal');
        const eksperienca = signupForm.querySelector('input[name="experience"]:checked');
        const fjalekalimi = document.getElementById('password');
        const konfirmimi = document.getElementById('confirmPassword');
        const newsletter = document.getElementById('newsletter');
        const kushtet = document.getElementById('terms');

        let eshteValide = true;
        let fushaPare = null;

        function gabim(fusha, id, mesazhi) {
            shfaqGabim(id, mesazhi);
            eshteValide = false;
            if (fushaPare === null) {
                fushaPare = fusha;
            }
        }

        if (emri.value.trim() === '') {
            gabim(emri, 'firstName', 'Please enter your first name.');
        }
        if (mbiemri.value.trim() === '') {
            gabim(mbiemri, 'lastName', 'Please enter your last name.');
        }
        if (emaili.value.trim() === '') {
            gabim(emaili, 'email', 'Please enter your email.');
        } else if (!emailRegex.test(emaili.value.trim().toLowerCase())) {
            gabim(emaili, 'email', 'Please enter a valid email address.');
        }
        if (telefoni.value.trim() === '') {
            gabim(telefoni, 'phone', 'Please enter your phone number.');
        } else if (!phoneRegex.test(telefoni.value.trim())) {
            gabim(telefoni, 'phone', 'Phone number can only have digits, spaces, - and +.');
        }
        if (qellimi.value === '') {
            gabim(qellimi, 'goal', 'Please select a goal.');
        }
        if (eksperienca === null) {
            gabim(signupForm.querySelector('input[name="experience"]'), 'experience', 'Please select your experience level.');
        }
        if (fjalekalimi.value.length < 8) {
            gabim(fjalekalimi, 'password', 'Password must have at least 8 characters.');
        }
        if (konfirmimi.value === '') {
            gabim(konfirmimi, 'confirmPassword', 'Please confirm your password.');
        } else if (konfirmimi.value !== fjalekalimi.value) {
            gabim(konfirmimi, 'confirmPassword', 'Passwords do not match.');
        }
        if (!kushtet.checked) {
            gabim(kushtet, 'terms', 'You must agree to the terms.');
        }

        if (!eshteValide) {
            fushaPare.focus();
            return;
        }

        // Kontrollo nese ekziston llogari me kete email
        const perdoruesit = merrPerdoruesit();
        const emailiPerKerkim = emaili.value.trim().toLowerCase();
        let ekziston = false;

        for (let i = 0; i < perdoruesit.length; i++) {
            if (perdoruesit[i].email === emailiPerKerkim) {
                ekziston = true;
            }
        }

        if (ekziston) {
            gabim(emaili, 'email', 'An account with this email already exists.');
            emaili.focus();
            return;
        }

        // Ruaj perdoruesin e ri
        perdoruesit.push({
            firstName: emri.value.trim(),
            lastName: mbiemri.value.trim(),
            email: emailiPerKerkim,
            phone: telefoni.value.trim(),
            goal: qellimi.value,
            experience: eksperienca.value,
            password: fjalekalimi.value,
            newsletter: newsletter.checked
        });
        ruajPerdoruesit(perdoruesit);

        shfaqMesazhin(signupMesazhi, 'Account created! Redirecting to Log In...', true);
        signupForm.reset();

        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    });
}