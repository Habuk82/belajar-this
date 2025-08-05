// this = reference to the object where THIS is used
//           (the object depends on the immediate context)

const person1 = {
    name: "Habib",
    favFood: "Mie Ayam",
    sayHello: function(){console.log(`Hai! Aku ${this.name}`)},
    eat: function(){console.log(`${this.name} suka makan ${this.favFood}`)}
}

person1.sayHello();
person1.eat();