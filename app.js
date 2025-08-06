let input = document.getElementById('ul')

function addItem() {
    let inpElement = document.getElementById('inp')
    let value = inpElement.value.trim()


if (value==='') return;

let li = document.createElement('li')
li.textContent = value + '';

let deleteBtn = document.createElement('button')
deleteBtn.className.at = 'delete_button'
deleteBtn.textContent = 'delete'

deleteBtn.addEventListener('click', () => {
    li.remove()
})

li.appendChild(deleteBtn)
ul.appendChild(li)

inpElement.value = '';
}





