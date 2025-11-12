var randomnumber1 = Math.floor(Math.random()*6 )+1;
// console.log(randomnumber1);
var randomimagesource1 = 'img/dice' + randomnumber1 + '.jpg';
document.querySelectorAll('img')[0].setAttribute('src',randomimagesource1);

var randomnumber2 = Math.floor(Math.random()*6 )+1;
// console.log(randomnumber2);
var randomimagesource2 = 'img/dice' + randomnumber2 + '.jpg';
document.querySelectorAll('img')[1].setAttribute('src',randomimagesource2);

if(randomnumber1>randomnumber2){
    document.querySelector('h1').innerHTML="Player 1 wins";
}else if(randomnumber1<randomnumber2){
     document.querySelector('h1').innerHTML="Player 2 wins";
}else{
     document.querySelector('h1').innerHTML="Draw!!!";
}