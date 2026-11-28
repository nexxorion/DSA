class MyArray {
    constructor(){
        this.length = 0;
        this.data = {};

    }



push(item){
    this.data[this.length]= item ;
    this.length ++ ;
return this.length;
}
    }


const myNewArray = new MyArray();
myNewArray.push("Iphone");
myNewArray.push("Vertu");
myNewArray.push("Samsung");

console.log(myNewArray);