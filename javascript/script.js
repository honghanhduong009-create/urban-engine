function switchLanguage(lang) {
    document.documentElement.lang = lang;
    const elements = document.querySelectorAll('[data-vi]');
    elements.forEach(el => {
        if (lang === 'en') {
            el.innerText = el.getAttribute('data-en');
        } else {
            el.innerText = el.getAttribute('data-vi');
        }
    });
    const btnVi = document.getElementById('btn-vi');
    const btnEn = document.getElementById('btn-en');    
    if (lang === 'vi') {
        btnVi.classList.add('active');
        btnEn.classList.remove('active');
    } else {
        btnEn.classList.add('active');
        btnVi.classList.remove('active');
    }
}