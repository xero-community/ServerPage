// No JavaScript redirect - using HTML meta refresh only
// This file is kept for potential future enhancements

// Check site availability and show maintenance if offline
const MAIN_SITE_URL = 'http://218.183.35.208:25564';
const CHECK_TIMEOUT = 5000;

function checkSiteOnline() {
    return new Promise((resolve) => {
        const xhr = new XMLHttpRequest();
        let resolved = false;
        
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (!resolved) {
                    resolved = true;
                    // Any response means server is up
                    resolve(xhr.status > 0);
                }
            }
        };
        
        xhr.onerror = function() {
            if (!resolved) {
                resolved = true;
                resolve(false);
            }
        };
        
        xhr.ontimeout = function() {
            if (!resolved) {
                resolved = true;
                resolve(false);
            }
        };
        
        try {
            xhr.open('HEAD', MAIN_SITE_URL, true);
            xhr.timeout = CHECK_TIMEOUT;
            xhr.send();
        } catch (e) {
            resolve(false);
        }
        
        // Fallback timeout
        setTimeout(() => {
            if (!resolved) {
                resolved = true;
                resolve(false);
            }
        }, CHECK_TIMEOUT + 1000);
    });
}

function showMaintenance() {
    const loadingText = document.querySelector('.loading-text');
    const subtext = document.querySelector('.loading-subtext');
    const progressBar = document.querySelector('.progress-bar');
    const loadingAnimation = document.querySelector('.loading-animation');
    
    if (loadingText) loadingText.textContent = 'メンテナンス中';
    if (subtext) subtext.textContent = 'しばらく経ってから再度アクセスしてください';
    if (progressBar) progressBar.style.display = 'none';
    if (loadingAnimation) {
        loadingAnimation.innerHTML = '<div style="font-size: 4rem; animation: none;">🔧</div>';
    }
}

// Check site after initial load
window.addEventListener('load', () => {
    // Wait 4 seconds then check
    setTimeout(async () => {
        const isOnline = await checkSiteOnline();
        if (!isOnline) {
            showMaintenance();
        }
        // If online, meta refresh will handle redirect
    }, 4000);
});