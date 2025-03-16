const tagsContainer = document.querySelector('.tags-picker');
const textarea = document.querySelector('textarea');

textarea.focus();

let activeSpan = null;

textarea.addEventListener('input', (e) => {
    const inputval = e.target.value;

    if(inputval.includes(',')) {
        const [tag, ...remainingTextArray] =
        inputval.split(',');

        if(tag.trim() !== "") {
            if(!activeSpan) {
                activeSpan = document.createElement('span')
                tagsContainer.appendChild(activeSpan);
            }
            activeSpan.textContent = tag.trim();
            activeSpan = document.createElement('span');
            tagsContainer.append(activeSpan)
        }
        textarea.value = remainingTextArray.join(',').trim();
    } else {
        if(!activeSpan) {
            activeSpan = document.createElement('span');
            tagsContainer.append(activeSpan)
        }
        activeSpan.textContent = inputval
    }
})
// ̄by usin tagify
// var textarea = document.querySelector('textarea');
// new Tagify(textarea)