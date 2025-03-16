const container = document.querySelector('.container');
const unsplashURL = 'https://picsum.photos/';  
const rows = 4;

for(let i = 0; i < rows * 3; i++) {
    const img = document.createElement('img');
    const width = getRandomNr();
    const height = getRandomNr();
    img.src = `${unsplashURL}${width}/${height}`;  
    container.appendChild(img);
}

function getRandomNr() {
    return Math.floor(Math.random() * 50) + 300;  
}
