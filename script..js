

function toggleMode() {
    document.body.classList.toggle("dark");
}


document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

    this.reset();
});

// Typing Animation

const text = "Hi, I'm Lavanya";
let i = 0;

function typingEffect(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typingEffect,100);
    }
}

typingEffect();