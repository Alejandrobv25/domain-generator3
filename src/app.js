/* eslint-disable */
import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let pronoun = ["his", "her", "its", "this", "that"];
  let adj = ["smart", "strong", "happy", "brave", "silent"];
  let noun = ["lion", "tiger", "house", "river", "mountain"];

  for (let i = 0; i < pronoun.length; i++) {
    for (let j = 0; i < adj.length; i++) {
      for (let k = 0; i < noun.length; i++) {
        console.log(`${pronoun[i]}${adj[j]}${noun[k]}.com`);
      }
    }
  }
};
