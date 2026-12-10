const NAV_LINKS = [
    { page: "index", href: "index.html", label: "Главная" },
    { page: "devlog", href: "devlog.html", label: "Devlog" },
    { page: "projects", href: "projects.html", label: "Проекты" },
    { page: "testers", href: "testers.html", label: "Тестерам" },
    { page: "about", href: "about.html", label: "О себе" },
    { page: "contacts", href: "contacts.html", label: "Контакты" },
];

function renderNav() {
    const mount = document.getElementById("site-nav");
    if (!mount) return;

    const currentPage = document.body.dataset.page;

    const links = NAV_LINKS.map((link) => {
        const activeClass = link.page === currentPage ? " active" : "";
        return `<li><a href="${link.href}" class="${activeClass.trim()}">${link.label}</a></li>`;
    }).join("");

    mount.innerHTML = `
        <div id="nav-bar">
            <div class="nav-inner">
                <a href="index.html" class="brand">
                    <img src="images/logo.png" width="48" alt="Red Hands">
                </a>
                <ul id="nav-links">${links}</ul>
                <button id="menu-toggle" aria-label="Открыть меню" aria-expanded="false">
                    <img src="images/menu-button.png" alt="">
                </button>
            </div>
        </div>
    `;

    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    toggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    syncNavHeight();
    window.addEventListener("resize", syncNavHeight);
}

function syncNavHeight() {
    const navBar = document.getElementById("nav-bar");
    if (!navBar) return;
    document.body.style.paddingTop = `${navBar.offsetHeight}px`;
}

document.addEventListener("DOMContentLoaded", renderNav);
