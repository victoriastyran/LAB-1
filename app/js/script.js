// app/js/script.js

// --- Глобальний лог для підтвердження запуску ---
function showGreeting() {
    console.log('Скрипт з Лабораторної роботи успішно мінімізовано та запущено!');
}
showGreeting();

// --- ЛР №5: ФУНКЦІЯ AJAX (з покращеним логуванням помилок) ---

async function fetchData() {
    try {
        const response = await fetch('data/data.json'); 
        
        if (!response.ok) {
            // Помилка 404 або інший HTTP-статус
            throw new Error(`HTTP error! Status: ${response.status}. Перевірте шлях до data.json.`);
        }
        
        return await response.json(); 
    } catch (error) {
        // Помилка мережі (наприклад, CORS або відсутність файлу)
        console.error("Помилка завантаження даних (Fetch API):", error.message);
        return null; // Повертаємо null, щоб логіка в runLogic могла продовжити роботу
    }
}

// --- ЛР №4/5: ФУНКЦІЇ DOM-МАНІПУЛЯЦІЙ ТА ГЕНЕРАЦІЇ ---

function displayPersonalData(data) {
    // ЛР №5: Підстановка повного імені (Завдання 1, ЛР 4)
    const nameH1 = document.querySelector('h1.display-4');
    if (nameH1) nameH1.textContent = `${data.firstName} ${data.lastName}`;
    
    // Інші дані
    const titleP = document.querySelector('p.h5');
    if (titleP) titleP.textContent = data.title;
    
    const phoneEl = document.getElementById('person-phone');
    if (phoneEl) phoneEl.textContent = data.phone;
    
    const emailEl = document.getElementById('person-email');
    if (emailEl) emailEl.textContent = data.email;
    
    const addressEl = document.getElementById('person-address');
    if (addressEl) addressEl.textContent = data.address;

    const aboutMeElement = document.getElementById('about-me-content');
    if (aboutMeElement) aboutMeElement.textContent = data.aboutMe;
}

// ЛР №4/5: Генерація прогрес-барів (Skills, Hobbies)
function generateProgressBars(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ''; 

    let html = items.map(item => `
        <div class="mb-3">
            <p class="small mb-1">${item.name}</p>
            <div class="progress" style="height: 8px;">
                <div class="progress-bar bg-danger" role="progressbar" style="width: ${item.level}%;" 
                     aria-valuenow="${item.level}" aria-valuemin="0" aria-valuemax="100">
                </div>
            </div>
        </div>
    `).join('');
    container.innerHTML = html;
}

// ЛР №4/5: Генерація мовних навичок
function generateLanguageSkills(languages) {
    const container = document.getElementById('languages-container');
    if (!container) return;

    container.innerHTML = ''; 

    let html = languages.map(lang => `
        <div class="language-skill">
            <div class="progress-circle">
                ${lang.level}%
            </div>
            <p class="lang-name text-muted">${lang.name}</p>
        </div>
    `).join('');
    container.innerHTML = html;
}

// ЛР №4/5: Генерація досвіду роботи (Завдання 3, ЛР 4)
function generateJobExperienceHTML(jobs) {
    const container = document.getElementById('job-experience-container');
    if (!container) return;

    container.innerHTML = ''; 

    let html = jobs.map(job => `
        <div class="job-entry">
            <h5 class="text-secondary">${job.title}</h5>
            <p class="text-danger mb-1">${job.period}</p>
            <p class="job-description">${job.description}</p>
        </div>
    `).join('');
    container.innerHTML = html;
}

// ЛР №4: Налаштування обробників подій (Завдання 2, ЛР 4)
function setupCustomCollapseToggles() {
    const toggles = document.querySelectorAll('.toggle-icon');

    toggles.forEach(toggle => {
        const targetId = toggle.getAttribute('data-bs-target')?.substring(1); 
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            // Ініціалізація стану: якщо елемент не має 'show', додаємо 'collapsed'
            if (!targetElement.classList.contains('show')) {
                 toggle.classList.add('collapsed'); 
            }

            toggle.addEventListener('click', () => {
                // Перемикає видимість (ЛР 4, Завдання 2)
                targetElement.classList.toggle('show');
                // Змінює орієнтацію стрілки (ЛР 4, Завдання 2)
                toggle.classList.toggle('collapsed'); 
            });
        }
    });
}

// ГАРАНТОВАНЕ ВИКОНАННЯ ЛОГІКИ: 
function runLogic() {
    
    // Запускаємо AJAX-запит
    fetchData()
        .then(data => {
            if (data) {
                // ЛР №5: Заміна усіх захардкоджених значень
                displayPersonalData(data.personal);
                generateProgressBars(data.skills, 'skills-container');
                generateProgressBars(data.hobbies, 'hobbies-container');
                generateLanguageSkills(data.languages);
                generateJobExperienceHTML(data.jobs);
            } else {
                // Службове повідомлення у разі помилки (ЛР 5)
                console.warn("Дані не завантажено. Відображено статичний контент.");
            }
            // ЛР №4: Обробники подій запускаємо в будь-якому випадку
            setupCustomCollapseToggles();
        })
        .catch(error => {
            console.error("Критична помилка виконання:", error);
            setupCustomCollapseToggles(); 
        });
}

// --- ГАРАНТОВАНИЙ ЗАПУСК ---
// ВИДАЛЯЄМО document.addEventListener('DOMContentLoaded', runLogic);
// Замість цього викликаємо функцію runLogic() напряму.
runLogic();