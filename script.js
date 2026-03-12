let quotes = ["Trust in the Lord with all your heart and lean not on your own understanding; remember when the road gets headvy his streght was made perfect in your weakness.", 
    "Work hard now so your future self can rest east", "The best time to start was yesterday, the next best time is now", "Dont let the fear of losing be greater than the excitment of winning",
    "you will never always be motivated, so you must learn to be disciplined"
];
let button = document.getElementById("generate-quote");
let quoteDisplay = document.getElementById("quote");
button.onclick = function() {
let randomnumber = Math.floor(Math.random() * quotes.length);
quoteDisplay.textContent = quotes[randomnumber];
};