/*let Name = "Prathap";
let consonants = [];
for (let i = 0; i < Name.length; i++) {
    let char = Name[i];
    if (char !== 'a' && char !== 'e' && char !== 'i' && char !== 'o' && char !== 'u' && char !== 'A' && char !== 'E' && char !== 'I' && char !== 'O' && char !== 'U') {
        consonants.push(char);
    }
}
console.log(consonants);


*/



let text = "Prathap Poola";

let vowels = [];
let consonants = [];

for (let i = 0; i < text.length; i++) {
    let char = text[i].toLowerCase();

    if (char >= 'a' && char <= 'z') {
        if (
            char === 'a' ||
            char === 'e' ||
            char === 'i' ||
            char === 'o' ||
            char === 'u'
        ) {
            vowels.push(text[i]);
        } else {
            consonants.push(text[i]);
        }
    }
}

console.log("Vowels:", vowels);
console.log("Vowel count:", vowels.length);

console.log("Consonants:", consonants);
console.log("Consonant count:", consonants.length);
