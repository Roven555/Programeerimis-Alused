

class Animal{
    
constructor(name, age){


}

}
class Rabbit extends Animal {
    
constructor(name, age, runSpeed){
    super();
this.name = name;
this.age = age;
this.swimSpeed = runSpeed;

}

}
class Fish extends Animal{
    constructor(name, age, swimSpeed){
        super();
this.name = name;
this.age = age;
this.swimSpeed = swimSpeed;
}

}
class Hawk extends Animal {

    constructor(name, age, flySpeed){
        super();
this.name = name;
this.age = age;
this.swimSpeed = flySpeed;

}

}


const rabbit = new Rabbit("rabbit", 1, 25);
const fish = new Fish("fish", 2, 12);
const hawk = new Hawk("hawk", 3, 50);