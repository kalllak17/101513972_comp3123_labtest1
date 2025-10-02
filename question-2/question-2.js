// Arkadii Akopian 101513972
// Question 2

const resolvedPromise = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({message: "delayed success!"});
        }, 500);
    });
};

const rejectedPromise = () => {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject({error: "delayed exception!"});
        }, 500);
    });
};


resolvedPromise()
    .then((resolve) => {
        console.log(resolve);
    })
    .catch((err) => {
        console.error(err);
    })

rejectedPromise()
    .then((resolve) => {
        console.log(resolve);
    })
    .catch((err) => {
        console.error(err);
    })