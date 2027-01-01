const button1 = document.getElementById('1');
const button2 = document.getElementById('2');
const button3 = document.getElementById('3');
const button4 = document.getElementById('4');
const button5 = document.getElementById('5');
const button6 = document.getElementById('6');
const button7 = document.getElementById('7');
const button8 = document.getElementById('8');
const button9 = document.getElementById('9');
const button10 = document.getElementById('10');
const button11 = document.getElementById('11');
const button12 = document.getElementById('12');

const button13 = document.getElementById('13');
const button14 = document.getElementById('14');
const button15 = document.getElementById('15');
const button16 = document.getElementById('16');
const button17 = document.getElementById('17');
const button18 = document.getElementById('18');
const button19 = document.getElementById('19');
const button20 = document.getElementById('20');
const button21 = document.getElementById('21');
const button22 = document.getElementById('22');
const button23 = document.getElementById('23');
const button24 = document.getElementById('24');

const red = document.getElementById('color1');
const orange = document.getElementById('color2');
const yellow = document.getElementById('color3');
const green = document.getElementById('color4');
const blue = document.getElementById('color5');
const purple = document.getElementById('color6');
const pink = document.getElementById('color7');

const major = document.getElementById('major');
const minor = document.getElementById('minor');

const text = document.getElementById('scaletext');

const arm = document.getElementById('arm');

major.addEventListener("click",()=> {
    majorbuttons.style.display = 'inline'
    minorbuttons.style.display = 'none'
    major.style.backgroundColor = 'rgb(88, 88, 88)'
    minor.style.backgroundColor = 'rgb(0, 0, 0)'
    minortext.style.display = 'none'

    red.style.transform = '';
    orange.style.transform = '';
    yellow.style.transform = '';
    green.style.transform = '';
    blue.style.transform = '';
    purple.style.transform = '';
    pink.style.transform = '';
    text.textContent = 'C Major: C  D  E  F  G  A  B  C'
    setKey(0)
})
minor.addEventListener("click",()=> {
    majorbuttons.style.display = 'none'
    minorbuttons.style.display = 'inline'
    minor.style.backgroundColor = 'rgb(88, 88, 88)'
    major.style.backgroundColor = 'rgb(0, 0, 0)'
    minortext.style.display = 'inline'

    red.style.transform = 'translate(106px,-150px)';
    orange.style.transform = 'translate(145px)';
    yellow.style.transform = 'translate(138px)';
    green.style.transform = 'translate(104px,-150px)';
    blue.style.transform = 'translate(107px,-150px)';
    purple.style.transform = 'translate(-355px)';
    pink.style.transform = 'translate(-353px)';
    text.textContent = 'C Minor:  C  D  Eb  F  G  Ab  Bb  C'
    setKey(9)
})

button1.addEventListener('click',() => { //c major
    red.style.transform = '';
    orange.style.transform = '';
    yellow.style.transform = '';
    green.style.transform = '';
    blue.style.transform = '';
    purple.style.transform = '';
    pink.style.transform = '';
    text.textContent = 'C Major: C  D  E  F  G  A  B  C'
    setKey(0)
});

button2.addEventListener('click',() => { //c sharp major
    red.style.transform = 'translate(35px,-150px)';
    orange.style.transform = 'translate(36px,-150px)';
    yellow.style.transform = 'translate(68px)';
    green.style.transform = 'translate(33px,-150px)';
    blue.style.transform = 'translate(36px,-150px)';
    purple.style.transform = 'translate(35px, -150px)';
    pink.style.transform = 'translate(-425px)';
    text.textContent = 'C Sharp Major: C#  D#  E#(F)  F#  G#  A#  B#(C)  C#'
    setKey(7)
});

