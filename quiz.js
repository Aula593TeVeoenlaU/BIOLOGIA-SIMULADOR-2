// ==========================
// SIMULADOR DE INGRESO
// ==========================

// ===== NUEVAS PREGUNTAS DE BIOLOGÍA (EVOLUCIÓN Y TAXONOMÍA) =====
const questions = [
    { 
        id: 1, 
        block: 'BIOLOGÍA', 
        text: 'La teoría de Darwin explica la diversidad biológica como resultado de:', 
        options: [
            'a) Cambios dirigidos por las necesidades del individuo.', 
            'b) Mutaciones inducidas por el ambiente.', 
            'c) La selección natural que actúa sobre la variabilidad heredable de las poblaciones.', 
            'd) La herencia de los caracteres adquiridos.'
        ], 
        answer: 'c' 
    },
    { 
        id: 2, 
        block: 'BIOLOGÍA', 
        text: '¿Cuál fue la principal evidencia que llevó a Darwin a proponer la selección natural?', 
        options: [
            'a) La presencia de fósiles en las capas geológicas.', 
            'b) Las variaciones entre especies similares observadas en las Islas Galápagos.', 
            'c) El descubrimiento de mutaciones genéticas.', 
            'd) Los experimentos de reproducción artificial en plantas.'
        ], 
        answer: 'b' 
    },
    { 
        id: 3, 
        block: 'BIOLOGÍA', 
        text: 'En el darwinismo, el término “lucha por la existencia” se refiere a:', 
        options: [
            'a) Conflictos directos entre organismos de diferentes especies.', 
            'b) La lucha física entre depredadores y presas.', 
            'c) El esfuerzo de los organismos por adaptarse conscientemente.', 
            'd) La competencia por recursos limitados que determina la supervivencia de los más aptos.'
        ], 
        answer: 'd' 
    },
    { 
        id: 4, 
        block: 'BIOLOGÍA', 
        text: 'Cuando una mutación genética otorga ventaja a un organismo en su ambiente, y dicha característica se transmite a su descendencia, el proceso involucrado es:', 
        options: [
            'a) Adaptación fisiológica.', 
            'b) Selección natural.', 
            'c) Herencia de caracteres adquiridos.', 
            'd) Reproducción diferencial.'
        ], 
        answer: 'b' 
    },
    { 
        id: 5, 
        block: 'BIOLOGÍA', 
        text: 'Una especie de mariposa presenta variaciones de color: claras y oscuras. Si en un ambiente contaminado sobreviven más las oscuras, se trata de una selección:', 
        options: [
            'a) Direccional.', 
            'b) Estabilizadora.', 
            'c) Disruptiva.', 
            'd) Artificial.'
        ], 
        answer: 'a' 
    },
    { 
        id: 6, 
        block: 'BIOLOGÍA', 
        text: 'La selección estabilizadora es aquella que:', 
        options: [
            'a) Favorece los fenotipos extremos.', 
            'b) Disminuye la variabilidad genética al azar.', 
            'c) Favorece una mutación puntual.', 
            'd) Favorece los fenotipos intermedios y elimina los extremos.'
        ], 
        answer: 'd' 
    },
    { 
        id: 7, 
        block: 'BIOLOGÍA', 
        text: '¿Cuál de las siguientes constituye una evidencia embriológica de la evolución?', 
        options: [
            'a) Las semejanzas en las fases de desarrollo de vertebrados distintos.', 
            'b) La existencia de estructuras vestigiales.', 
            'c) La formación de fósiles marinos.', 
            'd) La comparación del ADN mitocondrial.'
        ], 
        answer: 'a' 
    },
    { 
        id: 8, 
        block: 'BIOLOGÍA', 
        text: 'Las semejanzas entre las alas de un murciélago y las de una ballena, aunque con funciones diferentes, son ejemplos de:', 
        options: [
            'a) Convergencia evolutiva.', 
            'b) Órganos homólogos.', 
            'c) Órganos análogos.', 
            'd) Deriva genética.'
        ], 
        answer: 'b' 
    },
    { 
        id: 9, 
        block: 'BIOLOGÍA', 
        text: 'En la evolución humana, el aumento del volumen craneal se asocia directamente con:', 
        options: [
            'a) El desarrollo de herramientas y lenguaje.', 
            'b) La pérdida de pelo corporal.', 
            'c) La vida arborícola.', 
            'd) El desplazamiento cuadrúpedo.'
        ], 
        answer: 'a' 
    },
    { 
        id: 10, 
        block: 'BIOLOGÍA', 
        text: 'El Homo erectus representó un avance evolutivo importante porque:', 
        options: [
            'a) Fue el primero en desarrollar agricultura.', 
            'b) Fue el primero en enterrar a sus muertos.', 
            'c) Dominó el fuego y amplió su distribución geográfica.', 
            'd) Desarrolló el lenguaje simbólico.'
        ], 
        answer: 'c' 
    },
    { 
        id: 11, 
        block: 'BIOLOGÍA', 
        text: 'En la escala evolutiva, el Homo neanderthalensis se caracteriza por:', 
        options: [
            'a) Haber coexistido con el Homo sapiens.', 
            'b) Ser antepasado directo de los primates actuales.', 
            'c) Tener una capacidad craneal menor que el Homo erectus.', 
            'd) Ser exclusivamente vegetariano.'
        ], 
        answer: 'a' 
    },
    { 
        id: 12, 
        block: 'BIOLOGÍA', 
        text: 'Según la clasificación biológica moderna, el sistema de tres dominios se basa principalmente en:', 
        options: [
            'a) El tipo de reproducción y nutrición.', 
            'b) Diferencias en la secuencia del ARN ribosomal.', 
            'c) El tipo de hábitat de los organismos.', 
            'd) La morfología de las células.'
        ], 
        answer: 'b' 
    },
    { 
        id: 13, 
        block: 'BIOLOGÍA', 
        text: 'Archaea se distinguen de las bacterias porque:', 
        options: [
            'a) Poseen núcleo definido.', 
            'b) No tienen ADN.', 
            'c) Son exclusivamente fotosintéticos.', 
            'd) Tienen membranas con lípidos únicos y secuencias génicas similares a las eucariotas.'
        ], 
        answer: 'd' 
    },
    { 
        id: 14, 
        block: 'BIOLOGÍA', 
        text: 'Los organismos eucariotas comparten la característica de:', 
        options: [
            'a) Tener ADN circular.', 
            'b) Carecer de orgánulos membranosos.', 
            'c) Presentar núcleo y organelos delimitados por membranas.', 
            'd) Ser siempre pluricelulares.'
        ], 
        answer: 'c' 
    },
    { 
        id: 15, 
        block: 'BIOLOGÍA', 
        text: 'El reino Protista agrupa organismos que:', 
        options: [
            'a) Tienen nutrición exclusivamente autótrofa.', 
            'b) Son procariotas sin núcleo verdadero.', 
            'c) Carecen de mitocondrias.', 
            'd) No encajan plenamente en los reinos animal, vegetal o fungi.'
        ], 
        answer: 'd' 
    },
    { 
        id: 16, 
        block: 'BIOLOGÍA', 
        text: 'Los hongos desempeñan un papel ecológico esencial porque:', 
        options: [
            'a) Descomponen materia orgánica y reciclan nutrientes.', 
            'b) Transforman la energía solar en materia orgánica.', 
            'c) Son productores primarios en ecosistemas acuáticos.', 
            'd) Regulan la temperatura ambiental.'
        ], 
        answer: 'a' 
    },
    { 
        id: 17, 
        block: 'BIOLOGÍA', 
        text: 'En la jerarquía taxonómica, el género agrupa:', 
        options: [
            'a) Organismos que pueden reproducirse entre sí y tener descendencia fértil.', 
            'b) Especies emparentadas con características morfológicas y genéticas comunes.', 
            'c) Diversos órdenes de una misma familia.', 
            'd) Conjuntos de clases relacionadas.'
        ], 
        answer: 'b' 
    },
    { 
        id: 18, 
        block: 'BIOLOGÍA', 
        text: 'El nombre científico de un organismo está formado por dos palabras latinas que representan:', 
        options: [
            'a) Género y especie.', 
            'b) Orden y familia.', 
            'c) Clase y filo.', 
            'd) Reino y género.'
        ], 
        answer: 'a' 
    },
    { 
        id: 19, 
        block: 'BIOLOGÍA', 
        text: 'La diversidad ecológica se refiere a:', 
        options: [
            'a) El número de individuos de una población.', 
            'b) La variación genética dentro de una especie.', 
            'c) La variedad de ecosistemas, comunidades y especies en una región.', 
            'd) La cantidad de recursos energéticos en un hábitat.'
        ], 
        answer: 'c' 
    },
    { 
        id: 20, 
        block: 'BIOLOGÍA', 
        text: 'Durante un estudio de evolución molecular, se compararon las secuencias del gen que codifica el citocromo c. Se observó que la diferencia entre humanos y chimpancés es mínima, pero muy grande con levaduras. ¿Qué conclusión es correcta?', 
        options: [
            'a) Los cambios en el citocromo c son independientes del tiempo evolutivo.', 
            'b) Las diferencias se deben únicamente a la adaptación ambiental.', 
            'c) La levadura evolucionó a partir de los primates modernos.', 
            'd) La similitud genética indica un ancestro común más reciente entre humanos y chimpancés.'
        ], 
        answer: 'd' 
    }
];

