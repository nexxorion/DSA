// Problem : Reverse A Array In-Place
// Solution : Two pointer swap





let arr = [1,2,3,4,];
let start = 0;               // Left pointer at the start of the arraylet end = arr.length-1

while(start < end){
    let temp = arr[start]
    arr[start]=arr[end]
    arr[end]=temp


    start++
    end--
}

console.log(arr);