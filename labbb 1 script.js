// uppgift 2 - variabler och scope
console.log('innan blocket:', varTal);

{
  var varTal = 10;
  let letTal = 20;
  const constTal = 30;
  console.log('i blocket:', varTal, letTal, constTal);
}

console.log('efter blocket:', varTal);
// console.log(letTal); // ReferenceError

/*
  reflektion uppgift 2

  var är inte blockscopad så den går att nå utanför måsvingarna.
  let och const finns bara inuti blocket där de deklareras.

  före blocket ger varTal undefined. deklarationen hoistas men inte värdet.
  i blocket fungerar alla tre. efter blocket finns bara varTal kvar med värdet 10.
  let och const utanför blocket ger ReferenceError och kraschar scriptet
  därför är den raden bortkommenterad.
*/

// uppgift 3 och 4 - funktion för att addera tal
const add = (num1, num2) => {
  console.log('add anropad med:', num1, num2);

  console.log(num1 == 0);
  console.log(num2 === '0');
  console.log(num2 === 0);
  console.log(num1 == NaN);

  console.log(num1 ? 'truthy' : 'falsy');

  if (
    !(num1 === null || num1 === undefined) &&
    !(num2 === null || num2 === undefined) &&
    typeof num1 === 'number' &&
    typeof num2 === 'number' &&
    !isNaN(num1) &&
    !isNaN(num2)
  ) {
    return num1 + num2;
  } else {
    console.log('felaktig input');
  }
};

/*
  reflektion uppgift 3

  med let hade funktionen fungerat likadant men då hade add kunnat skrivas över
  senare i koden. med const går inte det.

  som funktionsdeklaration:

  function add(num1, num2) {
    return num1 + num2;
  }

  att en funktion returnerar något betyder att den skickar tillbaka ett värde dit
  den anropades. värdet kan sparas i en variabel eller skrivas ut direkt.
  finns inget return blir resultatet undefined.
*/

/*
  reflektion uppgift 4

  en ternary operator är en kort if/else som skrivs villkor ? sant : falskt.
  skillnaden är att den ger tillbaka ett värde och därför kan stå inuti ett
  console.log. en if-sats ger inget värde men passar bättre för flera rader.

  == omvandlar typer innan jämförelsen så '0' == 0 blir true.
  === jämför både värde och typ så '0' === 0 blir false.
  num1 == NaN blir alltid false eftersom NaN inte är lika med något.
  därför används isNaN.

  null-kontrollen skrev jag som !(num1 === null || num1 === undefined).
  parentesen blir sant om värdet är null eller undefined och ! vänder på det.
  samma för num2 och sedan binder && ihop alla villkor.
*/

// uppgift 5 - anropa funktioner
const num1 = 0;
let arg1;
let sum = false;

console.log('test 1:', add(sum, 1));

sum = add('0', 3);
console.log('test 2:', sum);

console.log('test 3:', add(3, 'num1'));

sum = add(-5, num1);
console.log('test 4:', sum);

console.log('test 5:', add(arg1, 7));
console.log('test 6:', add());
console.log('test 7:', add(2, 5));

console.log('num1:', num1);
console.log('sum:', sum);

/*
  reflektion uppgift 5

  en parameter är namnet i funktionens parentes. ett argument är värdet som
  skickas in vid anropet. en variabel lagrar ett värde någonstans i koden.

  sist skrivs num1 ut som 0. num1 inne i funktionen är en parameter alltså en egen
  lokal variabel. den globala num1 ändras aldrig.

  test 4 add(-5, num1) steg för steg:
  num1 blir -5 och num2 blir 0.
  num1 == 0 false. num2 === '0' false. num2 === 0 true. num1 == NaN false.
  -5 är truthy så ternary skriver truthy.
  inget är null eller undefined och båda är tal så if-satsen släpper igenom.
  funktionen returnerar -5.

  övriga anrop:
  test 1 undefined - false är ingen siffra
  test 2 undefined - '0' är en sträng
  test 3 undefined - 'num1' är en sträng
  test 5 undefined - arg1 har inget värde
  test 6 undefined - inga argument
  test 7 7
*/
