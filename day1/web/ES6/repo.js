let repo = function() {
    let fn1 = function(data) {
        console.log("This is function 1 with data: " + data);
    }
    let fn2 = function(data) {
        console.log("This is function 2 with data: " + data);
    }
    return {
        fn1: fn1,
        fn2: fn2
    }
}();

//ES6 module
export function fn1(data) {
    console.log("This is function 1 with data: " + data);
}