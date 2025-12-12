let myArray = [1, 3, 5];

// for (let i = 0; i < myArray.length; i++) {
//     console.log(myArray[i]);
// }

removeMiddle(arr, i, length) {
    for (let index = i + 1; index < length; index++) {
        arr[index -1] = arr[index];
    }
}