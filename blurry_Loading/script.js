// const Loading = document.querySelector(".loading-text");
// const bg = document.querySelector(".bg");

// let load = 0;

// let target = 99;
// let increment = 2;
// Loading.textContent = `${load}%`;



//    let int = setInterval(updateCount, 30)
// function updateCount() {
//         load++;
//         if(load > target){
//             clearInterval(int)
//         }
//         Loading.innerHTML = `${load}%`;
//         Loading.style.opacity = 1 - (load / 100);
//         bg.style.filter = `blur(${30 - (load / 100) * 30}px)`;
        
//     }


const Loading = document.querySelector(".loading-text");
const bg = document.querySelector(".bg");

let load = 0;
let target = 99; 
Loading.textContent = `${load}%`; 

function updateCount() {
  load++; 
  Loading.innerHTML = `${load}%`;
  Loading.style.opacity = 1 - load / 100;
  bg.style.filter = `blur(${30 - (load / 100) * 30}px)`; 

  if (load <= target) {
    setTimeout(updateCount, 30); 
  }
}

updateCount();




















