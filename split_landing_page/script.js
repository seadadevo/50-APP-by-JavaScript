const left = document.querySelector(".left")
const right = document.querySelector(".right")


left.addEventListener("mousemove", () => {
    left.classList.add('shrink_left')
})
left.addEventListener("mouseout", () => {
    left.classList.remove('shrink_left')
})


right.addEventListener("mouseenter", () => {
    right.classList.add('shrink_right')
})
right.addEventListener("mouseleave", () => {
    right.classList.remove('shrink_right')
})