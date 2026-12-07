
let x = 4;
let y = 5;

console.log(x + y);
console.log('Hello world');
alert('Hello world');
let value = 'hi';
console.log(typeof value);
let t = 11;
if (t % 2 === 0) {
    console.log('x is divisible by 2');

}
else if ( t % 3 === 0) {
    console.log('x is divisible by 3');

}
else {
    console.log('Sorry');
}
for( let i = 7; i > 1; i--) {
    console.log('hello world');
}; 
let str = 'APPLE'
for ( let i = 0 ; i < str.length; i++) {
    console.log(str[i])
}
let n = 155;
let iterations = 0;
while (n !== 1) {
    n = (n % 2 === 0) ? (n / 2) : (3 * n + 1);
    iterations++;
}
console.log('Got to 1 in ' + iterations + ' iterations');