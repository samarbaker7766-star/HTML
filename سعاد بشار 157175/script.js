// =============================================
// UNIVERSITY PORTAL
// JavaScript - التفاعلات الخاصة بالموقع الجامعي
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. تحديد اللغة المحفوظة

    let currentLanguage = localStorage.getItem("universityLanguage") || "ar";


    // 2. تغيير لغة الموقع

    function changeLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;

        if (language === "ar") {
            document.documentElement.dir = "rtl";
        } else {
            document.documentElement.dir = "ltr";
        }

        // تغيير النصوص الموجودة في الصفحة

        let translatedElements = document.querySelectorAll("[data-ar][data-en]");

        translatedElements.forEach(function (element) {

            if (language === "ar") {
                element.textContent = element.getAttribute("data-ar");
            } else {
                element.textContent = element.getAttribute("data-en");
            }

        });

        // تغيير النصوص داخل خانات الإدخال

        let inputElements = document.querySelectorAll("[data-ar-placeholder][data-en-placeholder]");

        inputElements.forEach(function (element) {

            if (language === "ar") {
                element.placeholder = element.getAttribute("data-ar-placeholder");
            } else {
                element.placeholder = element.getAttribute("data-en-placeholder");
            }

        });

        // تغيير زر اللغة

        let languageButton = document.getElementById("languageToggle");

        if (languageButton) {

            if (language === "ar") {
                languageButton.textContent = "English";
            } else {
                languageButton.textContent = "العربية";
            }

        }

        // حفظ اللغة المختارة

        localStorage.setItem("universityLanguage", language);

    }


    // 3. تشغيل زر تغيير اللغة

    let languageButton = document.getElementById("languageToggle");

    if (languageButton) {

        languageButton.addEventListener("click", function () {

            if (currentLanguage === "ar") {
                changeLanguage("en");
            } else {
                changeLanguage("ar");
            }

        });

    }


    // تطبيق اللغة المحفوظة عند فتح الصفحة

    changeLanguage(currentLanguage);


    // 4. حفظ بيانات الملف الشخصي

    let profileForm = document.getElementById("profileForm");

    if (profileForm) {

        let profileFields = [
            "studentName",
            "studentEmail",
            "studentPhone",
            "studentID",
            "studentCollege",
            "studentSpecialty",
            "studentDegree",
            "studentLevel"
        ];

        // استرجاع البيانات المحفوظة

        let savedProfile = localStorage.getItem("studentProfile");

        if (savedProfile) {

            let studentData = JSON.parse(savedProfile);

            profileFields.forEach(function (field) {

                let input = document.getElementById(field);

                if (input && studentData[field] !== undefined) {
                    input.value = studentData[field];
                }

            });

        }

        // حفظ البيانات عند الضغط على زر الحفظ

        profileForm.addEventListener("submit", function (event) {

            event.preventDefault();

            let studentData = {};

            profileFields.forEach(function (field) {

                let input = document.getElementById(field);

                if (input) {
                    studentData[field] = input.value;
                }

            });

            localStorage.setItem("studentProfile", JSON.stringify(studentData));

            if (currentLanguage === "ar") {
                alert("تم حفظ بياناتك بنجاح!");
            } else {
                alert("Your profile information has been saved successfully!");
            }

        });

    }


    // 5. نموذج التسجيل

    let registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (currentLanguage === "ar") {

                alert("تم إرسال نموذج التسجيل بنجاح! هذه رسالة تجريبية للمشروع.");

            } else {

                alert("Registration form submitted successfully! This is a demonstration message.");

            }

            registerForm.reset();

        });

    }


    // 6. نموذج التواصل

    let contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (currentLanguage === "ar") {

                alert("تم إرسال رسالتك بنجاح! شكرًا لتواصلك معنا.");

            } else {

                alert("Your message has been submitted successfully! Thank you for contacting us.");

            }

            contactForm.reset();

        });

    }


    // 7. إنشاء زر العودة إلى أعلى الصفحة

    let backToTop = document.createElement("button");

    backToTop.id = "backToTop";

    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    backToTop.title = "Back to top";

    // تنسيق الزر

    backToTop.style.position = "fixed";
    backToTop.style.bottom = "25px";
    backToTop.style.left = "25px";
    backToTop.style.width = "45px";
    backToTop.style.height = "45px";
    backToTop.style.border = "none";
    backToTop.style.borderRadius = "50%";
    backToTop.style.backgroundColor = "#d9bd80";
    backToTop.style.color = "#142b49";
    backToTop.style.fontSize = "18px";
    backToTop.style.cursor = "pointer";
    backToTop.style.display = "none";
    backToTop.style.zIndex = "999";
    backToTop.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    backToTop.style.transition = "0.3s";

    document.body.appendChild(backToTop);


    // إظهار الزر عند النزول في الصفحة

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });


    // العودة إلى أعلى الصفحة عند الضغط

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 8. تأثير عند تمرير الماوس على زر العودة للأعلى

    backToTop.addEventListener("mouseenter", function () {

        backToTop.style.backgroundColor = "#b99a5c";
        backToTop.style.transform = "translateY(-4px)";

    });

    backToTop.addEventListener("mouseleave", function () {

        backToTop.style.backgroundColor = "#d9bd80";
        backToTop.style.transform = "translateY(0)";

    });


    // انتهى تحميل التفاعلات

    console.log("University Portal JavaScript Loaded Successfully");

});
