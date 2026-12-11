// Your list of hikes
const hikes = [
    {
        name: "Stewart Falls",
        distance: "3.6 miles",
        elevation: "718 feet",
        difficulty: "Moderate",
        link: "https://www.alltrails.com/trail/us/utah/stewart-falls-trails"
    },
    {
        name: "Bridal Veil Falls",
        distance: "1.3 miles",
        elevation: "216 feet",
        difficulty: "Easy",
        link: "https://www.alltrails.com/trail/us/utah/bridal-veil-falls-trail--2"
    },
    {
        name: "Buffalo Peak",
        distance: "4.2 miles",
        elevation: "1,374 feet",
        difficulty: "Hard",
        link: "https://www.alltrails.com/trail/us/utah/kyhv-peak-overlook-to-buffalo-peak"
    },
    {
        name: "Slate Canyon",
        distance: "7.7 miles",
        elevation: "3,231 feet",
        difficulty: "Hard",
        link: "https://www.alltrails.com/trail/us/utah/slate-canyon-trail"
    },
    {
        name: "Rock Canyon",
        distance: "5.8 miles",
        elevation: "1,712 feet",
        difficulty: "Moderate",
        link: "https://www.alltrails.com/trail/us/utah/rock-canyon-trail"
    },
    {
        name: "Dry Canyon",
        distance: "4.7 miles",
        elevation: "1,446 feet",
        difficulty: "Moderate",
        link: "https://www.alltrails.com/trail/us/utah/dry-canyon-route-049"
    },
    {
        name: "The Y",
        distance: "2.4 miles",
        elevation: "1,072 feet",
        difficulty: "Moderate",
        link: "https://www.alltrails.com/trail/us/utah/top-of-the-y"
    },
    {
        name: "Khyv Peak",
        distance: "7.5 miles",
        elevation: "2,752 feet",
        difficulty: "Hard",
        link: "https://www.alltrails.com/trail/us/utah/kyhv-peak-trail"
    },
    {
        name: "Timpanogos Lower Falls",
        distance: "2.5 miles",
        elevation: "702 feet",
        difficulty: "Moderate",
        link: "https://www.alltrails.com/trail/us/utah/timpanogos-lower-falls"
    },
];

// Find a Hike button
const findButton = document.getElementById("find-hike");
const anotherButton = document.getElementById("find-another");

// Popup elements
const popup = document.getElementById("hike-popup");
const closeButton = document.getElementById("close-popup");

// When the button is clicked
let previousIndex = -1;
function generateHike() {

    // Pick a random hike
    let randomIndex;

do {
    randomIndex = Math.floor(Math.random() * hikes.length);
} while (randomIndex === previousIndex);

previousIndex = randomIndex;
    const selectedHike = hikes[randomIndex];

    // Put the hike information in the popup
    document.getElementById("hike-name").textContent = selectedHike.name;
    document.getElementById("hike-distance").textContent = "Distance: " + selectedHike.distance;
    document.getElementById("hike-elevation").textContent = "Elevation: " + selectedHike.elevation;
    document.getElementById("hike-difficulty").textContent = "Difficulty: " + selectedHike.difficulty;

    document.getElementById("alltrails-link").href = selectedHike.link;

    // Show popup
    popup.style.display = "flex";
};
findButton.addEventListener("click", generateHike);
anotherButton.addEventListener("click", function(event) {
    event.preventDefault();
    generateHike();
});

// Close popup
closeButton.addEventListener("click", function() {
    popup.style.display = "none";
});