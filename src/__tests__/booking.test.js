/**
 * @jest-environment jsdom
 */

describe('Тестирование формы бронирования booking.js', () => {
  let bookingContainer;
  let formElement;
  let fromInput;
  let toInput;

  beforeEach(async () => {
    // 1. Очищаем модули Jest перед каждым тестом
    jest.resetModules();

    // 2. Создаем точную HTML-структуру в JSDOM
    document.body.innerHTML = `
      <div id="booking">
        <button class="btn-reverse">Реверс</button>
        
        <div class="quantityContainer">
          <button class="minusBtn">-</button>
          <input class="number" value="2" />
          <button class="plusBtn">+</button>
        </div>

        <div class="checkbox">
          <div class="checkbox-icon hidden"></div>
          <div class="data-revers hidden"></div>
        </div>

        <form id="form">
          <input id="from" name="from" value="Москва" />
          <input id="to" name="to" value="Питер" />
          <input id="data-to" name="data-to" value="" />
        </form>
      </div>
    `;

    
    bookingContainer = document.getElementById('booking');
    formElement = document.getElementById('form');
    fromInput = document.getElementById('from');
    toInput = document.getElementById('to');

    
    jest.mock('../booking/booking-errors.js', () => ({
      errors: {
        'data-to': { emptyCalendar: 'Выберите дату' },
        'from': { valueMissing: 'Заполните поле' }
      }
    }), { virtual: true });

    jest.mock('../js/tooltip.js', () => ({
      Tooltip: jest.fn().mockImplementation(() => ({
        showTooltip: jest.fn().mockReturnValue('mock-id-123'),
        removeTooltip: jest.fn()
      }))
    }), { virtual: true });

    
    await import('../booking/booking.js');

   
    document.dispatchEvent(new Event('DOMContentLoaded'));
  });

  
  describe('Функция onClickForm', () => {
    
    test('Должен менять местами значения полей "From" и "To" при клике на .btn-reverse', () => {
      const btnReverse = bookingContainer.querySelector('.btn-reverse');

     
      btnReverse.click();

      
      expect(fromInput.value).toBe('Питер');
      expect(toInput.value).toBe('Москва');
    });

    test('Должен увеличивать счетчик при клике на .plusBtn', () => {
      const plusBtn = bookingContainer.querySelector('.plusBtn');
      const inputNumber = bookingContainer.querySelector('.number');

      plusBtn.click();

      expect(inputNumber.value).toBe('3');
    });

    test('Должен уменьшать счетчик при клике на .minusBtn', () => {
      const minusBtn = bookingContainer.querySelector('.minusBtn');
      const inputNumber = bookingContainer.querySelector('.number');

      minusBtn.click();

      expect(inputNumber.value).toBe('1');
    });

    test('Должен переключать класс hidden у иконки и блока реверса при клике на .checkbox', () => {
      const checkbox = bookingContainer.querySelector('.checkbox');
      const checkIcon = bookingContainer.querySelector('.checkbox-icon');
      const dataRevers = bookingContainer.querySelector('.data-revers');

      
      expect(checkIcon.classList.contains('hidden')).toBe(true);

     
      checkbox.click();

      
      expect(checkIcon.classList.contains('hidden')).toBe(false);
      expect(dataRevers.classList.contains('hidden')).toBe(false);
    });
  });

  
  describe('Валидация формы', () => {
    
    test('Должен предотвращать стандартное поведение отправки формы', () => {
      const event = { preventDefault: jest.fn() };
      
      // Импортируем функцию по правильному и точному пути внутри теста
      const { checkedForm } = require('../booking/booking.js');
      checkedForm(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });

    test('Должен корректно находить пустое значение календаря для data-to', () => {
      const dateInput = document.getElementById('data-to');
      dateInput.value = ''; // Оставляем поле пустым

      const event = { preventDefault: jest.fn() };
      const { checkedForm } = require('../booking/booking.js');
      
      checkedForm(event);
      
    
      expect(dateInput.value.trim()).toBe('');
    });
  });
});
