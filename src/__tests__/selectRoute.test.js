 /**
 @jest-environment jsdom
  */

describe('Тестирование  маршрутов', () => {
  let selectRouteContainer;

  beforeEach(async () => {
   
    jest.resetModules();

    
    document.body.innerHTML = `
      <div id="selectRoute">
        <div class="route" id="route1">
          <button class="route-button">Маршрут 1</button>
          <div class="text hidden">Описание 1</div>
        </div>
        <div class="route" id="route2">
          <button class="route-button">Маршрут 2</button>
          <div class="text hidden">Описание 2</div>
        </div>
      </div>
    `;

   
   jest.mock('../js/selectRoute-information.js', () => ({
    default: {} 
    }), { virtual: true });
    jest.mock('../js/tooltip.js', () => ({ Tooltip: jest.fn() }));

    
   await import('../selectRoute/selectRoute.js'); // Укажите правильный путь к вашему файлу
  });

  test('Должен открывать скрытый текст при клике на кнопку маршрута', () => {
    const route1 = document.getElementById('route1');
    const button1 = route1.querySelector('.route-button');
    const text1 = route1.querySelector('.text');

    button1.click();

   
    expect(text1.classList.contains('hidden')).toBe(false);
    
  });

  test('Должен закрывать другие открытые маршруты при выборе нового', () => {
    const text1 = document.querySelector('#route1 .text');
    const text2 = document.querySelector('#route2 .text');
    const button1 = document.querySelector('#route1 .route-button');
    const button2 = document.querySelector('#route2 .route-button');

    
    button1.click();
    expect(text1.classList.contains('hidden')).toBe(false);

    
    button2.click();

    
    expect(text1.classList.contains('hidden')).toBe(true);
    expect(text2.classList.contains('hidden')).toBe(false);
  });
});
