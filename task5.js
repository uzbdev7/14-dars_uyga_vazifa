function numbers(n) { 
    let result = " ";

    while (n > 0) {
        let kaskad = n % 10;    
        result = (kaskad ** 2) + " " + result; 
        n = Math.floor(n / 10);    
    }
    return result;
}
console.log(numbers(34546)); 
console.log(numbers(67687)); 
console.log(numbers(123));
