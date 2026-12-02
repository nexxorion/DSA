let num = 141;
let original = num;
let reverse = 0
    
     while(num>0){
        let LastDigit=num%10;
        reverse=reverse*10+LastDigit
        num=Math.floor(num/10)
     }