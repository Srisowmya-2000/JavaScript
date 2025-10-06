// Right Angle Triangle
console.log('Right Angle Triangle');
star = ''
for (let i = 0; i < 5; i++){
    star += '* '
    console.log(star);   
}



// Right Angle Traingle Inverted
console.log('Right Angle Triangle Inverted');
for (let i = 0; i < 5; i++) {
  let stars = "";
  for (let j = 0; j < 5 - i; j++) {
    stars += "* ";
  }
  console.log(stars);
}



// Right Angle Triangle Reverse
console.log('Right Angle Triangle Reverse');
for (let i = 0; i < 5; i++) {
  let spaces = "";
  for (let j = 0; j < 4 - i; j++) {
    spaces += "  ";
  }
  let stars = "";
  for (let k = 0; k < i + 1; k++) {
    stars += "* ";
  }
  console.log(spaces+stars);
}



// Triangle
console.log('Triangle');
for (let i = 0; i < 5; i++) {
  let spaces = "";
  for (let j = 0; j < 4 - i; j++) {
    spaces += " ";
  }
  let stars = "";
  for (let k = 0; k < i + 1; k++) {
    stars += "* ";
  }
  console.log(spaces+stars);
}



// 2nd Table
console.log('2nd Table');
for (let i = 1; i < 11; i++){
    console.log(`2 X ${i} = ${2*i}`)
}



// Squares of Numbers
console.log('Squares of Numbers');
for (let i = 1; i < 20; i++){
    console.log(`${i} X ${i} = ${i*i}`)
}



// Square
console.log('Square Stars');
for (let i = 0; i < 5; i++) {
  let stars = "";
  for (let j = 0; j < 5; j++) {
    stars += "* ";
  }
  console.log(stars);
}


