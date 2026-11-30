// Дані каталогу: кожен об'єкт — набір props для компонента GoodsCard
import whey from './assets/goods/whey.svg';
import isolate from './assets/goods/isolate.svg';
import casein from './assets/goods/casein.svg';
import gainer from './assets/goods/gainer.svg';
import creatine from './assets/goods/creatine.svg';
import glutamine from './assets/goods/glutamine.svg';
import bcaa from './assets/goods/bcaa.svg';
import preworkout from './assets/goods/preworkout.svg';

const goods = [
    { id: 1, image: whey, name: 'Сироватковий протеїн, шоколад', category: 'Протеїн', weight: '908 г', price: 1450 },
    { id: 2, image: isolate, name: 'Ізолят сироваткового протеїну, ваніль', category: 'Протеїн', weight: '900 г', price: 2100 },
    { id: 3, image: casein, name: 'Казеїн міцелярний, печиво', category: 'Протеїн', weight: '900 г', price: 1890 },
    { id: 4, image: gainer, name: 'Гейнер для набору маси, банан', category: 'Гейнер', weight: '3 кг', price: 1650 },
    { id: 5, image: creatine, name: 'Креатин моногідрат', category: 'Креатин', weight: '300 г', price: 690 },
    { id: 6, image: glutamine, name: 'L-глютамін', category: 'Амінокислоти', weight: '300 г', price: 720 },
    { id: 7, image: bcaa, name: 'BCAA 2:1:1, кавун', category: 'Амінокислоти', weight: '400 г', price: 890 },
    { id: 8, image: preworkout, name: 'Передтренувальний комплекс, ягоди', category: 'Передтрен', weight: '300 г', price: 1150 }
];

export default goods;
