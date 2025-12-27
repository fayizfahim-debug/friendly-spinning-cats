
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .spinning-cat {
        animation: spin 0.5s linear infinite;//this makes the cat complete a spin every half a second  
    }
`;
document.head.appendChild(style);

const allimages = document.getElementsByTagName('img');
const catpath = chrome.runtime.getURL('cat.png');
for (let img of allimages) {
    img.src = catpath;
    img.classList.add('spinning-cat');
}