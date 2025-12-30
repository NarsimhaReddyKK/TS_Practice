class Person {
    private name: string;
    public age:number;

    public constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    }

    public getName():string{
        return this.name;
    }

    public setName(n:string): void{
        this.name = this.name;
    }

    public printInfo(): string{
        return `My Name is ${this.name}, age is just a number and the number is ${this.age}`
    }
}

const vinnu = new Person("Narsimha", 23)

console.log(vinnu.printInfo());

interface Shape{
    getArea:()=>number;
    getName:()=>string;
}

class rectangle implements Shape{
    public width: number;
    public height: number;
    public name:string;

    public constructor(name:string, width:number, height:number){
        this.width = width;
        this.height = height;
        this.name = name;
    }

    public getArea():number {return this.width*this.height};
    public getName():string {return this.name};
}

let r1 = new rectangle("rect", 2, 10);
console.log(r1.getArea())