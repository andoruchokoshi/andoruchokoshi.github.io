const analyticsId = 'G-T8DFQ469Z7';
const consentCookie = 'cookieConsent';
const cookieNotice = document.querySelector('.cookie_notice');

function getCookieValue(name) {
    const prefix = `${name}=`;
    const cookie = document.cookie.split(';').map((item) => item.trim()).find((item) => item.startsWith(prefix));
    return cookie ? cookie.slice(prefix.length) : null;
}

function hideCookieNotice() {
    if (cookieNotice) {
        cookieNotice.style.display = 'none';
    }
}

function loadAnalytics() {
    if (document.getElementById('google-analytics-script')) {
        return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', analyticsId);

    const script = document.createElement('script');
    script.id = 'google-analytics-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
    document.head.appendChild(script);
}

function saveConsent(value) {
    const expirationDate = new Date();
    expirationDate.setFullYear(expirationDate.getFullYear() + 1);
    document.cookie = `${consentCookie}=${value}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Lax; Secure`;
    hideCookieNotice();

    if (value === 'accepted') {
        loadAnalytics();
    }
}

const savedConsent = getCookieValue(consentCookie);

if (savedConsent === 'accepted') {
    hideCookieNotice();
    loadAnalytics();
} else if (savedConsent === 'rejected') {
    hideCookieNotice();
}

document.getElementById('cookie_accept')?.addEventListener('click', () => {
    saveConsent('accepted');
});

document.getElementById('cookie_reject')?.addEventListener('click', () => {
    saveConsent('rejected');
});
