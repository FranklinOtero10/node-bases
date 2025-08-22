const { http } = require('../plugins')


export const getPokemonNameById = async( id: string|number ):Promise<String> => {
    const url = `https://pokeapi.co/api/v2/pokemon/${ id }`;

    const pokemon = await http.get( url );

    
    /* const resp = await fetch(url);
    const pokemon = await resp.json(); */

    //throw new Error('Pokemon no existe');

    return pokemon.name;

    /* return fetch( url )
        .then( (resp ) => resp.json())
        //.then( () => { throw new Error('Pokemon no existe') })
        .then( ( pokemon ) => pokemon.name ); */
}

/* Promesas en cadena
const getPokemonById = ( id, callback ) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${ id }`;

    fetch( url )
        .then( (resp ) => resp.json())
        .then( ( pokemon ) => {
            callback( pokemon.name );
        });
} */


/* Promises
const getPokemonById = ( id, callback ) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${ id }`;

    fetch( url ).then( (response ) => {

        response.json().then( ( pokemon ) => {
            //console.log(pokemon.name);

            callback( pokemon.name );
        });
    });
} */

