const boxes = document.querySelectorAll('.box');

boxes.forEach((box) => {
    const icons = box.querySelector('.icons');
    const chevronIcon = box.querySelector('.fa-chevron-down');
    const closeIcon = box.querySelector('.fa-times');
    
    chevronIcon.addEventListener('click', () => {
        // boxes.forEach((otherBox) => {
        //     if (otherBox !== box) {
        //         otherBox.classList.remove('high');
        //         const otherIcons = otherBox.querySelector('.icons');
        //         otherIcons.classList.remove('toggle');
        //     }
        // });

        box.classList.add('high');
        icons.classList.add('toggle');
    });

    closeIcon.addEventListener('click', () => {
        box.classList.remove('high');
        icons.classList.remove('toggle');
    });
});

window.addEventListener('click', (event) => {
    boxes.forEach(box => {
        console.log(event.target)
        if(!box.contains(event.target)){ 
            box.classList.remove('high')
            const icons = box.querySelector('.icons')
            icons.classList.remove('toggle')
        }
    })
})

