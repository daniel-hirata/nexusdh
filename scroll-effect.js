document.addEventListener('DOMContentLoaded', function() {
    // Observer para elementos .hidden
    const hiddenElements = document.querySelectorAll('.hidden');
    const hiddenObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting) {
                entry.target.classList.add('sh');
            } else {
                entry.target.classList.remove('sh');
            }
        });
    }, { threshold: 0.1 }); // Disparar quando 10% do elemento estiver visível

    hiddenElements.forEach((element) => {
        hiddenObserver.observe(element);
    });
});