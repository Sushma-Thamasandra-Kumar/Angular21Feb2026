let x =1;
let y =2;
let z = { x, y };
console.log(z); // Output: { x: 1, y: 2 }
let family = {
    father : "John", 
    mother : "Jane",
}
let person = ({...family, brother : "Jack"});
console.log(person); // Output: { father: 'John', mother: 'Jane', brother: 'Jack' }


/*
Map
  proprties(size) and methods of map
  1. set(key, value) - adds a new key-value pair to the map
  2. get(key) - returns the value associated with the key
  3. has(key) - returns true if the key exists in the map, otherwise false
    4. delete(key) - removes the key-value pair from the map

    Set 
    proprties(size) and methods of set
    1. add(value) - adds a new value to the set
    2. has(value) - returns true if the value exists in the set, otherwise false
    3. delete(value) - removes the value from the set
    4. clear() - removes all values from the set
*/

/*
 split - splits a string into an array of substrings based on a specified separator
 join - joins the elements of an array into a string, using a specified separator
*/
let str = "Hello World";
let arr = str.split(" ");
console.log(arr);
let newStr = arr.join("-");
console.log(newStr); // Output: Hello-World