button3.addEventListener('click',() => { //d maj
    red.style.transform = 'translate(69px)';
    orange.style.transform = 'translate(69px)';
    yellow.style.transform = 'translate(103px,-150px)';
    green.style.transform = 'translate(69px)';
    blue.style.transform = 'translate(71px)';
    purple.style.transform = 'translate(69px)';
    pink.style.transform = 'translate(-390px,-150px)';
    text.textContent = 'D Major: D  E  F#  G  A  B  C#  D'
    setKey(2)
});


button4.addEventListener('click',() => { //e flat maj
    red.style.transform = 'translate(106px,-150px)';
    orange.style.transform = 'translate(145px)';
    yellow.style.transform = 'translate(138px)';
    green.style.transform = 'translate(104px,-150px)';
    blue.style.transform = 'translate(107px,-150px)';
    purple.style.transform = 'translate(-355px)';
    pink.style.transform = 'translate(-353px)';
    text.textContent = 'E Flat Major: Eb  F  G  Ab  Bb  C  D  Eb'
    setKey(9)
});

button5.addEventListener('click',() => { // e maj
    red.style.transform = 'translate(143px)';
    orange.style.transform = 'translate(179px,-150px)';
    yellow.style.transform = 'translate(174px,-150px)';
    green.style.transform = 'translate(140px)';
    blue.style.transform = 'translate(143px)';
    purple.style.transform = 'translate(-320px,-150px)';
    pink.style.transform = 'translate(-318px,-150px)';
    text.textContent = 'E Major: E  F#  G#  A  B  C#  D#  E'
    setKey(4)
});

button6.addEventListener('click',() => { // f maj
    red.style.transform = 'translate(214px)';
    orange.style.transform = 'translate(214px)';
    yellow.style.transform = 'translate(210px)';
    green.style.transform = 'translate(174px,-150px)';
    blue.style.transform = 'translate(-284px)';
    purple.style.transform = 'translate(-284px)';
    pink.style.transform = 'translate(-283px)';
    text.textContent = 'F Major: F  G  A  Bb  C  D  E  F'
    setKey(11)
});

button7.addEventListener('click',() => { // f sharp maj
    red.style.transform = 'translate(248px,-150px)';
    orange.style.transform = 'translate(248px,-150px)';
    yellow.style.transform = 'translate(245px,-150px)';
    green.style.transform = 'translate(211px)';
    blue.style.transform = 'translate(-248px,-150px)';
    purple.style.transform = 'translate(-248px,-150px)';
    pink.style.transform = 'translate(-213px)';
    text.textContent = 'F Sharp Major: F#  G#  A#  B  C#  D#  E#(F)  F#'
    setKey(6)
});

button8.addEventListener('click',() => { // g maj
    red.style.transform = 'translate(283px)';
    orange.style.transform = 'translate(283px)';
    yellow.style.transform = 'translate(279px)';
    green.style.transform = 'translate(-212px)';
    blue.style.transform = 'translate(-211px)';
    purple.style.transform = 'translate(-211px)';
    pink.style.transform = 'translate(-177px,-150px)';
    text.textContent = 'G Major: G  A  B  C  D  E  F#  G'
    setKey(1)
});

button9.addEventListener('click',() => { // a flat maj
    red.style.transform = 'translate(320px,-150px)';
    orange.style.transform = 'translate(320px,-150px)';
    yellow.style.transform = 'translate(-163px)';
    green.style.transform = 'translate(-180px,-150px)';
    blue.style.transform = 'translate(-176px,-150px)';
    purple.style.transform = 'translate(-143px)';
    pink.style.transform = 'translate(-143px)';
    text.textContent = 'A Flat Major: Ab  Bb  C  Db  Eb  F  G  Ab'
    setKey(8)
});

button10.addEventListener('click',() => { // a maj
    red.style.transform = 'translate(356px)';
    orange.style.transform = 'translate(356px)';
    yellow.style.transform = 'translate(-110px,-150px)';
    green.style.transform = 'translate(-143px)';
    blue.style.transform = 'translate(-140px)';
    purple.style.transform = 'translate(-108px,-150px)';
    pink.style.transform = 'translate(-105px,-150px)';
    text.textContent = 'A Major: A  B  C#  D  E  F#  G#  A'
    setKey(3)
});

