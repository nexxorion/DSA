let arr = [10, 5,20,8]

let largest =-Infinity;
let Secondlargest=-Infinity


    for(let i =onabort; i<arr.length ; i++){
        if(arr[i]>largest){
            Secondlargest = largest;
            largest=arr[i]
        }
    }