// Variables globales
let currentQuestionIndex = 0;
let timerInterval;
const totalTime = 20 * 60; // 20 minutos
let timeRemaining = totalTime;
let userAnswers = {};
let flaggedQuestions = new Set();
let isQuizSubmitted = false;
let isQuizActive = false;

// **FUNCIÓN startQuiz**
function startQuiz() {
    const email = window.currentUser ? window.currentUser.email : null;
    if (!email) {
        alert("Error: No se ha podido identificar al usuario. Por favor, inicie sesión de nuevo.");
        return;
    }

    // Verificar intentos antes de empezar
    const isAdmin = email === "sebastian.neto@593teveoenlau.ec";
    let attempts = localStorage.getItem(`attempts_${email}`) || 0;
    
    if (!isAdmin && attempts >= 2) {
      alert("Ya alcanzaste el límite de 2 intentos. Se cerrará tu sesión.");
      logoutAndReload(); 
      return;
    }

    if (typeof registerAttempt === 'function') {
        registerAttempt();
    } else {
        console.error("La función registerAttempt no está definida.");
        return;
    }

    isQuizActive = true;
    currentQuestionIndex = 0;
    timeRemaining = totalTime;
    userAnswers = {};
    flaggedQuestions.clear();
    isQuizSubmitted = false;
    document.getElementById('intro-page-container').style.display = 'none';
    document.getElementById('quiz-page').style.display = 'flex';
    renderQuiz();
    startTimer();
    saveProgress();
}