button11.addEventListener('click',() => { // b flat maj
    red.style.transform = 'translate(390px,-150px)';
    orange.style.transform = 'translate(-70px)';
    yellow.style.transform = 'translate(-73px)';
    green.style.transform = 'translate(-109px,-150px)';
    blue.style.transform = 'translate(-70px)';
    purple.style.transform = 'translate(-70px)';
    pink.style.transform = 'translate(-70px)';
    text.textContent = 'B Flat Major: Bb  C  D  Eb  F  G  A  Bb'
    setKey(10)
});

button12.addEventListener('click',() => { // b maj
    red.style.transform = 'translate(427px)';
    orange.style.transform = 'translate(-34px,-150px)';
    yellow.style.transform = 'translate(-38px,-150px)';
    green.style.transform = 'translate(-71px)';
    blue.style.transform = 'translate(-34px,-150px)';
    purple.style.transform = 'translate(-34px,-150px)';
    pink.style.transform = 'translate(-34px,-150px)';
    text.textContent = 'B Major: B  C#  D#  E  F#  G#  A#  B'
    setKey(5)
});

// MINOR SCALES


button13.addEventListener('click',() => { //c minor
    red.style.transform = 'translate(106px,-150px)';
    orange.style.transform = 'translate(145px)';
    yellow.style.transform = 'translate(138px)';
    green.style.transform = 'translate(104px,-150px)';
    blue.style.transform = 'translate(107px,-150px)';
    purple.style.transform = 'translate(-355px)';
    pink.style.transform = 'translate(-353px)';
    text.textContent = 'C Minor:  C  D  Eb  F  G  Ab  Bb  C'
    setKey(9)
});

button14.addEventListener('click',() => { //d minor

    red.style.transform = 'translate(214px)';
    orange.style.transform = 'translate(214px)';
    yellow.style.transform = 'translate(210px)';
    green.style.transform = 'translate(174px,-150px)';
    blue.style.transform = 'translate(-284px)';
    purple.style.transform = 'translate(-284px)';
    pink.style.transform = 'translate(-283px)';
    text.textContent = 'D Minor: D  E  F  G  A  Bb  C  D'
    setKey(11)
});

button15.addEventListener('click',() => { //e min
    red.style.transform = 'translate(283px)';
    orange.style.transform = 'translate(283px)';
    yellow.style.transform = 'translate(279px)';
    green.style.transform = 'translate(-212px)';
    blue.style.transform = 'translate(-211px)';
    purple.style.transform = 'translate(-211px)';
    pink.style.transform = 'translate(-177px,-150px)';
    text.textContent = 'E Minor: E  F#  G  A  B  C  D  E'
    setKey(1)
});


button16.addEventListener('click',() => { //f min
    red.style.transform = 'translate(320px,-150px)';
    orange.style.transform = 'translate(320px,-150px)';
    yellow.style.transform = 'translate(-163px)';
    green.style.transform = 'translate(-180px,-150px)';
    blue.style.transform = 'translate(-176px,-150px)';
    purple.style.transform = 'translate(-143px)';
    pink.style.transform = 'translate(-143px)';
    text.textContent = 'F Minor: F  G  Ab  Bb  C  Db  Eb  F'
    setKey(8)
});

button17.addEventListener('click',() => { // g min

    red.style.transform = 'translate(390px,-150px)';
    orange.style.transform = 'translate(-70px)';
    yellow.style.transform = 'translate(-73px)';
    green.style.transform = 'translate(-109px,-150px)';
    blue.style.transform = 'translate(-70px)';
    purple.style.transform = 'translate(-70px)';
    pink.style.transform = 'translate(-70px)';
    text.textContent = 'G Minor: G  A  Bb  C  D  Eb  F  G'
    setKey(10)
});

