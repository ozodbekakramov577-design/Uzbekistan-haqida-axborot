function searchRegion() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    let regions = {
        "namangan": "Namangan viloyati topildi.",
        "andijon": "Andijon viloyati topildi.",
        "fargona": "Farg‘ona viloyati topildi.",
        "farg'ona": "Farg‘ona viloyati topildi.",
        "toshkent": "Toshkent viloyati topildi.",
        "samarqand": "Samarqand viloyati topildi.",
        "buxoro": "Buxoro viloyati topildi.",
        "xorazm": "Xorazm viloyati topildi.",
        "navoiy": "Navoiy viloyati topildi.",
        "jizzax": "Jizzax viloyati topildi.",
        "sirdaryo": "Sirdaryo viloyati topildi.",
        "qashqadaryo": "Qashqadaryo viloyati topildi.",
        "surxondaryo": "Surxondaryo viloyati topildi."
    };

    if (regions[input]) {
        alert(regions[input]);
    } else {
        alert("Viloyat topilmadi!");
    }
}

// Sahifa yuklanganda
document.addEventListener("DOMContentLoaded", function () {
    console.log("O‘zbekiston Portali ishga tushdi!");
});

// Menyudagi havolalar uchun silliq o'tish
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});