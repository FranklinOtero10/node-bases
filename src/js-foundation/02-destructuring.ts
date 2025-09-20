

//console.log( process );

const { SHELL, HOMEBREW_PREFIX, npm_lifecycle_script } = process.env;

//console.table( {SHELL, HOMEBREW_PREFIX, npm_lifecycle_script});

export const characters = ['Flash', 'Superman', 'Batman'];

const [ , , batman] = characters
//const [ _, __, batman] = characters

//console.log(batman);