// Capture the site base URL from this script's own location so links work
// correctly both on localhost and on GitHub Pages (/GetTheMathsInThineHead/).
const _NAV_BASE = (() => {
    const s = document.currentScript;
    return s ? new URL('.', s.src).href.replace(/\/$/, '') : '';
})();

const NAV_PAGES = [
    { label: 'Home',             path: '/' },
    { label: 'Radians Practice', path: '/radians/' }
];

document.addEventListener('DOMContentLoaded', function () {
    const toolbar = document.querySelector('.toolbar');
    if (!toolbar) return;

    const basePath = new URL(_NAV_BASE + '/').pathname; // e.g. "/" or "/GetTheMathsInThineHead/"
    const curPath  = window.location.pathname;

    function isActive(path) {
        if (path === '/') {
            return curPath === basePath || curPath === basePath + 'index.html';
        }
        const full = (basePath.replace(/\/$/, '') + path).replace(/\/+/g, '/');
        return curPath.startsWith(full.replace(/\/$/, ''));
    }

    toolbar.innerHTML =
        `<a class="site-title" href="${_NAV_BASE}/">GTMITH</a>` +
        `<nav class="nav-links">` +
        NAV_PAGES.map(p =>
            `<a href="${_NAV_BASE}${p.path}" class="nav-link${isActive(p.path) ? ' active' : ''}">${p.label}</a>`
        ).join('') +
        `</nav>`;
});
