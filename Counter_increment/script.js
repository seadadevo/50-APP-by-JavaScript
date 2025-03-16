const counters = document.querySelectorAll('.counter')

counters.forEach(counter => {
    const target = +counter.getAttribute('data-tar')
    counter.innerText = '0'
    let load = 0;
    let int = setInterval(uptdate  , 2)
    const increment = Math.ceil(target/ 200)
    function uptdate() {
        if(load + increment >= target){
            counter.innerText = target
            clearInterval(int)
        } else {
            load += increment
            counter.innerText = `${load}`
        }
    }
})

// counters.forEach(counter => {
//     counter.innerText = '0'

//     const updateCounter = () => {
//         const target = +counter.getAttribute('data-tar')
//         const c = +counter.innerText
        
//         const increment = target / 200;

//         if(c < target) {
//             counter.innerText = `${Math.ceil(c + increment)}`
//             setTimeout( updateCounter , 1);
//         } else {
//             counter.innerText = target
//         }
    
//     }
//     updateCounter()
// })


