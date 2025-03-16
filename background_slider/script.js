const body = document.body
const slides = document.querySelectorAll('.slide')
const leftBtn = document.getElementById('left')
const rightBtn = document.getElementById('right')
const buttons = document.querySelectorAll('button')

const coloeOfArrows = [
  '#1b3c57', '#020911', '#9ba9cb', '#ffb500', '#235f99'
] 
let activeSlide = 0

rightBtn.addEventListener('click', () => {
    activeSlide++
    if(activeSlide >= slides.length) {
      activeSlide = 0  
    } else {
      setbackgroud()
      setActiveSlides()
    }
})

leftBtn.addEventListener('click', () => {
    activeSlide--
    if(activeSlide < 0) {
      activeSlide = slides.length - 1   
    } else {
      setbackgroud()
      setActiveSlides()
    }
})


setbackgroud()
function setbackgroud() {
  body.style.backgroundImage = slides[activeSlide].style.backgroundImage   
  buttons.forEach(button => button.style.backgroundColor = coloeOfArrows[activeSlide - 1]
)
} 

function setActiveSlides() {
  slides.forEach(slide => slide.classList.remove('active') )
    slides[activeSlide].classList.add('active')
}