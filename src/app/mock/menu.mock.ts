export interface MenuItem {
  id: string;
  title: string;
  value: number;
  hint?: string;
}

export interface selectableMenuItem{
  selected: boolean;
  value: number,
  id: string
}

export interface MenuSection {
  id: string;
  title: string;
  description?: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'landing',
    title: 'Лендинг',
    description: 'Одностраничный сайт для продукта/услуги',
    items: [
      { id: 'landing-brief', title: 'Сбор требований и бриф', value: 500, hint: 'Созвон + фиксация задач' },
      { id: 'landing-wireframe', title: 'Прототип (wireframe)', value: 900, hint: 'Черновая структура страниц' },
      { id: 'landing-ui', title: 'UI-дизайн 1 страницы', value: 1400, hint: 'Цвета, типографика, компоненты' },
      { id: 'landing-layout', title: 'Адаптивная вёрстка', value: 1600, hint: 'Desktop + mobile' },
      { id: 'landing-form', title: 'Форма заявки', value: 700, hint: 'Валидация + сообщение об успехе' },
    ],
  },
  {
    id: 'corporate',
    title: 'Корпоративный сайт',
    description: 'Несколько страниц + базовая структура',
    items: [
      { id: 'corp-structure', title: 'Структура и навигация', value: 800, hint: 'Меню, разделы, маршруты' },
      { id: 'corp-pages', title: 'Шаблон страниц (до 5)', value: 1800, hint: 'Главная, О нас, Услуги, Контакты...' },
      { id: 'corp-components', title: 'UI-kit компонентов', value: 1200, hint: 'Кнопки, карточки, формы' },
      { id: 'corp-seo', title: 'Базовая SEO-разметка', value: 600, hint: 'meta, заголовки, семантика' },
      { id: 'corp-analytics', title: 'Подключение аналитики', value: 500, hint: 'События/просмотры' },
    ],
  },
  {
    id: 'shop',
    title: 'Интернет-магазин',
    description: 'Каталог, корзина, оформление заказа (без бэка)',
    items: [
      { id: 'shop-catalog', title: 'Каталог товаров', value: 1600, hint: 'Список + карточка товара' },
      { id: 'shop-filters', title: 'Фильтры и сортировка', value: 1100, hint: 'Цена, категории, популярность' },
      { id: 'shop-cart', title: 'Корзина', value: 1300, hint: 'Добавить/удалить/кол-во' },
      { id: 'shop-checkout', title: 'Оформление заказа', value: 1200, hint: 'Форма + итог' },
      { id: 'shop-favorites', title: 'Избранное', value: 700, hint: 'Список понравившихся товаров' },
    ],
  },
  {
    id: 'mobile',
    title: 'Мобильное приложение',
    description: 'Прототипирование и базовый UI (без разработки)',
    items: [
      { id: 'mob-userflows', title: 'User Flow', value: 900, hint: 'Сценарии и переходы' },
      { id: 'mob-prototype', title: 'Кликабельный прототип', value: 1500, hint: 'Figma/аналог' },
      { id: 'mob-ui-screens', title: 'UI-экраны (до 8)', value: 2200, hint: 'Онбординг, профиль, списки' },
      { id: 'mob-design-system', title: 'Мини дизайн-система', value: 1300, hint: 'Типографика, цвета, компоненты' },
      { id: 'mob-handoff', title: 'Передача в разработку', value: 600, hint: 'Гайды, состояния, спецификации' },
    ],
  },
];
