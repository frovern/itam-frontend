//Задание 1

function calculateGrade(students) {
    for (let student of students) {
        const key = 'average';
        const key2 = 'grade';
        let average = 0;
        for (let i = 0; i < student.scores.length; i++) {
            average += student.scores[i];
        }
        student[key] = Number.isInteger(average / student.scores.length) ? average / student.scores.length : (average / student.scores.length).toFixed(2);
        if (student[key] >= 90) {
            student[key2]= "A";
        } else if (student[key] >= 80) {
            student[key2] = "B";
        } else if (student[key] >= 70) {
            student[key2] = "C";
        } else {
            student[key2] = "F";
        }
    }
    return students;
}


//Задание 2
function filterProducts(products, filters) {
    if (!filters) {
        return products;
    }
    let arr = [];
    for (let product of products) {
        if (!filters.maxPrice &&  (product.category == filters.category)) {
            arr.push(product)
        } else if (!filters.category && (product.price <= filters.maxPrice)){
            arr.push(product)
        } else if ((product.price <= filters.maxPrice) && (product.category == filters.category)){
            arr.push(product)
        }
    }
    return arr;
}
