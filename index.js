const testimonials = [
    {
    name: "Sophia Johnson",
    imageUrl: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I never knew how much I needed apple products until I experienced the quality and innovation of apple.From their user friendly interface."
},
{
    name: "Emily Davis",
    imageUrl: "https://images.unsplash.com/photo-1584999734482-0361aecad844?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Apple provides innovative and sleek products that enhance my daily life. From their technology to their elegant design, I can always rely on style."
},
{
    name: "Emily Rodriguez",
    imageUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I absolutely love the innovative products that apple offers. Their sleek designs them apart from the competition. I can't imagine my life without my apple products."
},

];

const imageEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const userNameEl = document.querySelector(".user-name");

let idx = 0;

updateTestimonials();

function updateTestimonials () {

    const {name, imageUrl , text } = testimonials[idx];

    imageEl.src = imageUrl;
    textEl.innerText = text;
    userNameEl.innerText = name;
    idx++;
    if(idx ===testimonials.length){
        idx = 0;
    }

    setTimeout( ()=>{
        updateTestimonials()}, 5000)
    
   
    

}