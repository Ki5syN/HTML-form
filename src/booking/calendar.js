// src/js/calendar.js
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { Russian } from "flatpickr/dist/l10n/ru.js";


export function initCalendar() {

    const departureInput = document.querySelector("#date-departure");
    const returnInput = document.querySelector("#return-data");
    
    if (!departureInput || !returnInput) return;

    
const departurePicker = flatpickr(departureInput, {
        locale: Russian,
        dateFormat: "d.m.Y",
        minDate: "today",
        onChange: function(selectedDates, dateStr) {
            if (returnPicker) {                
                returnPicker.set("minDate", dateStr);            
            }
        }
});

const returnPicker = flatpickr(returnInput, {
        locale: Russian,
        dateFormat: "d.m.Y",
        minDate: "today",
        onChange: function() {
           
        }
    });
}