button18.addEventListener('click',() => { // a min
    red.style.transform = '';
    orange.style.transform = '';
    yellow.style.transform = '';
    green.style.transform = '';
    blue.style.transform = '';
    purple.style.transform = '';
    pink.style.transform = '';
    text.textContent = 'A Minor: A  B  C  D  E  F  G  A'
    setKey(0)
    
});

button19.addEventListener('click',() => { // b min
    red.style.transform = 'translate(69px)';
    orange.style.transform = 'translate(69px)';
    yellow.style.transform = 'translate(103px,-150px)';
    green.style.transform = 'translate(69px)';
    blue.style.transform = 'translate(71px)';
    purple.style.transform = 'translate(69px)';
    pink.style.transform = 'translate(-390px,-150px)';
    text.textContent = 'B Minor: B  C#  D  E  F#  G  A  B'
    setKey(2)
});

button20.addEventListener('click',() => { // c sharp min

    red.style.transform = 'translate(143px)';
    orange.style.transform = 'translate(179px,-150px)';
    yellow.style.transform = 'translate(174px,-150px)';
    green.style.transform = 'translate(140px)';
    blue.style.transform = 'translate(143px)';
    purple.style.transform = 'translate(-320px,-150px)';
    pink.style.transform = 'translate(-318px,-150px)';
    text.textContent = 'C Sharp Major: C#  D#  E#(F)  F#  G#  A#  B#(C)  C#'
    setKey(4)
});

button21.addEventListener('click',() => { // e flat min
    red.style.transform = 'translate(248px,-150px)';
    orange.style.transform = 'translate(248px,-150px)';
    yellow.style.transform = 'translate(245px,-150px)';
    green.style.transform = 'translate(211px)';
    blue.style.transform = 'translate(-248px,-150px)';
    purple.style.transform = 'translate(-248px,-150px)';
    pink.style.transform = 'translate(-213px)';
    text.textContent = 'E Flat Minor: Eb  F  Gb  Ab  Bb  Cb(B)  Db  Eb'
    setKey(6)
});

button22.addEventListener('click',() => { // f sharp min
    red.style.transform = 'translate(356px)';
    orange.style.transform = 'translate(356px)';
    yellow.style.transform = 'translate(-110px,-150px)';
    green.style.transform = 'translate(-143px)';
    blue.style.transform = 'translate(-140px)';
    purple.style.transform = 'translate(-108px,-150px)';
    pink.style.transform = 'translate(-105px,-150px)';
    text.textContent = 'F Sharp Minor: F#  G#  A  B  C#  D#  E#(F)  F#'
    setKey(3)
});

button23.addEventListener('click',() => { // a flat min
    red.style.transform = 'translate(427px)';
    orange.style.transform = 'translate(-34px,-150px)';
    yellow.style.transform = 'translate(-38px,-150px)';
    green.style.transform = 'translate(-71px)';
    blue.style.transform = 'translate(-34px,-150px)';
    purple.style.transform = 'translate(-34px,-150px)';
    pink.style.transform = 'translate(-34px,-150px)';
    text.textContent = 'A Flat Minor: Ab  Bb  C  Db  Eb  F  G  Ab'
    setKey(5)

});

button24.addEventListener('click',() => { // b flat min
    red.style.transform = 'translate(35px,-150px)';
    orange.style.transform = 'translate(36px,-150px)';
    yellow.style.transform = 'translate(68px)';
    green.style.transform = 'translate(33px,-150px)';
    blue.style.transform = 'translate(36px,-150px)';
    purple.style.transform = 'translate(35px, -150px)';
    pink.style.transform = 'translate(-425px)';
    text.textContent = 'C Sharp Major: C#  D#  E#(F)  F#  G#  A#  B#(C)  C#'
    setKey(7)
});

//circle of fifths

function setKey(index) {
    arm.style.transform = `translateX(-50%) rotate(${index * 30}deg)`;
  }