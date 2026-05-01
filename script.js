// 1. تأثير الكتابة (Typing Effect) المتطور
const textElement = document.querySelector(".typing-text");
const words = ["UI/UX Designer", "Web Designer", "Creative Thinker"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 200;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // حذف الحروف
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 100; // سرعة الحذف أسرع
    } else {
        // كتابة الحروف
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 200;
    }

    // منطق التبديل بين الكتابة والحذف
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000; // انتظار قبل البدء في الحذف
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// 2. أنيميشن ظهور العناصر عند السكرول (Scroll Reveal)
const observerOptions = {
    threshold: 0.2 // العنصر يظهر لما 20% منه يبان في الشاشة
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-animation');
        }
    });
}, observerOptions);

// تحديد العناصر اللي هيحصلها أنيميشن
const animatedElements = document.querySelectorAll('.skill-card, .project-item, .about-img, .about-content');

animatedElements.forEach(el => {
    el.classList.add('hidden-animation'); // إضافة كلاس الإخفاء المبدئي
    observer.observe(el);
});

// تشغيل تأثير الكتابة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', typeEffect);
// جلب عناصر الـ Navbar
const navLinks = document.querySelectorAll('nav ul li a');

// 1. منطق التغيير عند الـ Click
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // نشيل الكلاس النشط من كل اللينكات
        navLinks.forEach(ln => ln.classList.remove('nav-active'));
        // نضيفه للينك اللي ضغطنا عليه بس
        this.classList.add('nav-active');
    });
});

// 2. تأثير الكتابة (اللي عملناه قبل كدة)
const textElement = document.querySelector(".typing-text");
const words = ["UI/UX Designer", "Web Designer", "Creative Thinker"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 200;

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 100;
    } else {
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 200;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }
    setTimeout(typeEffect, typeSpeed);
}

// 3. أنيميشن الظهور عند السكرول (Scroll Reveal) للـ Cards
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

// تطبيق الأنيميشن على كروت المهارات والمشاريع
document.querySelectorAll('.skill-card, .project-item').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});

document.addEventListener('DOMContentLoaded', typeEffect);