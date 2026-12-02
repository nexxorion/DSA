let num = 1441;
let original = num;
let reverse = 0
    
     while(num>0){
        let LastDigit=num%10;
        reverse=reverse*10+LastDigit
        num=Math.floor(num/10)
     }
     if (original===reverse){
        console.log("The Number Is Palindrome")
     }
     else{
        console.log("The Number Is Not Palindrome")
     }