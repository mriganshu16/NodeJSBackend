
//sync execution : example 1
/*
console.log("starting");
console.log("middle");
console.log("end");
*/

//async execution : example 2

const main = () => {
console.log("starting");
setTimeout(() => {
  console.log("middle");
}, 0);
console.log("end");

};

main();