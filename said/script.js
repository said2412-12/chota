document.addEventListener("DOMContentLoaded", function () {

    // ================= PREGUNTAS =================

    const questions = [
        { question: "¿Cuál es mi comida favorita?", options: ["Pizza", "Sushi", "Hamburguesa", "Tacos"], correct: 2 },
        { question: "¿Cuál es mi color favorito?", options: ["Azul", "Rojo", "Negro", "Verde"], correct: 3 },
        { question: "¿Que hago mayormente?", options: ["Videojuegos", "Ver algo", "Dormir", "Música"], correct: 3 },
        { question: "¿Fecha especial para mi?", options: ["2 Enero", "Navidad", "Tu cumpleaños"], correct: 0 },
        { question: "¿Qué me gusta más de ti?", options: ["Tu sonrisa", "Tu voz","Tu pancita", "Tu cabello", "Tus ojos", "Tu forma de ser", "Todo"], correct: 6 },
        { question: "¿Cual es mi juego favorito?", options: ["Minecraft", "HALO","CODM", "GEARS OF WAR", "ANTS", "Ninguno", "Todos los anteriores"], correct: 6 },
        { question: "¿Cantante favorito?", options: ["Yng naz", "Dannylux","Bad Bunny", "Tainy", "Julieta Venegas", "Tito Double P", "Junior H"], correct: 1 },
        { question: "¿Que canción te dediqué primero?", options: ["Ojos negros", "Hecha pa mi","Amor completo", "El hombre perfecto", "Te amo y más", "Carencias de cordura", "Ninguna"], correct: 0 },
        { question: "¿Quien dio el primer beso?", options: ["Tu", "Yo"], correct: 1 },
        { question: "¿Cuál es mi forma de darte amor?", options: ["Besos", "Abrazos","Mordidas", "Caricias", "Verte en silencio", "Ninguna", "Todo"], correct: 6 },
        { question: "¿Qué fue lo que te regalé primero?", options: ["Un anillo", "Un collar", "Un llavero", "Comida"], correct: 2 },
        { question: "¿Dónde fue la primera salida?", options: ["La Plaza", "Mi casa", "Tu casa", "El zoológico"], correct: 0 },
        { question: "¿Quien está más loco?", options: ["Tu", "Yo"], correct: 1 },
        { question: "¿Cuál es mi Serie favorita", options: ["Dr House", "Steven universe","El infiltrado", "Hora de aventura"], correct: 1 },
        { question: "¿Cuál es mi animal favorito?", options: ["Tortuga", "Gato","Piraña", "Tiburon", "Cocodrilo", "Medusa", "Pato"], correct: 4 },
        { question: "¿Cuál es mi Pokemon favorito?", options: ["Gengar", "Gastly","Haunter", "Charmander", "scyther ", "Ninguno", "Todos"], correct: 6 },
        { question: "¿Cuantas veces casi me muero?", options: ["1", "2","3", "4", "5", "6", "ninguna vez"], correct: 4 },
        { question: "¿Qué cancion me afecta de alguna manera negativa?", options: ["Amar como tu", "Escapism", "do it for her", "tus intenciones","No pasa nada - dannylux"], correct: 4 },
        { question: "¿Cual es el grado de aumento de mis lentes?", options: ["0.50", "0.75","0.25","1","1.25","1.50","0.36.7"], correct: 2 },
        { question: "¿Como se llama mi perro que mas amo?", options: ["Rocky", "Kanter", "Lucas","Jack","Loky"], correct: 33 },
        { question: "¿Cuantos hijos tenemos?", options: ["2", "3"], correct: 1 },
        { question: "¿Qué es lo más probable que creas que hice?", options: ["Fraude", "Falsificación", "Soborno", "Asesinato","Contrabando"], correct: 2 }
    ];

    // ================= VARIABLES =================

    let currentQuestion = 0;
    let score = 0;

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const scoreElement = document.getElementById("score");
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    const reward = document.getElementById("reward");
    const failMessage = document.getElementById("fail-message");
    const finalSlider = document.getElementById("final-slider");
    const independentBtn = document.getElementById("independent-slider-btn");

    // ================= QUIZ =================

    function loadQuestion() {
        resetState();
        const q = questions[currentQuestion];
        questionElement.textContent = q.question;

        q.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.textContent = option;
            button.addEventListener("click", () => selectAnswer(button, index));
            optionsElement.appendChild(button);
        });
    }

    function resetState() {
        nextBtn.classList.add("hidden");
        optionsElement.innerHTML = "";
    }

    function selectAnswer(button, index) {
        const correctIndex = questions[currentQuestion].correct;
        const buttons = optionsElement.querySelectorAll("button");

        buttons.forEach(btn => btn.disabled = true);

        if (index === correctIndex) {
            score++;
        }

        nextBtn.classList.remove("hidden");
    }

    nextBtn.addEventListener("click", () => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        document.getElementById("quiz-container").classList.add("hidden");
        nextBtn.classList.add("hidden");
        scoreElement.textContent = `Obtuviste ${score} de ${questions.length} puntos`;

        if (score >= 21     ) {
            reward.classList.remove("hidden");
        } else {
            failMessage.classList.remove("hidden");
        }

        finalSlider.classList.remove("hidden");
        restartBtn.classList.remove("hidden");
        independentBtn.classList.remove("hidden");
    }

    restartBtn.addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;

        reward.classList.add("hidden");
        failMessage.classList.add("hidden");
        finalSlider.classList.add("hidden");

        document.getElementById("quiz-container").classList.remove("hidden");
        restartBtn.classList.add("hidden");
        independentBtn.classList.add("hidden");

        loadQuestion();
    });

    loadQuestion();

    // ================= SLIDER FINAL =================

    const slides = document.querySelector("#final-slider .slides");
    const slideItems = document.querySelectorAll("#final-slider .slide");
    const prev = document.querySelector("#final-slider .prev");
    const next = document.querySelector("#final-slider .next");

    let slideIndex = 0;
    const totalSlides = slideItems.length;

    function showSlide(i) {
        if (!slides) return;
        if (i >= totalSlides) slideIndex = 0;
        if (i < 0) slideIndex = totalSlides - 1;
        slides.style.transform = `translateX(${-slideIndex * 100}%)`;
    }

    if (next && prev) {
        next.addEventListener("click", () => {
            slideIndex++;
            showSlide(slideIndex);
        });

        prev.addEventListener("click", () => {
            slideIndex--;
            showSlide(slideIndex);
        });
    }

    // ================= SLIDER LATERAL =================

    const independentSlider = document.getElementById("independent-slider");
    const slidesInd = independentSlider?.querySelector(".slides");
    const slideItemsInd = independentSlider?.querySelectorAll(".slide");
    const prevInd = independentSlider?.querySelector(".prev");
    const nextInd = independentSlider?.querySelector(".next");
    const music = document.getElementById("slider-music");

    let slideIndexInd = 0;
    const totalSlidesInd = slideItemsInd?.length || 0;

    function showSlideInd(i) {
        if (!slidesInd) return;
        if (i >= totalSlidesInd) slideIndexInd = 0;
        if (i < 0) slideIndexInd = totalSlidesInd - 1;
        slidesInd.style.transform = `translateX(${-slideIndexInd * 100}%)`;
    }

    if (nextInd && prevInd) {
        nextInd.addEventListener("click", () => {
            slideIndexInd++;
            showSlideInd(slideIndexInd);
        });

        prevInd.addEventListener("click", () => {
            slideIndexInd--;
            showSlideInd(slideIndexInd);
        });
    }

    if (independentBtn) {
        independentBtn.addEventListener("click", async () => {
            independentSlider.classList.add("active");
            independentBtn.classList.add("hidden");
            showSlideInd(slideIndexInd);

            try {
                await music.play();
                music.pause();

                if (!music.duration || isNaN(music.duration)) {
                    await new Promise(resolve => {
                        music.addEventListener("loadedmetadata", resolve, { once: true });
                    });
                }

                music.currentTime = music.duration >= 30 ? 30 : 0;
                await music.play();

            } catch (err) {
                console.error("Error audio:", err);
            }
        });
    }

    // ================= SLIDER REWARD =================

    const rewardSlider = document.querySelector(".reward-slides");
    const rewardSlides = document.querySelectorAll(".reward-slide");
    const rewardPrev = document.querySelector(".reward-prev");
    const rewardNext = document.querySelector(".reward-next");

    let rewardIndex = 0;
    const totalRewardSlides = rewardSlides.length;

    function showRewardSlide(i) {
        if (!rewardSlider) return;
        if (i >= totalRewardSlides) rewardIndex = 0;
        if (i < 0) rewardIndex = totalRewardSlides - 1;
        rewardSlider.style.transform = `translateX(${-rewardIndex * 100}%)`;
    }

    if (rewardNext && rewardPrev) {
        rewardNext.addEventListener("click", () => {
            rewardIndex++;
            showRewardSlide(rewardIndex);
        });

        rewardPrev.addEventListener("click", () => {
            rewardIndex--;
            showRewardSlide(rewardIndex);
        });
    }

});