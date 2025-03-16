const buttons = document.querySelectorAll('.ripple')


buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        const x = e.pageX  
        const y = e.pageY

        const buttonLeft = e.target.offsetLeft
        const buttonTop = e.target.offsetTop 

        const topOfSpan = y - buttonTop
        const LeftOfSpan = x - buttonLeft
        
        const circle = document.createElement('span')
        circle.classList.add('circle')
        circle.style.top =  `${topOfSpan}px`
        circle.style.left =  LeftOfSpan + 'px' 

        button.appendChild(circle)

        setTimeout(() => circle.remove(), 500)
    })
})