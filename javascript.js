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

const red = document.getElementById('color1');
const orange = document.getElementById('color2');
const yellow = document.getElementById('color3');
const green = document.getElementById('color4');
const blue = document.getElementById('color5');
const purple = document.getElementById('color6');
const pink = document.getElementById('color7');


button1.addEventListener('click',() => {
    red.style.transform = '';
    orange.style.transform = '';
    yellow.style.transform = '';
    green.style.transform = '';
    blue.style.transform = '';
    purple.style.transform = '';
    pink.style.transform = '';
});

button2.addEventListener('click',() => {
    red.style.transform = 'translate(35px,-150px)';
    orange.style.transform = 'translate(36px,-150px)';
    yellow.style.transform = 'translate(68px)';
    green.style.transform = 'translate(33px,-150px)';
    blue.style.transform = 'translate(36px,-150px)';
    purple.style.transform = 'translate(35px, -150px)';
    pink.style.transform = 'translate(-425px)';
});

button3.addEventListener('click',() => {
    red.style.transform = 'translate(69px)';
    orange.style.transform = 'translate(69px)';
    yellow.style.transform = 'translate(103px,-150px)';
    green.style.transform = 'translate(69px)';
    blue.style.transform = 'translate(71px)';
    purple.style.transform = 'translate(69px)';
    pink.style.transform = 'translate(-390px,-150px)';
});

button4.addEventListener('click',() => {
    red.style.transform = 'translate(106px,-150px)';
    orange.style.transform = 'translate(145px)';
    yellow.style.transform = 'translate(138px)';
    green.style.transform = 'translate(104px,-150px)';
    blue.style.transform = 'translate(107px,-150px)';
    purple.style.transform = 'translate(69px)';
    pink.style.transform = 'translate(-353px)';
});
