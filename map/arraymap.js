const numbers = [1, 2, 3, 4];

//array.map
const squares = numbers.map(num => num * num);//map

//[1,4,9,16]
console.log(squares);
console.log(numbers);


//Key Points:
//NON-DESTRCTIVE: "map" does not alter the original array; it returns a new array.
//ALWAYS RETURN an ARRAY: Even if the call back function returns h=undefined,
//                        the result is still a new array with undefined values.
//CALLBACK FUNCTION : The function provided to map can accept up to three arguments: the current 
//                     index and the array itself.
//Using "map" is a great way to apply transformations to each item in an array in a clean