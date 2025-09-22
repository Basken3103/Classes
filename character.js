export class Character {

    age = null;
    firstName = null;

    constructor(initialAge, initialName) {
        this.age = initialAge;
        this.firstName = initialName;
    }

    sayHello() {
        console.log(`Hello my name is ${this.firstName} and I am ${this.age} years old.`

        );

    }
}