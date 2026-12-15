// Problem : Rotate an Array Right by `k` Steps (In-Place)
// Solution : Reversal Algorithm (Three Two-Pointer Reversals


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

Reverse(arr,0,k-1);
Reverse(arr,k,arr.length-1);
Reverse(arr,0,arr.length-1);


console.log(arr)