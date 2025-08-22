
/* const { getUUID } = require('../plugins/get-id.plugin');
const {getAge} = require('../plugins/get-age.plugin'); */

//const { getAge, getUUID } = require('../plugins');

interface BuildMakePersonOptions {
    getUUID: () => string;
    getAge: (birthdate: string) => number;
}

interface PersonOptions {
    name: string;
    birthdate: string;
}

export const buildMakePerson = ( {getUUID, getAge}: BuildMakePersonOptions ) => {

    return ({ name, birthdate }: PersonOptions) => {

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