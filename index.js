// getter = special method that makes a propert readable
// setter = special method that makes a property writeable

// validate and modify  a value when reading/writing a property

/*
class Rectangle{

    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if(newWidth > 0){
            this._width = newWidth;
        }
        else{
            console.error("Width must be a positive number");
        }
    }

      set height(newHeight){
        if(newHeight > 0){
            this._height = newWidth;
        }
        else{
            console.error("Height  must be a positive number");
        }
    }


}

const rectangle = new Rectangle(-1000000, "pizza");

console.log(rectangle.width);
console.log(rectangle.height);
*/


/*
class Person{

    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastname = lastName;
        this.age = age;
    }

    set firstName(newFirstName){


        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName;
        }
else{
    console.error("First name must be a non-emoty string");
}
    }

      set lastName(newLastName){


        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName;
        }
else{
    console.error("Last name must be a non-emoty string");
}
    

}
set a

}
const person = new Person(420,69, "pizza");

console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
*/