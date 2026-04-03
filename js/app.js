
const form = document.querySelector('form')
const inputBudget = document.querySelector('#budget-input')
let budgetAmount = document.querySelector('#budget')
const expenseAmount = document.querySelector('#expense')
const balanceAmount = document.querySelector('#balance')
let budgetFeedback = document.querySelector('.budget-feedback')

let expenceInput = document.querySelector('#expense-input')
let expenceAmount = document.querySelector('#amount-input')
let expenceForm = document.querySelector('#expense-form')
let tableOverview = document.querySelector('.tableOverview')
let expenseFeedback = document.querySelector('.expense-feedback')
let expenseAmountTotal = document.querySelector('#expense-amount')

let totalBudget = 0;
let totalExpenses = 0;
let totalBalance = 0;


inputBudget.addEventListener('focus', (e) => {
    budgetFeedback.classList.remove('showItem')
    budgetFeedback.classList.add('budget-feedback')

    inputBudget.value = ''


})

expenceInput.addEventListener('focus', (e) => {
    expenseFeedback.classList.remove('showItem')
    expenseFeedback.classList.add('budget-feedback')

    expenceInput.value = ''


})

expenceAmount.addEventListener('focus', (e) => {
    expenseFeedback.classList.remove('showItem')
    expenseFeedback.classList.add('budget-feedback')

    expenceAmount.value = ''


})


form.addEventListener('submit', onSubmitBudget)

function onSubmitBudget(e) {
    e.preventDefault()
    const userBudgetValue = inputBudget.value
    if(userBudgetValue < 0 || userBudgetValue === '') {
        budgetFeedback.classList.add('showItem')
        budgetFeedback.classList.remove('budget-feedback')

        
        budgetFeedback.innerText = 'Value cannot be empty or negative'
       
        return
    }
    inputBudget.value = ''
    totalBudget = totalBudget + Number(userBudgetValue)
    budgetAmount.innerText = totalBudget

    balanceAmount.innerText = ''
    totalBalance = totalBudget - totalExpenses
    balanceAmount.innerText = totalBalance

}


let tableExpence = document.createElement('table')
let rowHead = document.createElement('tr')
let tableHead = document.createElement('thead')
let tBody = document.createElement('tbody')
let icons;
let iconEdit;
let iconDelete;
let userExpenceInput;
let userAmountInput;
let tBodyRow;
let expenceTitleCell;
let expenceAmountCell;

const thOne = document.createElement('th')
const thTwo = document.createElement('th')
const thEmpty = document.createElement('th')



expenceForm.addEventListener('submit', onSubmitExpence)
function onSubmitExpence(e) {
    e.preventDefault()

    userExpenceInput = expenceInput.value
    userAmountInput = expenceAmount.value


    if(userExpenceInput < 0 || userExpenceInput === '' || userAmountInput < 0 || userAmountInput === '') {
        expenseFeedback.classList.add('showItem')
        expenseFeedback.classList.remove('expense-feedback')

        
        expenseFeedback.innerText = 'Value cannot be empty or negative'
       
  
    } else {

        thOne.innerText = 'Expense title'
        thTwo.innerText = 'Expense value'
        tBodyRow = document.createElement('tr')
        expenceTitleCell = document.createElement('td')
        expenceAmountCell = document.createElement('td')

        icons = document.createElement('td')
        iconEdit = document.createElement('i')
        iconDelete = document.createElement('i')
        iconEdit.setAttribute('class', 'far fa-edit edit-icon ml-3')
        iconDelete.setAttribute('class', 'fas fa-trash delete-icon ml-3')

    
        expenceTitleCell.innerText = ` - ${userExpenceInput}`
        expenceTitleCell.setAttribute('class', 'showRed')
        expenceAmountCell.innerText = userAmountInput
        expenceAmountCell.setAttribute('class', 'showRed')

    


        expenceInput.value = ''
        expenceAmount.value = ''

       

        expenseAmountTotal.innerText = ''
        totalExpenses = totalExpenses + Number(userAmountInput)
        expenseAmountTotal.innerText = totalExpenses

        balanceAmount.innerText = ''
        totalBalance = totalBudget - totalExpenses
        balanceAmount.innerText = totalBalance

        rowHead.append(thOne, thTwo, thEmpty)
        tableHead.appendChild(rowHead)
        tableExpence.appendChild(tableHead)

        icons.append(iconEdit, iconDelete)

        tBodyRow.append(expenceTitleCell, expenceAmountCell, icons)
        tBody.appendChild(tBodyRow)
        tableExpence.appendChild(tBody)
        tableOverview.appendChild(tableExpence)
    }



icons.addEventListener('click', (e) => {
    if(e.target.classList.contains('fa-edit')) {
        e.target.parentElement.parentElement.remove()
        userExpenceInput.value = icons.previousElementSibling.previousElementSibling.textContent
        userAmountInput.value = icons.previousElementSibling.textContent
      
        expenceInput.value = userExpenceInput
        expenceAmount.value = userAmountInput
        
        totalExpenses = totalExpenses - Number(userAmountInput.value)
    
    }

    if(e.target.classList.contains('fa-trash')) {
        userAmountInput.value = icons.previousElementSibling.textContent
    
        expenseAmountTotal.innerText = ''
        totalExpenses = parseInt(totalExpenses - userAmountInput)
        expenseAmountTotal.innerText = totalExpenses

        balanceAmount.innerText = ''
        totalBalance = parseInt(totalBudget - totalExpenses)
        balanceAmount.innerText = totalBalance

        e.target.parentElement.parentElement.remove()

    }
})

   
    
}