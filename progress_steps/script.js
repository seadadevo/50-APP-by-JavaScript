const progress = document.getElementById('progress');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const ProgressContainer = document.querySelector('.progress-container');

const circles = ProgressContainer.querySelectorAll('.circle');

let currentActive = 1;

function updateButtons() {
    if (currentActive === 1) {
        prev.setAttribute('disabled', true);
    } else {
        prev.removeAttribute('disabled');
    }

    const actives = document.querySelectorAll('.active');
    progress.style.width = (actives.length - 1) / (circles.length - 1) * 100 + '%';

    if (currentActive === circles.length) {
        next.setAttribute('disabled', true);
    } else {
        next.removeAttribute('disabled');
    }
}

next.addEventListener('click', () => {
    if (currentActive < circles.length) {
        currentActive++;
        circles[currentActive - 1].classList.add("active");
        updateButtons();
    }
});

prev.addEventListener('click', () => {
    if (currentActive > 1) {
        circles[currentActive - 1].classList.remove("active");
        currentActive--;
        updateButtons();
    }
});

updateButtons();

circles.forEach((circle, idx) => {
    circle.addEventListener('click', () => {
        circles.forEach((circle, index) => {
            if(index <= idx) {
                circle.classList.add('active')
            } else if(circles[idx].classList.contains('active')) {
                circle.classList.remove('active')
            }
            
        })
        currentActive = idx + 1 ;
        updateButtons()
    })   
})