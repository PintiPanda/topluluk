// Sayfa açılış animasyonu
document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(30px)";

    setTimeout(() => {

        hero.style.transition = "1s ease";

        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";

    }, 200);


    // Proje kartlarının scroll animasyonu
    const cards = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition =
            `opacity .7s ease ${index * .15}s,
             transform .7s ease ${index * .15}s`;

        observer.observe(card);

    });


    // Başvuru butonlarına tıklama
    const applicationButtons =
        document.querySelectorAll(
            ".apply-button, .join-button"
        );

    applicationButtons.forEach(button => {

        button.addEventListener("click", () => {

            console.log("DPÜ RSAT başvuru formu açılıyor...");

        });

    });

});