// Example To be Solved :
//Input : [3,7,2,9,1]
//output: 9

let arr=[3,7,2,9,1,]
let max = arr[0];

for( let i=1; i<arr.length ; i++){
    if (arr[i]>max){
        max=arr[i];
    }
}
console.log(max);

// reduces the time complexity and space complexity
