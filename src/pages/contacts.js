import './contacts.css';

function content() {
    const content = document.getElementById("content");

    const name = document.createElement('p');
    name.textContent = "Contact us";
    name.className = "par";

    const contactContent = document.createElement('div');
    contactContent.className = "contact-content";

    const c = document.createElement('h2');
    c.textContent = "St. Petersburg";
    const c1 = document.createElement('h3');
    c1.textContent = "Cafe at Vasileostrovsky";
    const p = document.createElement('p');
    p.textContent = "Call: +7 (931) 341 62 55"

    const p1 = document.createElement('p');
    const email = "agata@eggsellent.ru";
    const name1 = "Agata";

    const emailLink = document.createElement('a');
    emailLink.href = `mailto:${email}`;
    emailLink.textContent = email;

    p1.textContent = "Email: " + name1 + " ";
    p1.appendChild(emailLink);

    contactContent.appendChild(name);
    contactContent.appendChild(c);
    contactContent.appendChild(c1);
    contactContent.appendChild(p);
    contactContent.appendChild(p1);
    content.appendChild(contactContent);
}

export default content;