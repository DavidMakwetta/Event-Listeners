// =========== WHEN YOU CLICK ON THE MOUSE ==========
/*
button1 = document.getElementById("id1")
button1.addEventListener("click",function(){
    button1.style.backgroundColor = "blue";
})
*/ 

/*  ========= MOUSE DOWN AND MOUSE UP =======
// MOUSE DOWN 
const button1 = document.getElementById("id1");
button1.addEventListener( "mousedown",function(){
    button1.style.backgroundColor = "red";
})

// MOUSE UP 
button1.addEventListener("mouseup",function(){
    button1.style.backgroundColor ="white "
})
*/ 

// ========== MOUSE OVER AND MOUSE OUT ============
const button1 = document.getElementById("id1");
button1.addEventListener( "mouseover",function(){
    button1.style.backgroundColor = "red";
})

// MOUSE UP 
button1.addEventListener("mouseout",function(){
    button1.style.backgroundColor ="white "
})


// ================== KEYBOARD KEYS================== 
document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.body.style.backgroundColor = "red";
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "a") {
    document.body.style.backgroundColor = "white";
  }
});



// =====MAKING  A CALCULATOR ========
//Select the elements 
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");
const addBtn = document.getElementById("addBtn");


addBtn.addEventListener("click", function(){
                   // convert values to integers 
    const value1 = Number(num1.value);
    const value2 = Number(num2.value);

    const sum = value1 + value2;
    result.value = sum;
})