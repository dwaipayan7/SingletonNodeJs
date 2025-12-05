class Person{
    constructor(){
        this.arr = []
    }

    addPerson(person){
        this.arr.push(person)
    }

    getPeople(){
        return this.arr;
    }

}

const person = new Person();

export default person;