import './js/app.js'
import './css/style.css'
import './booking/booking.css'
import './selectRoute/selectRoute.css'
import './shoppingList/shoppingList.css'
import booking from './booking/booking.html'
import selectRoute from './selectRoute/selectRoute.html'
import shoppingList from './shoppingList/shoppingList.html'
import { onClick } from './shoppingList/shoppingList.js';
import { openRoute } from './selectRoute/selectRoute.js';
import {onClickForm, checkedForm} from './booking/booking.js'
import {initCalendar} from './booking/calendar.js'


document.getElementById('booking').innerHTML = booking;
document.getElementById('selectRoute').innerHTML = selectRoute;
document.getElementById('shoppingList').innerHTML = shoppingList;



document.addEventListener("DOMContentLoaded", () => {      
    initCalendar();  
    
});

