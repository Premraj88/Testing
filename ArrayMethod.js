//Student management system
//Im doing changes here for github testing(23/6/2026 10.47am)
//Trying the pull operations (23/6/2026 10.56am)
//Im doing this branch testing (23/6/2026 11.31am)


//marks
//const marks = [45, 60, 75, 30, 90];
//example marks of students
//Student 1 = 45
//Student 2 = 60
//Student 3 = 75
//Student 4 = 30
//Student 5 = 90


//ARRAY FUNCTION 1: MAP()
//PURPOSE TO USE MAP(): TRANSFORM EVERY ELEMENT INTO SOMETHING ELSE.
//SYNTAX: 
// array.map((element) => {
    //return newValue;
//});

// EXAMPLE: ADD 5 BONUS MARKS TO EVERY STUDENT
//const marks = [45, 60, 75, 30, 90];
//const newMarks = marks.map(marks => marks + 5);
//console.log("This is map() array function and the output is " + newMarks);



//ARRAY FUNCTION 2: FILTER()
//PURPOSE TO USE FILTER(): KEEPS ONLY  ITEMS THAT MATCH A CONDITION.
//SYNTAX: 
//array.filter((element) => {
//   return condition;
//});

//EXAMPLE: SHOW ONLY STUDENTS WHO PASSED
//const marks = [45, 60, 75, 30, 90];
//const passed = marks.filter(mark => mark >= 50);
//console.log("This is filer() array function and the output is " + passed);



//ARRAY FUNCTION 3: SORT()
//PURPOSE: ARRANGE ITEMS IN ORDER.
//SYNTAX: array.sort((a, b) => a - b);

//EXAMPLE: ARRANGE MARKS IN ASCENDING ORDER
//const marks = [45, 60, 75, 30, 90];
//marks.sort((a,b) => a - b);
//console.log("This is sort() array method and the output is " + marks);



//ARRAY FUNCTION 4: forEach()
//PURPOSE: USED TO PERFORM AN ACTIN ON EVERY ELEMENT IN AN ARRAY.
//SYNTAX:
//array.forEach((element) => {
    // code to execute
//});

//SYNTAX WITH INDEX:
//array.forEach((element, index) => {
    // code to execute
//});

//EXAMPLE: PRINT ALL THE ELEMENTS IN THE ARRAY.
//const marks =[45, 60, 75, 30, 90];
//marks.forEach(mark => {
  //  console.log("This is forEach() array method and the output is " + mark);
//});



//ARRAY FUNCTION 5: REDUCE()
//PURPOSE: CONVERTY MANY VALUES INTO ONE VALUE.
//SYNTAX:
//array.reduce((accumulator, currentValue) => {
  //  return result;
//}, initialValue);

//EXAMPLE: CALCULATE TOTAL MARKS
//const marks = [45, 60, 75, 30, 90];
//const total = marks.reduce(
//    (sum, mark) => sum + mark, 0
//);

//console.log("This is reduce() array method and the output is " + total);



//ARRAY FUNCTION 6: FIND()
//PURPOSE: FIND THE FIRST ELEMENT THAT MATCHES
//SYNTAX:
//Array.find((element) => 
//{
//    return condition;
//});

//EXAMPLE: FIND THE FIRST STUDENT WHO SCORED ABOVE 70
//const marks = [45, 60, 75, 30, 90];
//const result = marks.find(mark => mark > 70);
//console.log("This is find() array method and the output is  " +  result);




//ARRAY FUNCTION 7: SOME()
//PURPOSE: CHECK IF AT LEAST ONE ITEM MATCHES
//SYNTAX:
//Array.some((element) => {
//    return condition;
//});

//EXAMPLE: ANY STUDENT SCORED ABOVE 80
//const marks = [45, 60, 75, 30, 90];
//const result = marks.some(mark => mark > 80);
//console.log("This is some() array method and the output is " + result);



//ARRAY FUNCTION 8: EVERY()
//PURPOSE: CHECK IF ALL ITEMS MATCH
//SYNTAX:
//Array.every((element) => {
//    return condition;
//});

//EXAMPLE: DID ALL STUDENTS PASS?
//const marks = [45, 60, 75, 30, 90];
//const result = marks.every(mark => mark >= 50);
//console.log("This is every() array method and the output is " + result);



//ARRAY FUNCTION 9: INCLUDES()
//PURPOSE: CHECK WHETHER A VALUE EXISTS
//SYNTAX: array.includes(value);

//EXAMPLE: IS 75 INSIDE THE ARRAY?
//const marks = [45, 60, 75, 30, 90];
//console.log("This is included() arrray method and the output is " + marks.includes(75));



//ARRAY FUNCTION 10: FLAT()
//PURPOSE: FLATTERN NESTED ARRAYS
//SYNTAX: array.flat();

//EXAMPLE:
//const numbers = [1, 2, [3, 4]];
//const result = numbers.flat();
//console.log("This is flat() array method and the output is " + result);




//ARRAY FUNCTION 11: flatMap()
//PURPOSE: MAP() + FLAT()
//SYNTAX: array.flatMap(callback);

//EXAMPLE:
//const numbers = [1, 2, 3];
//const result = numbers.flatMap(num => [num, num * 2]);
//console.log("This is flatMap() array method and the ouput is " + result);




//ARRAY FUNCTION 12: SLICE()
//PURPOSE: COPY PART OF AN ARRAY
//SYNTAX: array.slice(start,end);

//EXAMPLE:
//const marks = [45, 60, 75, 30, 90];
//const result = marks.slice(1,4);
//console.log("This is the slice() method array and the output is " + result);




//ARRAY FUNCTION 13: SPLICE()
//PURPOSE: ADD OR REMOVE ITEMS FROM THE ORIGINAL ARRAY
//SYNTAX (ADD): array.splice(start, deleteCount);
//SYNTAX (REMOVE): array.splice(start, 0, newItem);

//EXAMPLE: REMOVE 2 ITEMS
//const marks = [45, 60, 75, 30, 90];
//marks.splice(1,2);
//console.log("This is the splice() array method and the output is " + marks);



const marks = [45, 60, 75, 30, 90, null, "98", "ABC", "abc"];

console.log("Original Marks:", marks);

// map()
const newMarks = marks.map(mark => {
    if (typeof mark === "number") {
        return mark + 5;
    }

    return undefined;
});

console.log("map():", newMarks);

// filter()
const filteredMarks = marks.filter(mark => {
    if (typeof mark === "number") {
        return true;
    }
    return false;
});

console.log("filter():", filteredMarks);


// sort()
const sorted = [...marks].sort((a, b) => a - b);
console.log("sort():", sorted);

// reduce()
const total = marks.reduce((sum, mark) => sum + mark, 15);
console.log("reduce():", total);

// find()
const found = marks.find(mark => mark > 70);
console.log("find():", found);

// some()
const some = marks.some(mark => mark >= 50);
console.log("some():", some);

// every()
const every = marks.every(mark => mark >= 50);
console.log("every():", every);

// includes()
console.log("includes():", marks.includes("98"));

// slice()
console.log("slice():", marks.slice(1, 4));

// splice()
const spliceMarks = [...marks];
spliceMarks.splice(1, 2);
console.log("splice():", spliceMarks);

// forEach()
console.log("forEach():");
marks.forEach(mark => {
    console.log(mark);
});




