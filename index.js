const reviews = [
    {
        id: 1,
        name: "Susan Smith",
        job: "Web Developer",
        img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-1_rfzshl.jpg",
        text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
    },
    {
        id: 2,
        name: "Anna Johnson",
        job: "Web Designer",
        img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883409/person-2_np9x5l.jpg",
        text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",
    },
    {
        id: 3,
        name: "Peter Jones",
        job: "Intern",
        img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883417/person-3_ipa0mj.jpg",
        text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",
    },
    {
        id: 4,
        name: "Bill Anderson",
        job: "The Boss",
        img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883423/person-4_t9nxjt.jpg",
        text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ",
    },
    {
        id: 5,
        name: "Misu",
        job: "Pure Evil",
        img: "Images/Misu.jpg",
        text: "Meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow meow.",
    }
];

const imgEL = document.getElementById("reviewer-img");
const nameEL = document.getElementsByClassName("reviewer-name");
const jobEL = document.getElementsByClassName("reviewer-job");
const textEL = document.getElementsByClassName("review-text");

let prevBtn = document.querySelector("#prevBtn");
let nextBtn = document.querySelector("#nextBtn");
let surpriseBtn = document.querySelector("#surprise");

let currentIndex = 0;

let temp;

function displayReview(index) {
    const item = reviews[index];
    imgEL.src = item.img;
    nameEL[0].textContent = item.name;
    jobEL[0].textContent = item.job;
    textEL[0].textContent = item.text;
}

window.addEventListener("DOMContentLoaded", function () {
    displayReview(currentIndex);
});

function showNextReview() {
    currentIndex++;
    if (currentIndex >= reviews.length) {
        currentIndex = 0     
    }  
    displayReview(currentIndex);

}

function showPrevReview() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = reviews.length - 1;  
    }
        displayReview(currentIndex);
}

function showRandomReview() {
    temp = currentIndex;
    currentIndex = Math.floor(Math.random() * reviews.length);
    if (temp === currentIndex) {
        showRandomReview();
    }
    displayReview(currentIndex);
}