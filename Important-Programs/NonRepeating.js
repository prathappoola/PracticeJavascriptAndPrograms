//First non repeating character 

/*
let str="prathap"
let result='';

for(let i=0;i<str.length;i++){
 
    let count=0;

    for(let j=0;j<str.length;j++){

        if(str[i]==str[j]){
            count++
        }
    }
      if(count==1){
        result=str[i]
        break
      }

}
console.log(result)

*/

let str = 'aabbddec';
let result = '';

for (let i = 0; i < str.length; i++) {
  if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
    result = str[i];
    break;
  }
}

console.log(`first non rep character is ${result}`);




// Non repeating all character in a string


/*
let str="prathap"
let result='';

for(let i=0;i<str.length;i++){
 
    let count=0;

    for(let j=0;j<str.length;j++){

        if(str[i]==str[j]){
            count++
        }
    }
      if(count==1){
        result=result + str[i]
       
      }

}
console.log(result)

*/