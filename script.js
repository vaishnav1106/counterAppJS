'use strict'

//Select Elements from HTML

//Select the number display id count

const countEL = document.getElementById('count')

//Now Selecting the button

const addBtn = document.querySelector(`.add`)
const subBtn = document.querySelector(`.sub`)
const resetBtn = document.querySelector(`.reset`)

//Creating a variable
let count = 0

//Increase button logic

//When the + button is clicked
addBtn.addEventListener('click',function(){
    count++
    countEL.textContent = count;
})

// Decrease Button logic
//When the - button is clicked
subBtn.addEventListener('click',function(){
    // count--
    // countEL.textContent = count

    if(count > 0){
        count--
        countEL.textContent = count
    }
})

// Reset Button logic
// When the REST button is clicked

resetBtn.addEventListener('click',function(){
    count=0
    countEL.textContent = count
})

