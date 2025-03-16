const header = document.querySelector('.header')
const content = document.querySelector('.hero')



window.addEventListener('scroll', () => {
    if(window.scrollY > header.offsetHeight + 100) {
        header.classList.add('active')
    } else {
        header.classList.remove('active')

    }
})