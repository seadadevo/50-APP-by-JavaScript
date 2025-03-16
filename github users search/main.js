const APIURL = 'https://api.github.com/users/'
const input = document.getElementById('input')
const searchRes = document.querySelector('.searchRes')


function foucsOn(e) {
    return e.target.value
}
input.addEventListener('input' , foucsOn)

