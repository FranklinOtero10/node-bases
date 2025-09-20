"use strict";
//const { getAge, getUUID } = require('./plugins');
Object.defineProperty(exports, "__esModule", { value: true });
//const templateExports = require('./js-foundation/01-template');
//const {emailTemplate} = require('./js-foundation/01-template');
//require('./js-foundation/02-destructuring');
//const {getUserById} = require('./js-foundation/03-callbacks');
//const {getUserById} = require('./js-foundation/04-arrow');
//require('./js-foundation/05-factory');
//const { buildMakePerson } = require('./js-foundation/05-factory');
//const getPokemonById = require('./js-foundation/06-promises');
/* const {buildLogger} = require('./plugins');
 */
// const logger = buildLogger('app.js');
// logger.log('Hola mundo');
// logger.error('Esto es algo malo :(')
// getPokemonById(4)
//     .then( (pokemon ) => console.log({ pokemon }) )
//     .catch( ( err ) => console.log(err))
//     .finally( () => console.log('Finalmente') );
/* Promises
getPokemonById(4, (pokemon ) => {
    console.log({ pokemon });
}); */
// ! Referencia a la función factory y uso
//?                            Inyeccion de dependencias
/* const makePerson = buildMakePerson({ getUUID, getAge });

const obj = { name: 'John', birthdate: '1985-10-21'};

const john = makePerson( obj );

console.log(john); */
/* const id = 2;

getUserById( id, ( error, user ) => {
    if ( error ) {
        throw new Error( error );
    }

    console.log({user});
});
 */
//console.log('Hola desde app.js');
//console.log(templateExports.emailTemplate);
//console.log(emailTemplate);
//console.log(emailTemplate);
