// Формат записи игры. Когда появится VPS, этот массив заменится на запрос к API той же формы.
const TEST_GAMES = [
    {
        id: "bunny-farm",
        title: "Bunny Farm",
        status: "open", // open | soon | closed
        platform: "itch.io",
        genre: "Ферма",
        description: "Попробуйте поиграть в первую тестовую игру. Посмотрим что из этого выйдет...",
        embed: `<iframe frameborder="0" src="https://itch.io/embed/5554230?bg_color=141013&fg_color=ffffff&link_color=df3e23&border_color=141013" width="552" height="167"><a href="https://red-hands-studio.itch.io/bunny-farm">Bunny Farm by Red Hands</a></iframe>`,
    },
];

const TAB_DEFS = [
    { id: "manual", label: "Мануал" },
    { id: "games", label: "Игры" },
    { id: "archive", label: "Архив" },
];

function renderGameCard(game) {
    const actionHtml = game.embed
        ? `<div class="game-embed">${game.embed}</div>`
        : `<p><a href="${game.link}">${game.linkLabel}</a></p>`;

    return `
        <div class="card game-card">
            <h2>${game.title}</h2>
            <p class="game-meta">${game.platform} &middot; ${game.genre}</p>
            <p>${game.description}</p>
            ${actionHtml}
        </div>
    `;
}

function renderTesters() {
    const tabsMount = document.getElementById("test-tabs");
    const panelMount = document.getElementById("test-panel");
    if (!tabsMount || !panelMount) return;

    let activeTab = TAB_DEFS[0].id;

    function renderPanel() {
        if (activeTab === "manual") {
            panelMount.innerHTML = `
                <div class="card">
                    <h2>Мануал для тестеров</h2>
                    <p>Привет! Спасибо, что тестируете мою игру. Прочитайте это один раз — это общие правила к тому, как вообще тестировать игры.</p>
                    <p><strong>Мне важно, чтобы вы прочитали этот документ до конца!</strong></p>
                </div>

                <div class="card">
                    <h2>Как играть</h2>
                    <ul>
                        <li>Я специально не объясняю правила, т.к. хочу увидеть, поймёте ли вы всё без меня.</li>
                        <li>Поиграйте 15–20 минут (или больше, если сами захотите).</li>
                        <li>Если захочется, зайдите на следующий день хотя бы на 5 минут и можете прислать ещё один отчёт (не заставляйте себя, если не хочется заходить в игру повторно).</li>
                    </ul>
                </div>

                <div class="card">
                    <h2>Важно во время игры</h2>
                    <p>Что-то непонятно, бесит, нравится или сломалось? <strong>Сразу нажмите F2</strong> и напишите пару слов. Это важная часть — самые ценные данные я получу, если вы будете записывать свои впечатления в моменте.</p>
                </div>

                <div class="card">
                    <h2>Это не баги</h2>
                    <ul>
                        <li>Реклама пока ненастоящая (заглушка).</li>
                        <li>Сохранения в облако нет (не считая сохранения прогресса на itch.io).</li>
                    </ul>
                </div>

                <div class="card">
                    <h2>Критика</h2>
                    <p>Не бойтесь критиковать мою игру, попытайтесь дистанцироваться от мысли, что я её создал, чтобы я мог получить честный отклик.</p>
                    <p>Но также советую воздержаться от слишком эмоционального отклика — вроде мата и других оскорблений в отчёте.</p>
                </div>

                <div class="card">
                    <h2>Когда закончите</h2>
                    <ol>
                        <li>Откройте настройки и нажмите «Оставить отчёт» (в игре — "Leave feedback").</li>
                        <li>Заполните форму и отправьте её — это и будет финальным отчётом об игре (метрики и записи во время игры передадутся мне автоматически вместе с отчётом).</li>
                        <li>Если возникают проблемы, форма не отправляется или что-то ещё — можете заполнить форму вручную и отправить мне сырые данные о метриках, нажав на кнопку под формой (в игре — "Copy metrics").</li>
                    </ol>
                </div>

                <div class="card">
                    <h2>Пара вопросов</h2>
                    <p class="game-meta">Можете ориентироваться на них, если не знаете, что конкретно писать в ощущениях об игре.</p>
                    <ol>
                        <li>В первые 1–2 минуты было понятно, что делать?</li>
                        <li>Когда стало скучно или непонятно, что дальше? Что было перед этим?</li>
                        <li>Новое по ходу игры радовало, или это просто росли цифры?</li>
                        <li>Мешал ли интерфейс: что-то перекрывало, было не видно, непонятно куда жать?</li>
                        <li>Самый приятный и самый раздражающий момент?</li>
                        <li>Запустите ещё раз просто так? Почему?</li>
                        <li>Были баги или вылеты? Что вы делали перед этим?</li>
                        <li>Если играли с телефона: удобно ли управлять, лагало ли?</li>
                    </ol>
                </div>

                <div class="card">
                    <h2>Спасибо, что прочитали до конца!</h2>
                    <p>Приятной игры, тестер!</p>
                </div>
            `;
            return;
        }

        const status = activeTab === "archive" ? "closed" : "open";
        const games = TEST_GAMES.filter((game) => game.status === status);
        panelMount.innerHTML = games.length
            ? games.map(renderGameCard).join("")
            : `<p class="lede">Пока здесь пусто.</p>`;
    }

    function renderTabs() {
        tabsMount.innerHTML = TAB_DEFS.map((tab) => `
            <button class="tab-button${tab.id === activeTab ? " active" : ""}" data-tab="${tab.id}">
                ${tab.label}
            </button>
        `).join("");

        tabsMount.querySelectorAll(".tab-button").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeTab = btn.dataset.tab;
                renderTabs();
                renderPanel();
            });
        });
    }

    renderTabs();
    renderPanel();
}

document.addEventListener("DOMContentLoaded", renderTesters);
