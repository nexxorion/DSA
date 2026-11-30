//input arr=[5,6,7,8,4,3,2,1,]
// output = 1


//-----------solution---------------


let arr=[5,6,7,8,4,3,2,1];
let min=arr[0];

for (let i=1; i<arr.length; i++){
    if(arr[i]< min){
        min=arr[i];
    }
}
console.log(min);


// reduces the time complexity and space complexity ......
// time complexity (0)n && Space Complexity 0(1)n
