const password = document.getElementById('password');
const buttons = document.querySelector('.buttons');

const storedPassword = '1234'; 
function createSpan(index) {
    const span = document.createElement('span');
    
    if (index === 10) {
        
        span.innerHTML = `<i class="fa-solid fa-delete-left"></i>`;  
        span.setAttribute('data-action', 'backspace');  
    } else if (index === 11) {
        
        span.textContent = 0; 
    } else if (index === 12) {
      
        span.innerHTML = `<i class="fa-solid fa-check"></i>`; 
        span.setAttribute('data-action', 'done'); 
    } else {
      
        span.textContent = index;
    }

    buttons.appendChild(span);
}


function allElements(num) {
    for (let i = 1; i <= num; i++) {
        createSpan(i);
    }
}

allElements(12);


buttons.addEventListener('click', (e) => {
    if (e.target.tagName === 'SPAN') {  
        const buttonAction = e.target.getAttribute('data-action');
        
       
        if (buttonAction === 'backspace') {
            password.value = password.value.slice(0, -1); 
        }
        
       
        else if (buttonAction === 'done') {
           
            if (password.value === storedPassword) {
                alert('password is incorrect');
            } else {
                alert('correct pass');
                password.value = ''; 
            }
        } 
        
     
        else if (password.value.length < 4) {
            password.value += e.target.textContent.trim();
        }
    }
});
