import './menustyle.css';

function createCard(imgSrc, mealName, descr) {
    const card = document.createElement('div');
    card.className = "meal-item";

    const mealImg = document.createElement('img');
    mealImg.src = imgSrc;

    const name = document.createElement('h2');
    name.textContent = mealName;

    const description = document.createElement('h3');
    description.textContent = descr;

    card.appendChild(mealImg);
    card.appendChild(name);
    card.append(description);

    return card;
}

function content() {
    const content = document.getElementById("content");

    const name = document.createElement('h1');
    name.textContent = "Menu";

    const menuContent = document.createElement('div');
    menuContent.className = "menu-content";

    const src1 = "https://optim.tildacdn.com/stor3234-3438-4231-b364-663465313863/-/format/webp/83507845.png.webp";
    const src2 = "https://optim.tildacdn.com/stor3966-3466-4134-b162-376462643838/-/format/webp/82469376.png.webp";
    const src3 = "https://optim.tildacdn.com/stor3637-3863-4937-b236-663166343161/-/format/webp/32484564.jpg.webp";
    const src4 = "https://optim.tildacdn.com/stor6534-3366-4761-a363-363939376135/-/format/webp/79456345.jpg.webp";
    menuContent.appendChild(createCard(src1, "Draniki with Bacon", "Two potato draniki, crispy bacon, crisp lettuce, thick sour cream, lightly salted pickle, and two poached eggs"));
    menuContent.appendChild(createCard(src2, "Draniki with Salmon", "Two potato draniki, lightly salted salmon, crisp lettuce, thick sour cream, lightly salted pickle, and two poached eggs"));
    menuContent.appendChild(createCard(src3, "Half Super-Lux Sandwich", "Toasted seeded poppy tartine, cream cheese, guacamole with pico de gallo, lightly salted salmon, two poached eggs"));
    menuContent.appendChild(createCard(src4, "English Breakfast", "Crispy draniki, one fried egg (sunny-side up), sautéed mushrooms and cherry tomatoes, beans in sauce, grilled sausage, mustard balls, Borodinsky bread, and crispy bacon"));

    content.appendChild(name);
    content.appendChild(menuContent);
}

export default content;