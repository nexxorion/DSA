let num = 12345;
let reverse = 0;

while(num>0){
    let lastDigit = num % 10;
    reverse = reverse*10 + lastDigit;
    num = Math.floor(num/10);

}

console.log(reverse)