/*
 * Marquis Davis Engineering Portfolio
 * Copyright © 2026 Marquis Davis. All rights reserved.
 * Portfolio Build ID: MD-AIPE-2008-7F3C91
 * Canonical source: https://github.com/Marquis-Davis/marquis-davis.github.io
 */
(() => {
    const BUILD_ID = 'MD-AIPE-2008-7F3C91';

    try {
        Object.defineProperty(window, '__MD_PORTFOLIO_BUILD_ID__', {
            value: BUILD_ID,
            writable: false,
            configurable: false,
            enumerable: false
        });
    } catch (_) {
        window.__MD_PORTFOLIO_BUILD_ID__ = BUILD_ID;
    }

    document.documentElement.dataset.mdPortfolioBuild = BUILD_ID;
})();

/* Load the shared portfolio language control on every page. */
(() => {
    if (document.querySelector('script[data-portfolio-language]')) return;
    const script = document.createElement('script');
    script.src = new URL('portfolio-language.js?v=20261214', document.currentScript.src).href;
    script.dataset.portfolioLanguage = 'true';
    document.head.appendChild(script);
})();
