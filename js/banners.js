const QUICK_NEWS = [
    {
        title: "Стать тестером",
        linkText: "Присоединиться →",
        href: "testers.html",
        icon: "images/nav_bar/icons2.png",
    },
    {
        title: "Новый вектор сайта",
        linkText: "Читать в devlog →",
        href: "devlog.html",
        icon: "images/nav_bar/icons3.png",
    },
];

function renderNewsBanners() {
    const mount = document.getElementById("news-banners");
    if (!mount) return;

    mount.innerHTML = QUICK_NEWS.map((item) => `
        <a class="news-banner" href="${item.href}">
            <div class="news-banner-text">
                <p class="news-banner-title">${item.title}</p>
                <p class="news-banner-link">${item.linkText}</p>
            </div>
            <img src="${item.icon}" alt="" class="news-banner-icon">
        </a>
    `).join("");
}

document.addEventListener("DOMContentLoaded", renderNewsBanners);
