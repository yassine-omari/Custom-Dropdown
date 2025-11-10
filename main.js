const dropdownbtn = document.querySelector('.button');
const menu = document.querySelector('.list');
const menuitems = document.querySelectorAll('.list-item');

dropdownbtn.addEventListener('click', () => {
    menu.classList.toggle('open');
    dropdownbtn.classList.toggle('active')
})

menuitems.forEach((menuitem) => {
    menuitem.addEventListener('click', () => {
        menuitems.forEach(item => item.classList.remove('selected'));
        menuitem.classList.add('selected');
        dropdownbtn.textContent = menuitem.textContent;
        menu.classList.remove('open');
        dropdownbtn.classList.remove('active')
    })


})