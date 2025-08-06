const colors = ['red', 'blue', 'green', 'yellow', 'orange']; 
let revColor = [];
for(const color of colors){
    revColor.unshift(color);
}
console.log(revColor);