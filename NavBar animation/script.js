const button = document.querySelector('.icon')
const allNav = document.querySelector('nav')

button.addEventListener('click', ()=> {
    allNav.classList.toggle('change')
})