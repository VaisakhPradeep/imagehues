let imagesPerLoad = 20;
let totalImageSets = 5;
let imageContainer = document.querySelector(".image-container");
let loader = document.querySelector(".loader");
let imagesSetsLoaded = 0;
let flag = true;
let favouriteImages = [];

function getStoredFavourites() {
    return window.parseStoredFavourites();
}

function updateEmptyState() {
    const emptyPage = document.getElementById("empty-favourites-page");
    if (!emptyPage) {
        return;
    }

    emptyPage.style.display = favouriteImages.length === 0 ? "block" : "none";
}

function loadImages() {
    favouriteImages = getStoredFavourites();
    for (let i = 0; i < favouriteImages.length; i++) {
        createImage(i, favouriteImages[i]);
    }
    updateEmptyState();
};

loadImages();

function createImage(index, imageProperties) {
    if (!window.sanitizeFavouriteEntry(imageProperties)) {
        return;
    }

    let item = document.createElement('div');
    item.className = 'item' + imagesSetsLoaded + '' + index + ' item group relative m-0 w-auto animate-slide-up rounded-[18px] bg-surface p-2.5 shadow-card';

    let img = document.createElement('img');
    img.alt = 'Saved photo color palette';
    img.width = 400;
    img.height = 300;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.className = 'w-full rounded-[6px]';
    img.src = imageProperties.url;
    img.setAttribute('crossorigin', 'anonymous');

    item.appendChild(img);
    item.appendChild(
        window.createColorPanelElement({ className: 'color-panel' + index })
    );
    item.appendChild(window.createFavouritesRemoveButton());
    imageContainer.appendChild(item);

    const color1 = item.children[0].nextElementSibling.children[0];
    const color2 = item.children[0].nextElementSibling.children[1];
    const color3 = item.children[0].nextElementSibling.children[2];
    const color4 = item.children[0].nextElementSibling.children[3];


    color1.style.backgroundColor = imageProperties.color1;
    color2.style.backgroundColor = imageProperties.color2;
    color3.style.backgroundColor = imageProperties.color3;
    color4.style.backgroundColor = imageProperties.color4;

    const color1Hex = rgbToHex(getRGB(color1.style.backgroundColor).red, getRGB(color1.style.backgroundColor).green, getRGB(color1.style.backgroundColor).blue);
    const color2Hex = rgbToHex(getRGB(color2.style.backgroundColor).red, getRGB(color2.style.backgroundColor).green, getRGB(color2.style.backgroundColor).blue);
    const color3Hex = rgbToHex(getRGB(color3.style.backgroundColor).red, getRGB(color3.style.backgroundColor).green, getRGB(color3.style.backgroundColor).blue);
    const color4Hex = rgbToHex(getRGB(color4.style.backgroundColor).red, getRGB(color4.style.backgroundColor).green, getRGB(color4.style.backgroundColor).blue);

    window.setSwatchLabel(color1, color1Hex);
    window.setSwatchLabel(color2, color2Hex);
    window.setSwatchLabel(color3, color3Hex);
    window.setSwatchLabel(color4, color4Hex);
    // findColors(item);

}



function onColorClick(e) {
    const colorElement = e.currentTarget;
    let rgbColor = getRGB(colorElement.style.backgroundColor);
    if (!rgbColor.red) {
        return;
    }

    let hexColor = rgbToHex(rgbColor.red, rgbColor.green, rgbColor.blue);
    copyToClipboard(hexColor);
    window.setSwatchLabel(colorElement, 'Copied');
    setTimeout(() => {
        window.setSwatchLabel(colorElement, hexColor);
    }, 4000);


    function copyToClipboard(str) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(str).catch(function () {
                fallbackCopyToClipboard(str);
            });
            return;
        }
        fallbackCopyToClipboard(str);
    }

    function fallbackCopyToClipboard(str) {
        const el = document.createElement('textarea');
        el.value = str;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        const selection = document.getSelection();
        const selected = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : false;
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        if (selected && selection) {
            selection.removeAllRanges();
            selection.addRange(selected);
        }
    }
}


function convertToHex(rgb) {
    let hex = Number(rgb).toString(16);
    if (hex.length < 2) {
        hex = "0" + hex;
    }
    return hex;
};


function rgbToHex(r, g, b) {
    let red = convertToHex(r);
    let green = convertToHex(g);
    let blue = convertToHex(b);
    return '#' + red + green + blue;
};

function getRGB(str) {
    var match = str.match(/rgba?\((\d{1,3}), ?(\d{1,3}), ?(\d{1,3})\)?(?:, ?(\d(?:\.\d?))\))?/);
    return match ? {
        red: match[1],
        green: match[2],
        blue: match[3]
    } : {};
}


function removeFavourites(event) {

    favouriteImages = getStoredFavourites();
    let imageUrl = window.normalizeImageUrl(
        event.currentTarget.parentElement.children[0].getAttribute("src")
    );
    for (let i = 0; i < favouriteImages.length; i++) {
        if (window.imageUrlsMatch(imageUrl, favouriteImages[i].url)) {
            event.currentTarget.classList.remove("added");
            favouriteImages.splice(i, 1);
            localStorage.setItem("imageHueUrl", JSON.stringify(favouriteImages));
            break;
        }
    }

    event.currentTarget.parentElement.remove();
    updateEmptyState();

}

window.onColorClick = onColorClick;
window.removeFavourites = removeFavourites;







