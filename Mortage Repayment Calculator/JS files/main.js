import { calcMortgage, calcInterestAllocations } from "./calc.js";
import { renderRepayment, renderInterest, renderAllocations } from "./ui.js";


const leftPane = document.querySelector('.left-pane')
const mortAmt = document.getElementById('mortgage-amount')
const mortTerm = document.getElementById('mortgage-term')
const intRate = document.getElementById('interest-rate')
const calcBtn = document.querySelector('.calc')
const buttonClr =document.querySelector('.button-clr')

buttonClr.addEventListener('click', clearAll)
calcBtn.addEventListener('click', result)



function clearAll() {
  document.querySelectorAll("input").forEach(input => input.value = "")
  leftPane.innerHTML = `
        <img src="images/illustration-empty.svg" alt="" class="illustration" height="100px">
        <h3>Results shown here</h3>
        <p class="instruction">Complete the form and click "calculate repayments" to see what your monthly repayments would be.</p>
    `;
}



function radioChange() {
    const radios = document.querySelectorAll('input[name=mortgage-type]')
    const calcBtn = document.querySelector('.calc')

    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            if(radio.value === 'Repayment') {
                calcBtn.innerHTML = `<img src="images/icon-calculator.svg" width="20px" >Calculate Repayments`
            } else if(radio.value === 'Interest Only') {
                calcBtn.innerHTML = `<img src="images/icon-calculator.svg" width="20px" >Calculate Interests`
            } else if(radio.value === 'Interest Monthly Allocations') {
                calcBtn.innerHTML = `Preview Allocations`
            }
        })
    })
}



radioChange()


function result() {
    let calcType = document.querySelector('input[name="mortgage-type"]:checked').value
    

    let p = Number(mortAmt.value)
    let years = Number(mortTerm.value)
    let rate = Number(intRate.value)
    let n = years * 12

    
    if(calcType === 'Repayment') {
        const monthly = calcMortgage(p, rate, years)
        const total = monthly * n
        renderRepayment(leftPane, monthly, total, calcType)

    } else if(calcType === 'Interest Only') {
        let allocations = calcInterestAllocations(p, rate, years)

        let monthly = allocations.reduce((sum, a) => sum + parseFloat(a.interest), 0) / allocations.length
        
        let total = allocations.reduce((sum, a) => sum + parseFloat(a.interest), 0)
        
        renderInterest(leftPane, monthly, total, calcType)

    } else if(calcType === 'Interest Monthly Allocations') {
        let allocations = calcInterestAllocations(p, rate, years)
        renderAllocations(leftPane, allocations)
    }   
}


