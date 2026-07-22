import { errorSL } from "./shoppingList-error"
import { Tooltip } from "../js/tooltip"

const shoppingList = document.getElementById('shoppingList')

const tooltipFactory = new Tooltip()

const targetList = []
const arhiveErrors = []


let popup;
let index = null;

shoppingList.addEventListener('click', onClick)
shoppingList.addEventListener('submit', onSubmit)
shoppingList.addEventListener('input', onInput, true);

function renderField (){
    let list = shoppingList.querySelector('.shoppingList-list');
    list.innerHTML = '';
    
    [...targetList].forEach(el => {

        let listBox = document.createElement('li');
        listBox.classList.add('list-item');

        let listInfoBlock = document.createElement('div');
        listInfoBlock.classList.add('item-info');

        let listName = document.createElement('span');
        listName.classList.add('namePosition');
        listName.textContent = el.product;

        let listPrice = document.createElement('span');
        listPrice.classList.add('price');
        listPrice.textContent = el.price;        

        let btnControlBox = document.createElement('div');
        btnControlBox.classList.add('btn-box');

        let btnEdit = document.createElement('div');
        btnEdit.classList.add('shoppingList-btn', 'edit');

        let btnDelete = document.createElement('div');
        btnDelete.classList.add('shoppingList-btn', 'delete');

        listInfoBlock.append(listName , listPrice)
        btnControlBox.append(btnEdit, btnDelete);
        listBox.append(listInfoBlock , btnControlBox)
        list.append(listBox);     
    })
}    

export function onClick (event) {    
    const add = document.querySelector('.addItem');
    popup = document.querySelector('.shoppingList-popup');
    if(event.target.closest('.addItem')) {
        popup.classList.remove('hidden');
        return;
    }

    if(event.target.closest('.cancel')){
        popup.classList.add('hidden');
        return;
    }  


    const isDelete = event.target.classList.contains('delete');
    const isEdit = event.target.classList.contains('edit');
    if (!isDelete && !isEdit) return;

    
    let list = event.target.closest('.list-item')
    let name = list.querySelector('.namePosition').textContent;
    let price  = list.querySelector('.price').textContent;    

    index = targetList.findIndex (el => {
        return el.product === name && el.price === price
    })

    if(isDelete){
        if (index !== -1) {
            targetList.splice(index, 1);
            index = null;
        };

        index = 0;

        renderField();
        return;
    }

     if(isEdit){

        const form = document.querySelector('.popup');

        form.elements['product'].value = name;
        form.elements['price'].value = price;

        popup.classList.remove('hidden');

     }         
    
};

export function onSubmit (event) {
   event.preventDefault()

   arhiveErrors.forEach((message) => {
        tooltipFactory.removeTooltip(message.id)
   })

    arhiveErrors.length = 0; 

    const form = document.querySelector('.popup');
    
    const elements = form.elements;

    [...elements].forEach(element => {
     const errorKind  = Object.keys(ValidityState.prototype).find(key => element.validity[key])
     if (errorKind === 'valid') return;

     const errorMessage = errorSL[element.name][errorKind]     
     
     arhiveErrors.push({
        id: tooltipFactory.showTooltip(errorMessage, element ),
        name: element.name 
     })
     
    })

    if(arhiveErrors.length !== 0) return;

    const formData  = new FormData(form);
    const newObject = Object.fromEntries(formData.entries());

    if(index !== null) {
         targetList[index] = newObject; 
         index = 0;     

    } else {
        targetList.push(newObject);
    }

    form.reset();

    popup.classList.add('hidden');

    renderField ()   

   }  

function onInput (event) {
    const el = event.target;
    if(!el.name || el.tagName !== 'INPUT') return;

    const errorIndex  = arhiveErrors.findIndex(element => element.name === el.name);

    if(errorIndex === -1) return;

    tooltipFactory.removeTooltip(arhiveErrors[errorIndex].id)
    arhiveErrors.splice(errorIndex, 1);
}







   



   