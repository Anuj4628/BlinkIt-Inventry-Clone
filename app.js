let alldata=document.querySelector(".all-data");
let form = document.querySelector("form")


const products = [
  {
    Productname: "Amul Milk",
    quantity: "500 ml",
    time: "15 min",
    image: "https://i.pinimg.com/736x/92/ad/27/92ad27309327d7ec711578d9435bb4d4.jpg"
  },
  
];
function productCard(){
    sum=""

products.forEach(function(elem,idx){
    sum+=`

       <div class="cards">

                <img src="${elem.image}" alt="">

                <h6>${elem.time}</h6>

                <h5>${elem.quantity}</h5>

                <h4>${elem.Productname}</h4>

                
                <button  id="${idx}">Remove</button>

            </div>`

        
})

alldata.innerHTML=sum;
}

productCard();


form.addEventListener("submit",function(dets){
    dets.preventDefault()
     let newobj = {
        Productname: document.querySelector("#name").value,
        quantity: document.querySelector("#quantity").value,
        time: document.querySelector("#time").value,
        image: document.querySelector("#image").value
    };
    products.push(newobj);

    productCard();

    form.reset();
    
})


alldata.addEventListener("click",function(e){

    if(e.target.innerText === "Remove"){
        let index = e.target.id;
        products.splice(index,1);
        productCard();
    }

});




gsap.from(".add-data",{
    y:-80,
    opacity:0,
    duration:1,
    ease:"power2.out"
});


function animateCards(){
    gsap.from(".cards",{
        y:50,
        opacity:0,
        duration:0.6,
        stagger:0.15,
        ease:"power2.out"
    });
}


document.addEventListener("mouseover",function(e){

    let card = e.target.closest(".cards");

    if(card){
        gsap.to(card,{
            scale:1.05,
            duration:0.2
        });
    }

});

document.addEventListener("mouseout",function(e){

    let card = e.target.closest(".cards");

    if(card){
        gsap.to(card,{
            scale:1,
            duration:0.2
        });
    }

});


document.addEventListener("click",function(e){

    if(e.target.tagName === "BUTTON"){

        gsap.fromTo(e.target,
        {scale:1},
        {
            scale:0.9,
            duration:0.1,
            yoyo:true,
            repeat:1
        });

    }

});


