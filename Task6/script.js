const btns = document.querySelectorAll(".buyBtn");

btns.forEach(btn => {
  btn.addEventListener("click", () => {

    // go to parent .item of the clicked button
    const item = btn.closest(".item");

    // find the price inside that item
     if (btn.dataset.alertShown === "true") return;
    const priceText = item.querySelector(".price").innerText;
    

    alert(`You have to pay ${priceText} to buy this product`); 

    item.querySelector(".price").innerText = " delever to after some time  🎉";
    btn.innerText = "success";

    

    btn.style.backgroundColor = "green";
     btn.dataset.alertShown = "true"; 
  });
});

    
  


//Form interaction
function subscribe() {
    const email = document.getElementById("email").value;
    if(email === "") {
        alert("Please enter your email!");
    }else {
         alert("Subscribed successfully 🎉");
        
        document.getElementById("email").value = "";
    }
}