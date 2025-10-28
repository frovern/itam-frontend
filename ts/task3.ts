// Создай универсальную функцию
// function wrap(value) {
//   return { value };
// }

function wrap<T> (value:T): {value: T} {
    return {value};
}