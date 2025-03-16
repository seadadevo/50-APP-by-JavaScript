const cont = document.querySelector('.container')

window.addEventListener('keydown', (e) => {
    cont.innerHTML = `
    <div class="key key-box">
      ${e.key}
      <span>event.key</span>
      </div>
      <div class="keyCode key-box">
      ${e.keyCode}
      <span>event.keyCode</span>
      </div>
      <div class="eventCode key-box">
      ${e.code}
      <span>event.code</span>
    </div>
  </div>
    `
})


