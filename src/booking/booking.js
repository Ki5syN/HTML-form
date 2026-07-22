import { errors } from "./booking-errors"
import { Tooltip } from "../js/tooltip";

let booking = document.getElementById('booking')
booking.addEventListener('click', onClickForm );

let form;

document.addEventListener('DOMContentLoaded', () => {
    form = document.getElementById('form');
    if(form){
        form.addEventListener('submit', checkedForm);
        form.addEventListener('focus', onFocus, true);
        form.addEventListener('blur', onBlur, true);         
    }           
})

const tooltipFactory = new Tooltip();
const boxTooltip = [];

function showTooltip (message , element) {
    boxTooltip.push({
        name: element.name,
        id: tooltipFactory.showTooltip(message, element)
    })
}

function getError (element) {
    if(element.name === 'data-to') {
        if(element.value.trim() === '') {               
            return errors['data-to']['emptyCalendar'];
        } 
        return;
    } 

    const errorKey = Object.keys(ValidityState.prototype).find((key) => {
        if (!element.name) return;
        if (key === 'valid') return;

        return element.validity[key];
    });
    
    if(!errorKey) return;

    return errors[element.name][errorKey];
};


export function checkedForm(event) {   
   event.preventDefault();
   
   boxTooltip.forEach((message) => {
        tooltipFactory.removeTooltip(message.id)
   })

    boxTooltip.length = 0; 

   const elements = form.elements;

   [...elements].some(elements => {
     const error = getError(elements)
     if(error) { 
        showTooltip(error, elements)
        return true;
    }
   })    
   
}

export function onClickForm (event) {

    if (event.target.closest('.btn-reverse')) {
        console.log(form)
    
        let fromInput = document.getElementById('from');
        let toInput = document.getElementById('to');       
      
        if (fromInput.value && toInput.value) {        
            let valueSave = fromInput.value;                       
            fromInput.value = toInput.value;          
            toInput.value = valueSave; 
        }        
    }

    

    if(event.target.closest('.quantityContainer')){
        let quantityBox = event.target.closest('.quantityContainer');
        let inputQuantityBox = quantityBox.querySelector('.number')

        if(event.target.closest('.minusBtn')) {
            inputQuantityBox.value --
        }

        if(event.target.closest('.plusBtn')) {
            inputQuantityBox.value ++
        }
    }

    if(event.target.closest('.checkbox')) {       
        let checkIcon = booking.querySelector('.checkbox-icon');
        let dataRevers = booking.querySelector('.data-revers');
        
        checkIcon.classList.toggle('hidden')
        dataRevers.classList.toggle('hidden')
    }

}

function onBlur(event) {
    const el = event.target;
    if(!el.name || el.tagName !== 'INPUT') return;

    const error = getError(el)

    if(error) {
        showTooltip(error, el);
    } else {
        const correctMassage = boxTooltip.find(item => item.name === el.name);

        if(correctMassage) {
            tooltipFactory.removeTooltip(correctMassage.id)
        }        
    }        
}
  

function onFocus(event) {    
    const el = event.target;    
    const oldTooltipIndex = boxTooltip.findIndex(item => item.name === el.name);
    if (oldTooltipIndex !== -1) {
        tooltipFactory.removeTooltip(boxTooltip[oldTooltipIndex].id);
        boxTooltip.splice(oldTooltipIndex, 1);
    }

}

