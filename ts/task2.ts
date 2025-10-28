// Определи тип Product с полями:
// id: number
// title: string
// price: number 
// Определи тип DiscountedProduct, который расширял бы базовый продукт, добавляя поля связанные со скидками.
// Создай переменную item типа DiscountedProduct и присвой ей объект.

type Product = {
    id: number
    title: string
    price: number 
}

type DiscountedProduct = Product & {
    sizeDiscount: number
}

const item: DiscountedProduct = {
    id: 1,
    title: 'Milk',
    price: 100,
    sizeDiscount: 0.15
}

