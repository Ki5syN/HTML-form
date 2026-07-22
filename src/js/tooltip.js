export class Tooltip {
    constructor(){
        this._tooltips = [];
    }

    showTooltip (message, element){
        let tooltipElement = document.createElement('div'); 

        tooltipElement.classList.add('form-error')
        
        
        tooltipElement.textContent = message; 
        let id = performance.now();

        document.body.append(tooltipElement)     
        
        const {left, top}  = element.getBoundingClientRect()

        
        tooltipElement.style.left = left + tooltipElement.offsetWidth/3 +'px'
        tooltipElement.style.top = top - tooltipElement.offsetHeight - 5 +  'px'

        this._tooltips.push({
            id,
            element: tooltipElement
        })

        return id       

    }

    removeTooltip(id){
        const tooltip = this._tooltips.find(el => el.id === id )

        tooltip.element.remove()

        this._tooltips = this._tooltips.filter(el => el.id !== id )

    }
} 