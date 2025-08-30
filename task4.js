class Circle{
    constructor(radius){
        this.radius = radius
    }
    getArea(){
        let S = Math.PI * this.radius ** 2;
        console.log(`Aylananing yuzasi: ${S.toFixed(1)} ga teng.`) 
    }

    getPerimetr(){
        let P = Math.PI * 2 * this.radius;
        console.log(`Aylananing Perimetri: ${P.toFixed(1)} ga teng.`)
    }

}
const c1 =  new Circle(5)
c1.getArea()
c1.getPerimetr()