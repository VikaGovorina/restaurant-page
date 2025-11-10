import './homestyle.css';

function content() {
    const content = document.getElementById("content");

    const pageContent = document.createElement('div');

    const logoDiv = document.createElement('div');
    logoDiv.className = "logo";
    const logoImg = document.createElement('img');
    logoImg.className = "logo-img";
    logoImg.src = "https://optim.tildacdn.com/tild6133-3366-4565-b464-663938333039/-/resize/240x/-/format/webp/NEW_G_pink4x.png.webp"
    const logo = document.createElement('p');
    logo.textContent = "EGGSELLENT";
    logoDiv.appendChild(logoImg);
    logoDiv.appendChild(logo);

    const info = document.createElement('div');
    info.className = "info";
    const h2 = document.createElement('h2');
    h2.textContent = "EGGSELLENT Breakfast Cafe at Vasileostrovsky Market";
    
    const h3 = document.createElement('h3');
    h3.textContent = "St. Petersburg, 16/14B Bolshoy Prospekt V.O., Vasileostrovsky Market.";
    const h32 = document.createElement('h3');
    h3.textContent = "We are open on weekdays from 8:00 AM to 5:00 PM, and on weekends from 8:00 AM to 7:00 PM. If you haven't found the answer to your question on our website, just give us a call.";

    info.appendChild(h2);
    info.appendChild(h3);
    info.appendChild(h32);

    const btns = document.createElement('div');
    btns.className = "btns";
    const btnT = document.createElement('button');
    btnT.textContent = "+7 931 341 62 55";
    const btnD = document.createElement('button');
    btnD.textContent = "Delivery";
    btns.appendChild(btnT);
    btns.appendChild(btnD);

    pageContent.appendChild(logoDiv);
    pageContent.appendChild(info);
    pageContent.appendChild(btns);

    content.appendChild(pageContent);
}

export default content;
