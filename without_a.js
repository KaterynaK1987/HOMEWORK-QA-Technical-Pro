"use strict"
const text = `Wonderful, Joyful, Happiness, Time, Task, Apple`;
const re = /\b[^\sAa,]{6,}\b/g;
const matches = text.match(re);

console.log(matches);