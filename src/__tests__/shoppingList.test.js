/**
 * @jest-environment jsdom
 */

describe('Тестирование списка покупок shoppingList.js', () => {
  let shoppingListContainer;
  let popupElement;
  let listElement;

  beforeEach(async () => {
    
    jest.resetModules();

   
    document.body.innerHTML = `
      <div id="shoppingList">
        <button class="addItem">Добавить товар</button>
        
        <ul class="shoppingList-list">
          <!-- Сюда функция renderField будет рендерить элементы -->
        </ul>

        <div class="shoppingList-popup hidden">
          <form class="popup">
            <input name="product" id="productInput" required />
            <input name="price" id="priceInput" required />
            <button type="submit" class="save">Сохранить</button>
            <button type="button" class="cancel">Отмена</button>
          </form>
        </div>
      </div>
    `;

    shoppingListContainer = document.getElementById('shoppingList');
    popupElement = document.querySelector('.shoppingList-popup');
    listElement = document.querySelector('.shoppingList-list');

    
    jest.mock('../shoppingList/shoppingList-error.js', () => ({
      errorSL: {
        product: { valueMissing: 'Введите название товара' },
        price: { valueMissing: 'Введите цену' }
      }
    }), { virtual: true });

    jest.mock('../js/tooltip.js', () => ({
      Tooltip: jest.fn().mockImplementation(() => ({
        showTooltip: jest.fn().mockReturnValue('mock-id-sl'),
        removeTooltip: jest.fn()
      }))
    }), { virtual: true });

    
    await import('../shoppingList/shoppingList.js');
  });

  
  describe('Функция onClick (Управление окном и списком)', () => {

    test('Должен открывать popup при клике на кнопку .addItem', () => {
      const btnAdd = shoppingListContainer.querySelector('.addItem');
      
      expect(popupElement.classList.contains('hidden')).toBe(true);

      btnAdd.click();

      expect(popupElement.classList.contains('hidden')).toBe(false);
    });

    test('Должен закрывать popup при клике на кнопку .cancel', () => {
      const btnAdd = shoppingListContainer.querySelector('.addItem');
      const btnCancel = shoppingListContainer.querySelector('.cancel');
      
      btnAdd.click();
      expect(popupElement.classList.contains('hidden')).toBe(false);

      btnCancel.click();

      expect(popupElement.classList.contains('hidden')).toBe(true);
    });
  });

 
  describe('Функция onSubmit (Добавление и валидация)', () => {

    test('Должен предотвращать стандартное поведение отправки формы', () => {
      const btnAdd = shoppingListContainer.querySelector('.addItem');
      
      btnAdd.click();
      
      const mockEvent = { preventDefault: jest.fn() };
      
      
      const { onSubmit } = require('../shoppingList/shoppingList.js');
      
      
      onSubmit(mockEvent);

      
      expect(mockEvent.preventDefault).toHaveBeenCalled();
    });

    test('Должен добавлять новый элемент в DOM дерево при отправке заполненной формы', () => {
      const btnAdd = shoppingListContainer.querySelector('.addItem');
      const form = shoppingListContainer.querySelector('.popup');
      
      
      btnAdd.click();

      
      form.elements['product'].value = 'Хлеб';
      form.elements['price'].value = '50';

      
      const mockEvent = { preventDefault: jest.fn() };
      const { onSubmit } = require('../shoppingList/shoppingList.js');
      onSubmit(mockEvent);

      
      const items = listElement.querySelectorAll('.list-item');
      expect(items.length).toBe(1);

      
      const firstItem = items[0];
      expect(firstItem.querySelector('.namePosition').textContent).toBe('Хлеб');
      expect(firstItem.querySelector('.price').textContent).toBe('50');
    });
  });
});
