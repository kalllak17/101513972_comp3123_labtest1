// Arkadii Akopian 101513972
// Question 1

const mixedArray = ["PIZZA", 10, true, 25, false, "Wings"];

lowerCaseWords(mixedArray)
    .then(results => {
        console.log(results);
    })
    .catch(err => {
        console.log(err);
    })

async function lowerCaseWords(arr) {
    return arr
        .filter(word => typeof word === 'string')
        .map(word => word.trim().toLowerCase())
}

