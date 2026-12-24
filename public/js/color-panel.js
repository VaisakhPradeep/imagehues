var SWATCH_CLASS =
    'color group/color relative h-6 w-6 animate-scale cursor-pointer rounded-full bg-background max-[480px]:h-[20px] max-[480px]:w-[20px]';
var TOOLTIP_CLASS =
    'tooltip absolute -bottom-[35px] z-[100] hidden rounded bg-text-primary text-text-inverse group-hover/color:block';
var PANEL_BASE_CLASS =
    'color-panel flex items-center justify-between px-[30px] py-4 max-[480px]:p-4';

function isSafeDomId(value) {
    return typeof value === 'string' && /^[\w-]+$/.test(value);
}

function createSwatchElement() {
    var swatch = document.createElement('div');
    swatch.className = SWATCH_CLASS;
    swatch.setAttribute('onclick', 'onColorClick(event)');
    var tooltip = document.createElement('div');
    tooltip.className = TOOLTIP_CLASS;
    swatch.appendChild(tooltip);
    return swatch;
}

window.createColorPanelElement = function (options) {
    options = options || {};
    var panel = document.createElement('div');
    panel.className = PANEL_BASE_CLASS;
    if (options.className && isSafeDomId(options.className)) {
        panel.className += ' ' + options.className;
    }
    if (options.id && isSafeDomId(options.id)) {
        panel.id = options.id;
    }
    for (var i = 0; i < 4; i++) {
        panel.appendChild(createSwatchElement());
    }
    return panel;
};

function createSvgElement(svgMarkup) {
    var template = document.createElement('template');
    template.innerHTML = svgMarkup.trim();
    return template.content.firstElementChild;
}

window.createHomeFavouriteButton = function () {
    var button = document.createElement('div');
    button.className =
        'favourite absolute top-2.5 right-2.5 hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-surface opacity-0 transition-all duration-300 group-hover:flex group-hover:opacity-100';
    button.setAttribute('onclick', 'addRemoveFavourites(event)');
    button.setAttribute('aria-label', 'Save palette to favourites');
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.appendChild(
        createSvgElement(
            '<svg class="h-4 w-4" viewBox="0 0 14.231 12.094" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="translate(-1.999 -4)"><g transform="translate(1.999 4)" data-name="Layer 2"><path transform="translate(-1.999 -4)" d="M9.114,16.095a.711.711,0,0,1-.505-.206L3.081,10.353A3.723,3.723,0,1,1,8.346,5.089l.768.768.768-.768a3.723,3.723,0,1,1,5.265,5.265L9.619,15.888A.711.711,0,0,1,9.114,16.095ZM5.713,5.423a2.277,2.277,0,0,0-1.622.669,2.305,2.305,0,0,0,0,3.251l5.023,5.03,5.023-5.03a2.305,2.305,0,0,0,0-3.251,2.362,2.362,0,0,0-3.244,0L9.619,7.372a.711.711,0,0,1-1.01,0L7.335,6.092a2.277,2.277,0,0,0-1.622-.669Z" fill="#202428"/></g></g></svg>'
        )
    );
    return button;
};

window.createFavouritesRemoveButton = function () {
    var button = document.createElement('div');
    button.className =
        'favourite close absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-surface';
    button.setAttribute('onclick', 'removeFavourites(event)');
    button.setAttribute('aria-label', 'Remove palette from favourites');
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.appendChild(
        createSvgElement(
            '<svg class="h-3 w-3" viewBox="0 0 12.012 12.01" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="translate(-5.994 -5.996)"><g data-name="Layer 2"><path d="M13.41,12l4.3-4.29a1,1,0,1,0-1.42-1.42L12,10.59,7.71,6.29A1,1,0,0,0,6.29,7.71L10.59,12l-4.3,4.29a1,1,0,1,0,1.42,1.42L12,13.41l4.29,4.3a1,1,0,1,0,1.42-1.42Z" fill="#111" data-name="close"/></g></g></svg>'
        )
    );
    return button;
};

window.getColorPanelHtml = function (options) {
    options = options || {};
    var idAttr = options.id ? ' id="' + options.id + '"' : '';
    var panelClass = PANEL_BASE_CLASS;
    if (options.className) {
        panelClass += ' ' + options.className;
    }
    var swatch =
        '<div class="' +
        SWATCH_CLASS +
        '" onclick="onColorClick(event)"><div class="' +
        TOOLTIP_CLASS +
        '"></div></div>';
    return '<div class="' + panelClass + '"' + idAttr + '>' + swatch + swatch + swatch + swatch + '</div>';
};
