
let searchLocation = document.querySelector("#searchLocation");
let locationList = document.querySelector("#locationList");
let searchBtn = document.querySelector("#searchBtn");
let heading = document.querySelector("#heading");
let result = document.querySelector("#result");

let personData = [];

// Fetch JSON Data
async function getData() {

    try {
let response = await fetch("./deepseek_json_corrected.json");

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        personData = await response.json();

        getLocations();

    }
    catch (error) {

        console.log(error);
        heading.innerText = "Unable to load JSON data";

    }

}


// Get All Values for Dropdown
function getLocations() {

    let locations = [];

    personData.forEach((person) => {

        Object.values(person).forEach((value) => {

            if (value !== null && value !== undefined) {
                locations.push(String(value));
            }

        });

    });

    let uniqueLocations = [...new Set(locations)];

    uniqueLocations.forEach((location) => {

        let option = document.createElement("option");

        option.value = location;

        locationList.appendChild(option);

    });

}


// Search Person Using All Properties
function findPerson() {

    let searchValue = searchLocation.value.trim().toLowerCase();

    result.innerHTML = "";

    if (searchValue === "") {

        heading.innerText = "Please enter something to search";
        return;

    }

    let filteredPerson = personData.filter((person) => {

        return Object.values(person).some((value) => {

            return String(value ?? "")
                .toLowerCase()
                .includes(searchValue);

        });

    });


    heading.innerText = "Search Results: " + searchLocation.value;


    if (filteredPerson.length === 0) {

        result.innerHTML = "<p>No Person Found!</p>";
        return;

    }


    filteredPerson.forEach((person) => {

        let card = document.createElement("div");

        card.className = "person-card";

        let details = "";

        Object.entries(person).forEach(([key, value]) => {

            details += `
                <p>
                    <b>${key}:</b> ${value ?? "N/A"}
                </p>
            `;

        });

        card.innerHTML = `
            <h3>${person.name}</h3>
            ${details}
        `;

        result.appendChild(card);

    });

}


// Search Button
searchBtn.addEventListener("click", findPerson);


// Enter Key
searchLocation.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        findPerson();
    }

});


getData();
