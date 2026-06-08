export type Lang = 'ru' | 'en';

export interface ReviewItem {
  author: string;
  text: string;
}

export interface Translations {
  logoName: string;
  logoSub: string;
  langSwitch: string;
  nav: {
    home: string;
    standard: string;
    pro: string;
    portfolio: string;
    reviews: string;
  };
  home: {
    greeting: string;
    bio: string[];
    instagramNote: string;
    instagramBtn: string;
  };
  standard: {
    title: string;
    subtitle: string;
    backLabel: string;
    cards: Array<{
      name: string;
      price: string;
      features: string[];
    }>;
    note: string;
    cta: string;
  };
  pro: {
    title: string;
    subtitle: string;
    backLabel: string;
    cards: Array<{
      name: string;
      price: string;
      features: string[];
    }>;
    note: string;
    cta: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    backLabel: string;
    labels: string[];
  };
  reviews: {
    title: string;
    subtitle: string;
    backLabel: string;
    items: ReviewItem[];
  };
}

const ru: Translations = {
  logoName: 'СОНЯ',
  logoSub: 'фотограф',
  langSwitch: 'EN',
  nav: {
    home: 'ГЛАВНАЯ',
    standard: 'ТАРИФ СТАНДАРТ',
    pro: 'ТАРИФ ПРО',
    portfolio: 'ПОРТФОЛИО',
    reviews: 'ОТЗЫВЫ',
  },
  home: {
    greeting: 'Привет, я Соня',
    bio: [
      'Я фотограф, влюблённая в живой свет и настоящие эмоции.',
      'Снимаю людей такими, какие они есть — без лишних поз и надуманных сюжетов. Мой стиль — нежный, атмосферный, с теплом внутри.',
      'Если тебе близко то, что ты видишь — приходи на съёмку.',
    ],
    instagramNote: 'Запись на съёмку — через Instagram',
    instagramBtn: 'Перейти в Instagram',
  },
  standard: {
    title: 'Тариф Стандарт',
    subtitle: 'идеально для первой съёмки',
    backLabel: '← Главная',
    cards: [
      {
        name: 'Стандарт',
        price: '...',
        features: [
          'Продолжительность: ...',
          'Количество обработанных фото: ...',
          'Локация: ...',
          'Срок сдачи: ...',
        ],
      },
    ],
    note: 'Запись через Instagram',
    cta: 'Записаться',
  },
  pro: {
    title: 'Тариф Про',
    subtitle: 'для тех, кто хочет большего',
    backLabel: '← Главная',
    cards: [
      {
        name: 'Про',
        price: '...',
        features: [
          'Продолжительность: ...',
          'Количество обработанных фото: ...',
          'Локация: ...',
          'Образы: ...',
          'Срок сдачи: ...',
        ],
      },
    ],
    note: 'Запись через Instagram',
    cta: 'Записаться',
  },
  portfolio: {
    title: 'Портфолио',
    subtitle: 'избранные работы',
    backLabel: '← Главная',
    labels: ['фото 1', 'фото 2', 'фото 3', 'фото 4', 'фото 5', 'фото 6'],
  },
  reviews: {
    title: 'Отзывы',
    subtitle: 'что говорят клиенты',
    backLabel: '← Главная',
    items: [
      {
        author: 'Аня',
        text: 'Потрясающая съёмка! Соня умеет создать атмосферу, в которой чувствуешь себя абсолютно расслабленно. Результат превзошёл все ожидания.',
      },
      {
        author: 'Катя',
        text: 'Лучший фотограф, с которым я работала. Очень внимательный подход, красивые кадры, приятная обработка — всё на высшем уровне.',
      },
      {
        author: 'Маша',
        text: 'Спасибо за незабываемые фото! Всем советую — это было что-то волшебное. Обязательно приду ещё раз.',
      },
    ],
  },
};

const en: Translations = {
  logoName: 'SONYA',
  logoSub: 'photographer',
  langSwitch: 'RU',
  nav: {
    home: 'HOME',
    standard: 'STANDARD PACKAGE',
    pro: 'PRO PACKAGE',
    portfolio: 'PORTFOLIO',
    reviews: 'REVIEWS',
  },
  home: {
    greeting: "Hi, I'm Sonya",
    bio: [
      "I'm a photographer in love with natural light and real emotions.",
      'I capture people as they are — without forced poses or staged stories. My style is soft, atmospheric, and full of warmth.',
      'If you feel a connection with what you see — come shoot with me.',
    ],
    instagramNote: 'Book a session through Instagram',
    instagramBtn: 'Go to Instagram',
  },
  standard: {
    title: 'Standard Package',
    subtitle: 'perfect for a first shoot',
    backLabel: '← Home',
    cards: [
      {
        name: 'Standard',
        price: '...',
        features: [
          'Duration: ...',
          'Edited photos: ...',
          'Location: ...',
          'Delivery time: ...',
        ],
      },
    ],
    note: 'Book via Instagram',
    cta: 'Book Now',
  },
  pro: {
    title: 'Pro Package',
    subtitle: 'for those who want more',
    backLabel: '← Home',
    cards: [
      {
        name: 'Pro',
        price: '...',
        features: [
          'Duration: ...',
          'Edited photos: ...',
          'Location: ...',
          'Outfits: ...',
          'Delivery time: ...',
        ],
      },
    ],
    note: 'Book via Instagram',
    cta: 'Book Now',
  },
  portfolio: {
    title: 'Portfolio',
    subtitle: 'selected works',
    backLabel: '← Home',
    labels: ['photo 1', 'photo 2', 'photo 3', 'photo 4', 'photo 5', 'photo 6'],
  },
  reviews: {
    title: 'Reviews',
    subtitle: 'what clients say',
    backLabel: '← Home',
    items: [
      {
        author: 'Anna',
        text: 'An amazing shoot! Sonya creates an atmosphere where you feel completely at ease. The result exceeded all expectations.',
      },
      {
        author: 'Kate',
        text: 'The best photographer I have ever worked with. Very attentive, beautiful shots, lovely editing — everything at the highest level.',
      },
      {
        author: 'Maria',
        text: 'Thank you for the unforgettable photos! Highly recommend — it was something magical. I will definitely come back.',
      },
    ],
  },
};

export const translations: Record<Lang, Translations> = { ru, en };
