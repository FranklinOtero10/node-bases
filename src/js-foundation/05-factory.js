
/* const { getUUID } = require('../plugins/get-id.plugin');
const {getAge} = require('../plugins/get-age.plugin'); */

//const { getAge, getUUID } = require('../plugins');

const buildMakePerson = ( {getUUID, getAge} ) => {

    return ({ name, birthdate }) => {

        return {
            id: getUUID(),
            name: name,
            birthdate: birthdate,
            age: getAge(birthdate),
        }
    }
}

/* const obj = { name: 'John', birthdate: '1985-10-21'};

const john = buildPerson( obj );

console.log( john ); */

module.exports = {
    buildMakePerson,
}



//?Factory functions funcion q crea una funcion

//*Funcion normal q retorna un objeto
/* const buildPerson = ({ name, birthdate }) => {

    return {
        id: new Date().getTime(),
        name: name,
        birthdate: birthdate,
        age: new Date().getFullYear() - new Date(birthdate).getFullYear(),
    }
}

const obj = { name: 'John', birthdate: '1985-10-21'};

const john = buildPerson( obj );

console.log( john ); */