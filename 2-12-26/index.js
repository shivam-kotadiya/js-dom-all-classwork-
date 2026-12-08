// let a = document.getElementById("h1")
// let b = document.getElementById("plus1")
// let c = document.getElementById("minus")
// let d = document.getElementById("reset")


// let count =0 ;

// b.addEventListener("click", function() {
//     count++;
//     a.innerHTML = count;

// })


// c.addEventListener("click", function() {
//     count--;
//     a.innerHTML = count;

// })


// d.addEventListener("click", function() {
//     count = 0;
//     a.innerHTML = count;
// });




// ############ tic-tac-to ###########


 

let btn = document.getElementsByClassName("btn");
let prev = true;
let gameover = false;
let starto = document.getElementsByClassName("ZERO")
let startX = document.getElementsByClassName("x")

let wincon = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


starto[0].addEventListener("click", function(){
    prev = false
    
});


startX[0].addEventListener("mouseup", function () {
    prev = true;
    
    startX[0].style.backgroundColor = "red"


});



for (let i = 0; i < btn.length; i++) {

    btn[i].addEventListener("click", function () {

        if (gameover || btn[i].innerHTML != "") {
            return;
        }

        if (prev) {
            btn[i].innerHTML = "X";
            prev = false;
            btn[i].style.backgroundColor = "green";
        }

        else {
            btn[i].innerHTML = "O";
            prev = true;
            btn[i].style.backgroundColor = "red";
        }

        win();


    });

}

function win() {

    for (let i = 0; i < wincon.length; i++) {

        let text1 = btn[wincon[i][0]].innerHTML;
        let text2 = btn[wincon[i][1]].innerHTML;
        let text3 = btn[wincon[i][2]].innerHTML;

        if (text1 != "" && text1 == text2 && text2 == text3) {

        console.log(text1 + " wins!");


            gameover = true;

            return;
        }

    }

}
