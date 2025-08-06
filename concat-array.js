var numbers = ['Tom', 'Tim', 'Tin', 'Tik']; 
let concatSent = '';
for(let i = 0; i < numbers.length; i++){
    // concatSent += numbers[i]
    concatSent = concatSent.concat(numbers[i]);

   
} 
console.log(concatSent);
