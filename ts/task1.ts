// Определи интерфейс ApiResponse<T>, описывающий ответ от сервера:
// {
//   data: ...;
//   status: ...;
//   message: ...;
//   ...
// }
// Обязательно сделай какие-то поля оциональными, и чтобы какие-то могли быть null
// Создай переменную response типа ApiResponse<User> (также потребуется создать user)

interface ApiResponse<T> {
    data: T;
    status: 'ok' | 'error' | 'warning';
    success: boolean;
    error?: number;  
    errorMessage?: string; 
}

type User = {
    name:string;
    age:number;
    hasJob: boolean;
}

const response: ApiResponse<User> = {
    data: {
        name: 'Ivan',
        age: 20,
        hasJob: true
    },
    status: 'ok',
    success: true
}