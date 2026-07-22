import information from "./selectRoute-information.js";
import {Tooltip} from "../js/tooltip.js"

let selectRout  = document.getElementById('selectRoute')


selectRout.addEventListener('click', openRoute);

const arhiveInforamation = []
const tooltipFactory = new Tooltip;

function openRoute (event) {
    if(!event.target.closest('.route-button')){
        return;
    }

    let route = event.target.closest('.route');
    let text = route.querySelector('.text');

    if(!text.classList.contains('hidden')){
        text.classList.add('hidden')
        return;
    }

    let textAll = selectRout.querySelectorAll('.text')
    textAll.forEach(element => {
        element.classList.add('hidden')        
    });
          
    text.classList.remove('hidden');    
}





   

