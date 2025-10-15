let a = { x: 1, y: 2};
let b = { x: 3, y: 4};
let c = { x: 5, y: 6 };
let d = [a, b, c, "hello", "12345", "%%"];
console.log(d);                                       
d.splice (4);
console.log(d);