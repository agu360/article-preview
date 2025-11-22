console.log('funciona')

/* 
const button = document.querySelector('.share')
console.log(button)

button.addEventListener('mouseover', function(e){
    console.log('mostrar diferentes iconos')

    const show = document.querySelector('.icons')

    show.style.display = "flex";
})
*/

const buttonPopover = document.getElementById('buttonPopover')
console.log(buttonPopover)
const myPopover = document.getElementById('myPopover')
console.log(myPopover)

buttonPopover.addEventListener('click', function(){
    console.log('hiceClickj')
    myPopover.togglePopover();
})