function renderQuiz() {
    renderNavigation();
    renderQuestion(currentQuestionIndex);
    if (window.MathJax) {
        window.MathJax.typeset();
    }
}

// ================================================================
// ===== FUNCIÓN renderNavigation() =====
// ================================================================
function renderNavigation() {
    const navContainer = document.getElementById('biology-nav-buttons');
    if (!navContainer) {
        console.error("Error: No se encontró el div 'biology-nav-buttons'. Asegúrate de actualizar tu index.html.");
        return;
    }
    navContainer.innerHTML = '';

    // Limpieza preventiva
    if (document.getElementById('math-nav-buttons')) document.getElementById('math-nav-buttons').innerHTML = '';
    if (document.getElementById('spatial-nav-buttons')) document.getElementById('spatial-nav-buttons').innerHTML = '';
    if (document.getElementById('verbal-nav-buttons')) document.getElementById('verbal-nav-buttons').innerHTML = '';

    questions.forEach((q, index) => {
        const button = document.createElement('button');
        button.textContent = q.id;
        button.onclick = () => {
            renderQuestion(index);
            saveProgress(); 
        };
        
        if (userAnswers[q.id]) button.classList.add('answered');
        if (flaggedQuestions.has(q.id)) button.classList.add('flagged');
        if (index === currentQuestionIndex) button.classList.add('active');
        
        navContainer.appendChild(button);
    });
}

