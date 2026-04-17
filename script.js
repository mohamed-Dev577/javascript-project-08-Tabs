let buttons = document.querySelectorAll(".tabBtn");
let contents = document.querySelectorAll(".content");

buttons.forEach(function(btn){

  btn.onclick = function(){

    let tabNumber = btn.getAttribute("data-tab");

    contents.forEach(function(content){
      content.classList.remove("active");
    });

    document.getElementById("content" + tabNumber).classList.add("active");

  }

});