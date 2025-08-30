class Magic {

    length(data){
        let count = 0
        for(let key of data){
            count++;
        }
        return `Uzunlik: ${count} ga teng.`
    }

    count(str){
        let result = str.split("")
        this.obj = {}
        for(let key of result){
            if(this.obj[key]){
                this.obj[key] += 1
            }else{
                this.obj[key] = 1
            }
        }
        return this.obj
    }

    replace(str,oldData,newData){
        let result = ""
        for(let i = 0; i < str.length; i ++){
            if(str[i] === oldData){
                result += newData
            }else{
                result += str[i]
            }
        }
        return result
    }

    repeat(data,n){

        let result = ""

       for(let i = 0; i < n; i ++){
        result += data
       }
        return result
    }
    toUpperCase(str){
        let result = ''
         this.obj = {
            "a":"A", "b":"B", "c":"C", "d":"D", "e":"E",
            "f":"F", "g":"G", "h":"H", "i":"I", "j":"J",
            "k":"K", "l":"L", "m":"M", "n":"N", "o":"O",
            "p":"P", "q":"Q", "r":"R", "s":"S", "t":"T",
            "u":"U", "v":"V", "w":"W", "x":"X", "y":"Y",
            "z":"Z"
        }
        for(let key of str){
            if(this.obj[key]){
                result += this.obj[key]
            }else{
                result += key
            }
        }
        return result
    }
    
}

m1 = new Magic()
console.log(m1.length([1,2,5,74,82,110]))

console.log(m1.count("Axrorbek Mengilov"))

console.log(m1.replace("salom","a","5"))

console.log(m1.repeat("hayr", 3));   
console.log(m1.repeat("salom", 2));
console.log(m1.repeat(7, 4)); 

console.log(m1.toUpperCase("saloM")); 
console.log(m1.toUpperCase("aXroRbEk"));
console.log(m1.toUpperCase("heLLo WoRLd"));  