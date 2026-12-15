function Reverse(arr, start,end){
    // TWO Pointer 
    while (start < end){
    let temp = arr [start];
    arr[start]=arr[start]
    arr[end]=temp

    start++;
    end--;
}
}
let arr = [1,2,3,4,5]
let k=2;
k = k%arr.length // Edge Case Handle