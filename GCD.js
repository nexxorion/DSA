let a =12
let b=18

    while(b!==0){
        let reminder =a%b;
        a=b;
        b=reminder;
    }

    console.log("GCD IS:",a);    // OUTPUT : GCD IS: 6