let arr = [10, 5,20,8]

let largest =-Infinity;
let Secondlargest=-Infinity


    for(let i= onabort ; i<arr.length ; i++){
        if(arr[i]>largest){
            Secondlargest = largest;
            largest=arr[i]
        }
        elseif( arr[i]>Secondlargest && arr [i] !== largest)
        {
            Secondlargest=arr[i];
        }
    }
    if( Secondlargest=== -Infinity){
        console.log("NO Second Largest Element in Array")
    }
    else{
        console.log("Second Largest Element Found")
    }