// ================================================================
// ===== FUNCIÓN renderQuestion() =====
// ================================================================
function renderQuestion(index) {
    currentQuestionIndex = index;
    const container = document.getElementById('question-container');
    container.innerHTML = '';
    const q = questions[index];
    document.getElementById('section-title').textContent = q.block;
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question active';

    // 1. Añadir Texto 1
    let html = `<h3>Pregunta ${q.id}.</h3><p>${q.text}</p>`;

    // 2. Añadir Imagen 1 (si existe)
    if (q.image) {
        const style = q.imageStyle || '';
        html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
    }

    // 3. Añadir Texto 2 (si existe)
    if (q.textAfterImage) {
        html += `<p>${q.textAfterImage}</p>`;
    }
    
    // 4. Añadir Imagen 2 (la de opciones visuales, si existe)
    if (q.imageOptions) {
        const style = q.imageOptionsStyle || '';
        html += `<div class="image-container"><img src="${q.imageOptions}" alt="Opciones visuales para ${q.id}" style="${style}"></div>`;
    }

    // 5. Renderizar las opciones
    html += '<div class="options">';

    // Caso A: Opciones con imágenes
    if (q.optionImages) {
        const containerClass = 'image-options-container'; 
        html += `<div class="${containerClass}">`;
        q.options.forEach((option, i) => {
            const optionValue = String.fromCharCode(97 + i); // a, b, c, d
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label class="image-option-label">
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    <span>${option}</span>
                    <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                </label>
            `;
        });
        html += `</div>`;
    } 
    // Caso B: Opciones de texto normales
    else {
        q.options.forEach((option, i) => {
            const optionValue = option.charAt(0).toLowerCase();
            const checked = userAnswers[q.id] === optionValue ? 'checked' : '';
            html += `
                <label>
                    <input type="radio" name="q${q.id}" value="${optionValue}" ${checked} onclick="handleOptionClick(${q.id}, this)">
                    ${option}
                </label>
            `;
        });
    }
    html += '</div>'; 
    
    questionDiv.innerHTML = html;
    container.appendChild(questionDiv);
    
    if (window.MathJax) {
        window.MathJax.typesetPromise([questionDiv]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }

    updateNavigationButtons();
}

function handleOptionClick(questionId, element) {
    userAnswers[questionId] = element.value;
    saveProgress(); 
    renderNavigation();
}

function updateNavigationButtons() {
    document.getElementById('next-btn').style.display = currentQuestionIndex === questions.length - 1 ? 'none' : 'block';
    document.getElementById('prev-btn').style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    const flagBtn = document.getElementById('flag-btn');
    if (flaggedQuestions.has(questions[currentQuestionIndex].id)) {
        flagBtn.style.backgroundColor = '#ffc107';
    } else {
        flagBtn.style.backgroundColor = '#6c757d';
    }
    renderNavigation();
}

function toggleFlaggedQuestion() {
    const currentId = questions[currentQuestionIndex].id;
    if (flaggedQuestions.has(currentId)) {
        flaggedQuestions.delete(currentId);
    } else {
        flaggedQuestions.add(currentId);
    }
    saveProgress();
    updateNavigationButtons();
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        renderQuestion(currentQuestionIndex + 1);
        saveProgress();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        renderQuestion(currentQuestionIndex - 1);
        saveProgress();
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }
        timeRemaining--;
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (timeRemaining % 5 === 0) {
            saveProgress();
        }
    }, 1000);
}

function submitQuiz() {
    if (isQuizSubmitted) return; 
    clearInterval(timerInterval);
    isQuizSubmitted = true;
    isQuizActive = false; 
    localStorage.removeItem("quizState"); 
    
    document.getElementById('quiz-page').style.display = 'none';
    document.getElementById('results-page').style.display = 'flex';
    displayResultsPage();
}

function calculateResults() {
    let correctAnswers = 0;
    questions.forEach(q => {
        if (userAnswers[q.id] === q.answer) {
            correctAnswers++;
        }
    });
    return { correctAnswers, totalQuestions: questions.length };
}

function displayResultsPage() {
    const existingAdjustedScore = document.querySelector('.adjusted-score-display');
    if (existingAdjustedScore) {
        existingAdjustedScore.remove();
    }
    const results = calculateResults();
    const resultsScoreEl = document.querySelector('.results-score');
    resultsScoreEl.textContent = `Aciertos: ${results.correctAnswers} / ${results.totalQuestions} (${(results.correctAnswers / results.totalQuestions * 100).toFixed(1)}%)`;
    const baseScore = 425;
    const variableScore = 575;
    const pointsPerAnswer = variableScore / results.totalQuestions;
    const finalScore = Math.round(baseScore + (results.correctAnswers * pointsPerAnswer));
    const adjustedScoreEl = document.createElement('p');
    adjustedScoreEl.className = 'results-score adjusted-score-display';
    adjustedScoreEl.style.marginTop = '15px';
    adjustedScoreEl.style.fontSize = '2.8em';
    adjustedScoreEl.innerHTML = `Puntuación Final: <strong style="color: var(--accent-color);">${finalScore} / 1000</strong>`;
    resultsScoreEl.parentNode.insertBefore(adjustedScoreEl, resultsScoreEl.nextSibling);
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = '';
    questions.forEach(q => {
        const userAnswer = userAnswers[q.id];
        const isCorrect = userAnswer === q.answer;
        const block = document.createElement('div');
        block.className = 'results-question-block';
        
        let html = `<h4>Pregunta ${q.id}. ${q.block}</h4><p>${q.text}</p>`;
        
        // Imagen 1
        if (q.image) {
            const style = q.imageStyle || '';
            html += `<div class="image-container"><img src="${q.image}" alt="Imagen para el ejercicio ${q.id}" style="${style}"></div>`;
        }
        // Texto 2
        if (q.textAfterImage) {
            html += `<p>${q.textAfterImage}</p>`;
        }
        // Imagen 2
        if (q.imageOptions) {
            const style = q.imageOptionsStyle || '';
            html += `<div class="image-container"><img src="${q.imageOptions}" alt="Opciones visuales para ${q.id}" style="${style}"></div>`;
        }

        html += '<div class="options">';
        if (q.optionImages) {
            const containerClass = 'image-options-container';
            html += `<div class="${containerClass}">`;
            q.options.forEach((option, i) => {
                const optionValue = String.fromCharCode(97 + i);
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = 'image-option-label';
                if (isSelected && isCorrect) labelClass += ' correct';
                else if (isSelected && !isCorrect) labelClass += ' incorrect';
                else if (isTheCorrectAnswer) labelClass += ' correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        <span>${option}</span>
                        <img src="${q.optionImages[i]}" alt="Opción ${optionValue}">
                    </label>`;
            });
            html += `</div>`;
        } else {
            q.options.forEach((option, i) => {
                const optionValue = option.charAt(0).toLowerCase();
                const isSelected = userAnswer === optionValue;
                const isTheCorrectAnswer = q.answer === optionValue;
                let labelClass = '';
                if (isSelected && isCorrect) labelClass = 'correct';
                else if (isSelected && !isCorrect) labelClass = 'incorrect';
                else if (isTheCorrectAnswer) labelClass = 'correct';
                html += `
                    <label class="${labelClass}">
                        <input type="radio" name="results_q${q.id}" value="${optionValue}" ${isSelected ? 'checked' : ''} disabled>
                        ${option}
                    </label>`;
            });
        }
        html += '</div>';
        if (!isCorrect) {
            html += `<p style="color: red; margin-top: 10px;">Tu respuesta: ${userAnswer ? userAnswer.toUpperCase() : 'Ninguna'}. Respuesta correcta: <strong>${q.answer.toUpperCase()}</strong></p>`;
        } else {
            html += `<p style="color: green; margin-top: 10px;">¡Respuesta correcta!</p>`;
        }
        block.innerHTML = html;
        resultsContent.appendChild(block);
    });

    if (window.MathJax) {
        window.MathJax.typesetPromise([resultsContent]).catch(function (err) {
            console.log('MathJax error: ' + err.message);
        });
    }
}

