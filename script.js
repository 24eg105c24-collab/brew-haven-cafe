const text =
"Handcrafted Coffee • Cozy Atmosphere • Fresh Beans";

let i = 0;

function typeEffect(){

document.getElementById("typing").innerHTML =
text.slice(0,i);

i++;

if(i <= text.length){
setTimeout(typeEffect,80);
}
}

typeEffect();

function scrollToMenu(){

document.getElementById("menu")
.scrollIntoView({
behavior:"smooth"
});
}

const customerReviews = [
  {
    name: "Aarav Sharma",
    text: "The filter coffee here is exactly how I like it — strong and smooth.",
  },
  {
    name: "Priya Mehta",
    text: "Nice place to unwind. The cappuccino was creamy and well-balanced.",
  },
  {
    name: "Rohan Patel",
    text: "Good service and the cold brew kept me going through the afternoon.",
  },
  {
    name: "Ananya Singh",
    text: "A relaxing corner with fresh coffee. Perfect for catching up with friends.",
  },
  {
    name: "Devika Joshi",
    text: "Loved the snacks and coffee combo. The staff were warm and welcoming.",
  },
  {
    name: "Sneha Rao",
    text: "Great coffee shop with a pleasant vibe. I will come back soon.",
  },
];

const customers = document.getElementById("customers");

customerReviews.forEach(review => {
  customers.innerHTML += `
    <div class="card">
      <h3>${review.name}</h3>
      <p>⭐⭐⭐⭐⭐</p>
      <p>${review.text}</p>
    </div>
  `;
});

document.getElementById("contactForm")

.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const message =
document.getElementById("message");

if(name === "" || email === ""){

message.style.color="red";

message.innerHTML=
"Please fill all fields.";

}

else{

message.style.color="green";

message.innerHTML=
"Message sent successfully!";

}
});