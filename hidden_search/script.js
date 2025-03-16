const searchBox = document.querySelector('.search'); 
const input = document.querySelector('input'); 
const icon = document.querySelector('i'); 

icon.addEventListener('click', () => {
    searchBox.classList.toggle('box-crash'); 
    input.classList.toggle('input-crash'); 
    icon.classList.toggle('m-r'); 
});
