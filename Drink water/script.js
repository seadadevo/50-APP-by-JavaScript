const cupsCont = document.querySelector(".cups");
const allCups = document.querySelectorAll(".cup");
const liters = document.getElementById("liters");
const percentage = document.getElementById("percentage");
const remained = document.getElementById("remained");



allCups.forEach((cup, idx) => {
  cup.addEventListener("click", () => {
    const isActive = cup.classList.contains("active");
    const isLastActive =
      idx ===
      [...allCups].filter((c) => c.classList.contains("active")).length - 1;

    if (isActive && isLastActive) {
      cup.classList.remove("active");
    } else if (isActive) {
      allCups.forEach((c, i) => {
        if (i > idx) {
          c.classList.remove("active");
        }
      });
    } else {
      allCups.forEach((c, i) => {
        if (i <= idx) {
          c.classList.add("active");
        }
      });
    }
    updateBigCup()
  });
});


function updateBigCup() {
  const fullCups = document.querySelectorAll(".cup.active").length;
    console.log('num of active is:',fullCups)
  
  const totalCups = allCups.length;

  if(fullCups === 0){
    percentage.style.visibility = "hidden"
    percentage.style.height = 0
  }else {
    percentage.style.visibility = "visible"
    percentage.style.height = `${fullCups / totalCups * 330}px`
    percentage.innerText = `${fullCups / totalCups * 100}%`
  }


  if(fullCups === totalCups){
    remained.style.visibility = "hidden"
    remained.style.height = 0
  }else {
    remained.style.visibility = 'visible'
    liters.innerText = `${2 - (250 * fullCups / 1000)}L`

  }
}