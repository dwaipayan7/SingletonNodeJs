import express from 'express'
// import person from './person.js';
// import person1 from './person.js'

import configManager from './config.js'

const app = express();

app.use(express.json());

const config = configManager.getInstance().getConfig();

console.log(config.DB_HOST);
console.log(config.PORT);




// person.addPerson({name: "Dwaipayan"});
// person1.addPerson({name: "Biswas"});

// console.log(person.getPeople());
// console.log(person1.getPeople());

// console.log("The Person Instance ", person === person1);


app.listen(3000, () => {
    console.log("Server Running on PORT:  3000");
    
})