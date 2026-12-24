window.normalizeImageUrl = function (url) {
    if (!url) {
        return url;
    }

    var map = window.IMAGEHUES_URL_MAP || {};
    if (map[url]) {
        return map[url];
    }

    var localMatch = url.match(/(?:\.\/|\.\.\/)?unsplash_images\/(img\d+\.jpg)$/);
    if (localMatch) {
        return '/unsplash_images/' + localMatch[1];
    }

    if (url.charAt(0) !== '/' && url.indexOf('unsplash_images/') === 0) {
        return '/' + url;
    }

    return url;
};

window.imageUrlsMatch = function (a, b) {
    return window.normalizeImageUrl(a) === window.normalizeImageUrl(b);
};

var FAVOURITES_STORAGE_KEY = 'imageHueUrl';
var FAVOURITE_IMAGE_URL_PATTERN = /^\/unsplash_images\/img\d+\.jpg$/;
var CSS_COLOR_PATTERN = /^rgba?\(\d{1,3}, ?\d{1,3}, ?\d{1,3}(?:, ?[\d.]+)?\)$/;

window.isValidFavouriteImageUrl = function (url) {
    if (typeof url !== 'string' || !url) {
        return false;
    }
    return FAVOURITE_IMAGE_URL_PATTERN.test(window.normalizeImageUrl(url));
};

window.isValidCssColor = function (value) {
    return typeof value === 'string' && CSS_COLOR_PATTERN.test(value);
};

window.sanitizeFavouriteEntry = function (entry) {
    if (!entry || typeof entry !== 'object') {
        return null;
    }

    if (!window.isValidFavouriteImageUrl(entry.url)) {
        return null;
    }

    var colors = [entry.color1, entry.color2, entry.color3, entry.color4];
    for (var i = 0; i < colors.length; i++) {
        if (!window.isValidCssColor(colors[i])) {
            return null;
        }
    }

    return {
        url: window.normalizeImageUrl(entry.url),
        color1: entry.color1,
        color2: entry.color2,
        color3: entry.color3,
        color4: entry.color4,
    };
};

window.parseStoredFavourites = function () {
    var raw = localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) {
        return [];
    }

    var parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (error) {
        return [];
    }

    if (!Array.isArray(parsed)) {
        return [];
    }

    var sanitized = [];
    var seen = {};
    var changed = false;

    for (var i = 0; i < parsed.length; i++) {
        var entry = window.sanitizeFavouriteEntry(parsed[i]);
        if (!entry) {
            changed = true;
            continue;
        }
        if (seen[entry.url]) {
            changed = true;
            continue;
        }
        seen[entry.url] = true;
        sanitized.push(entry);
    }

    if (parsed.length !== sanitized.length) {
        changed = true;
    }

    if (changed) {
        try {
            localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(sanitized));
        } catch (storageError) {
            /* ignore quota errors */
        }
    }

    return sanitized;
};

window.setSwatchLabel = function (colorElement, text) {
    if (!colorElement || !colorElement.children || !colorElement.children[0]) {
        return;
    }

    var tooltip = colorElement.children[0];
    var span = tooltip.querySelector('span');
    if (!span) {
        span = document.createElement('span');
        tooltip.appendChild(span);
    }
    span.textContent = String(text);
};

(function () {
    var nav = document.getElementById('nav-items');
    if (!nav) return;

    var links = nav.getElementsByTagName('a');
    var path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';

    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (!href) continue;

        var linkPath = href.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
        if (path === linkPath) {
            links[i].classList.add('active');
        }
    }
})();
