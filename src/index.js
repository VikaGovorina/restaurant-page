import './styles.css';

import homePage from "./pages/home.js";
import menuPage from "./pages/menu.js";
import contactPage from "./pages/contacts.js";


window.addEventListener('load', () => {
    homePage();
})

const clearPage = function() {
    const content = document.getElementById("content");
    content.innerHTML = "";
}

const navBtns = document.querySelectorAll('.btn-nav');
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        console.log(page);

        clearPage();
        
        switch (page) {
            case 'home':
                homePage();
                break;
            case 'menu':
                menuPage();
                break;
            case 'contacts':
                contactPage();
                break;
        }
    });
});

