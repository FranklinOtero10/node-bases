"use strict";
//console.log( process );
Object.defineProperty(exports, "__esModule", { value: true });
exports.characters = void 0;
const { SHELL, HOMEBREW_PREFIX, npm_lifecycle_script } = process.env;
//console.table( {SHELL, HOMEBREW_PREFIX, npm_lifecycle_script});
exports.characters = ['Flash', 'Superman', 'Batman'];
const [, , batman] = exports.characters;
//const [ _, __, batman] = characters
//console.log(batman);
