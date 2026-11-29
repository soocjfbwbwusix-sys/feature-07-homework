// Homework 8

console.log("Homework 8");



// 3. Создаём объект с личными данными

const userProfile = {
  name: "ahi0102",
  surname: "garovinof",
  age: 18,
  email: "gpeisd@gmail.com",
  job: "Student",
  country: "Russia",
  city: "ufa",
  language: "Russian",
};

console.log(userProfile);

// 4. Создаём объект автомобиля

const carInfo = {
  brand: "BMW",
  model: "M6  Gran Coupe",
  year: 2023,
  color: "black",
  transmission: "automatic",
};

// Добавляем владельца автомобиля

carInfo.owner = userProfile;

console.log(carInfo);

// 5. Проверяем максимальную скорость автомобиля

function checkMaxSpeed(carInfo) {
  if ("maxSpeed" in carInfo) {
    return;
  }

  carInfo.maxSpeed = 300;
}

// Вызываем функцию

checkMaxSpeed(carInfo);

console.log(carInfo);

// 6. Получаем значение свойства объекта

function showObjValue(object, key) {
  console.log(object[key]);
}

// Вызываем функцию

showObjValue(carInfo, "brand");
showObjValue(carInfo, "model");
showObjValue(carInfo, "maxSpeed");

// 7. Создаём массив продуктов

const products = [
  "Ноутбук",
  "Телефон",
  "Наушники",
  "Клавиатура",
  "Мышь",
];

console.log(products);

// 8. Создаём массив автомобилей

const carList = [
  {
    brand: "BMW",
    model: "M5 F90",
    year: 2023,
    color: "black",
    transmission: "automatic",
  },
  {
    brand: "Mercedes-Benz",
    model: "E63 AMG",
    year: 2022,
    color: "white",
    transmission: "automatic",
  },
  {
    brand: "Porsche",
    model: "911 GT3",
    year: 2024,
    color: "red",
    transmission: "automatic",
  },
];

// Добавляем ещё один автомобиль в конец массива

carList.push({
  brand: "Audi",
  model: "RS7",
  year: 2023,
  color: "grey",
  transmission: "automatic",
});

console.log(carList);

// 9. Создаём второй массив автомобилей

const superCarList = [
  {
    brand: "Bugatti",
    model: "Chiron",
    year: 2022,
    color: "blue",
    transmission: "automatic",
    circulation: "limited",
  },
  {
    brand: "Lamborghini",
    model: "Aventador",
    year: 2021,
    color: "yellow",
    transmission: "automatic",
    circulation: "limited",
  },
  {
    brand: "Ferrari",
    model: "SF90",
    year: 2024,
    color: "red",
    transmission: "automatic",
    circulation: "limited",
  },
];

console.log(superCarList);

// Объединяем два массива в один

const allCars = [...carList, ...superCarList];

console.log(allCars);

// 10. Добавляем свойство isRare автомобилям

function getRareCars(cars) {
  return cars.map((car) => {
    return {
      ...car,
      isRare: car.circulation === "limited" ? true : false,
    };
  });
}

// Вызываем функцию

const updatedAllCars = getRareCars(allCars);

console.log(updatedAllCars);