function saveProgress() {
    if (!isQuizActive || isQuizSubmitted) return;
    const state = {
        currentQuestionIndex,
        userAnswers,
        timeRemaining,
        flaggedQuestions: Array.from(flaggedQuestions)
    };
    localStorage.setItem("quizState", JSON.stringify(state));
}

function restoreProgress() {
    const savedState = localStorage.getItem("quizState");
    if (savedState) {
        const saved = JSON.parse(savedState);
        isQuizActive = true; 
        document.getElementById('intro-page-container').style.display = 'none';
        document.getElementById('quiz-page').style.display = 'flex';
        currentQuestionIndex = saved.currentQuestionIndex || 0;
        userAnswers = saved.userAnswers || {};
        timeRemaining = saved.timeRemaining || totalTime;
        flaggedQuestions = new Set(saved.flaggedQuestions || []);
        renderQuiz();
        startTimer();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    auth.onAuthStateChanged(user => {
        if (user) {
            window.currentUser = user; 
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-container').style.display = 'block';

            if (localStorage.getItem("quizState")) {
                restoreProgress();
            } else {
                document.getElementById('intro-page-container').style.display = 'flex';
                document.getElementById('quiz-page').style.display = 'none';
                document.getElementById('results-page').style.display = 'none';
            }
        } else {
            window.currentUser = null;
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('app-container').style.display = 'none';
        }
    });
});

window.addEventListener("beforeunload", (e) => {
    if (isQuizActive && !isQuizSubmitted) {
        const confirmationMessage = '¡Atención! Si cierras o recargas la pestaña, tu intento se enviará automáticamente. ¿Estás seguro?';
        e.returnValue = confirmationMessage; 
        return confirmationMessage;
    }
});

window.addEventListener("pagehide", () => {
    if (isQuizActive && !isQuizSubmitted) {
        saveProgress();
    }
});
