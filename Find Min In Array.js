let arr=[56784321]
let min=[0]

for (let i=1; i<arr.length; i++){
    if(arr[i]<min){
        min=arr[i]
    }
}
console.log(min);


// reduces the time complexity and space complexity ......
// time complexity (0)n && Space Complexity 0(1)n
