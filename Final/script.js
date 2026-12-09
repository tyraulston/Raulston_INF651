const resources = [
    // academic and career
    {
        name: "Academic Success Programs",
        category: "Academic & Career",
        description: "Find academic support and tutoring to help you succeed in your classes.",
        link: "https://www.fhsu.edu/success/asp/"
    },
    
    {
        name: "FHSU Writing Center",
        category: "Academic & Career",
        description: "Get help with writing assignments, papers, and improving your writing skills.",
        link: "https://www.fhsu.edu/writingcenter/"
    },
    
    {
        name: "Student Accessibility Services",
        category: "Academic & Career",
        description: "Learn about accessibility resources and accommodations available to students.",
        link: "https://www.fhsu.edu/health-and-wellness/accessibility/"
    },
    
    {
        name: "Career Development",
        category: "Academic & Career",
        description: "Explore career planning, resume assistance, interview preparation, and job opportunities.",
        link: "https://www.fhsu.edu/career/"
    },
    
    // food
    {
        name: "Food and Hunger Initiative / Tiger Pantry",
        category: "Basic Needs",
        description: "Find food assistance and information about FHSU's food and hunger initiatives.",
        link: "https://www.fhsu.edu/food-and-hunger/"
    },
    
    // transportation
    {
        name: "Transportation Options",
        category: "Transportation",
        description: "Explore transportation information and options available to FHSU students.",
        link: "https://www.fhsu.edu/international/international-services/transportation/"
    },
    

    // financial aid
    {
        name: "Financial Aid",
        category: "Financial Support",
        description: "Find information about financial aid, scholarships, and paying for college.",
        link: "https://www.fhsu.edu/finaid/"
    },
    
    {
        name: "Student Fiscal Services",
        category: "Financial Support",
        description: "Get information about student billing, payments, and account balances.",
        link: "https://www.fhsu.edu/sfs/"
    },
    
    // tech
    {
        name: "TigerTech",
        category: "Technology",
        description: "Find support and help with technology questions or problems.",
        link: "https://www.fhsu.edu/tigertech/"
    },
    
    {
        name: "Tebo Library Learning Commons",
        category: "Technology",
        description: "Explore library resources, study spaces, and learning support.",
        link: "https://www.fhsu.edu/library/tlc/"
    },
    
    // wellness
    {
        name: "Personal Counseling Services",
        category: "Wellness",
        description: "Find information about counseling and personal support services.",
        link: "https://www.fhsu.edu/health-and-wellness/counseling/"
    },
    
    {
        name: "Student Medical Services",
        category: "Wellness",
        description: "Explore medical care and health services available to FHSU students.",
        link: "https://www.fhsu.edu/health-and-wellness/medical/"
    }
];

let selectedCategory = "All";

// store bookmarked resources
let bookmarkedResources = JSON.parse(localStorage.getItem("bookmarkedResources")) || [];

// store student tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// display resources on the webpage
function displayResources(searchText = "") {

    const container = document.getElementById("resource-container");
    container.innerHTML = "";

    // search and find resources
    const filteredResources = resources.filter(resource => (resource.name.toLowerCase().includes(searchText.toLowerCase()) || resource.description.toLowerCase().includes(searchText.toLowerCase()) || resource.category.toLowerCase().includes(searchText.toLowerCase())) && (selectedCategory === "All" || resource.category === selectedCategory));

    // show a message if no resources match the search
    if (filteredResources.length === 0) {
        document.getElementById("resource-container").innerHTML =
        "<p class='no-results'>No resources found. Try a different search.</p>";
        return;
    }

    // get and display resource categories
    const categories = [...new Set(filteredResources.map(resource => resource.category))];
    categories.forEach(category => {
        const categorySection = document.createElement("div");
        categorySection.classList.add("resource-category-section");

        const heading = document.createElement("h3");
        heading.textContent = category;

        const resourceList = document.createElement("div");
        resourceList.classList.add("resource-list");

        // find resources in category and make cards
        const categoryResources = filteredResources.filter(resource => resource.category === category);
        categoryResources.forEach(resource => {

            const card = document.createElement("div");
            card.classList.add("resource-card");

            card.innerHTML = `
                <h4>${resource.name}</h4>
                <p>${resource.description}</p>

                <button class="bookmark-button" data-name="${resource.name}">
                    ${bookmarkedResources.includes(resource.name) ? "★ Saved" : "☆ Save"}
                </button>

                <a href="${resource.link}" class="resource-link" target="_blank" rel="noopener noreferrer">Visit Website</a>
            `;
            resourceList.appendChild(card);
        });

        // add heading and cards to the category section
        categorySection.appendChild(heading);
        categorySection.appendChild(resourceList);

        // add to the webpage
        container.appendChild(categorySection);
    });
}

// add or remove a resource from bookmarks
function toggleBookmark(resourceName) {

    if (bookmarkedResources.includes(resourceName)) {
        bookmarkedResources = bookmarkedResources.filter(name => name !== resourceName);
    }
    else {
        bookmarkedResources.push(resourceName);
    }

    // save bookmarks in local storage
    localStorage.setItem("bookmarkedResources", JSON.stringify(bookmarkedResources));
}

// searchbar
const searchInput = document.getElementById("resource-search");

searchInput.addEventListener("input", function() {
    displayResources(searchInput.value);
});

// filter resources when a category button is clicked
const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(filterButton => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        displayResources(searchInput.value);
    });
});

// handle bookmark button clicks in resource cards
const resourceContainer = document.getElementById("resource-container");

resourceContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("bookmark-button")) {
        const resourceName = event.target.dataset.name;

        toggleBookmark(resourceName);
        displayResources(searchInput.value);
        displayBookmarks();
    }
});


// handle bookmark button clicks in bookmarks section
const bookmarkContainer = document.getElementById("bookmark-container");

bookmarkContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("bookmark-button")) {
        const resourceName = event.target.dataset.name;

        toggleBookmark(resourceName);
        displayResources(searchInput.value);
        displayBookmarks();
    }
});

// add task when button is clicked
const addTaskButton = document.getElementById("add-task-button");
addTaskButton.addEventListener("click", addTask);

// handle task checkbox and delete clicks
const upcomingContainer = document.getElementById("task-container");
const completedContainer = document.getElementById("completed-task-container");

function handleTaskClick(event) {
    // mark a task complete or incomplete
    if (event.target.classList.contains("task-checkbox")) {
        const taskIndex = event.target.dataset.index;
        tasks[taskIndex].completed = event.target.checked;
    }

    // edit a task
    if (event.target.classList.contains("edit-task-button")) {
        const taskIndex = event.target.dataset.index;

        editTask(taskIndex);
        return;
    }

    // delete a task
    if (event.target.classList.contains("delete-task-button")) {
        const taskIndex = event.target.dataset.index;
        tasks.splice(taskIndex, 1);
    }
    // save updated tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

upcomingContainer.addEventListener("click", handleTaskClick);
completedContainer.addEventListener("click", handleTaskClick);

// display bookmarked resources
function displayBookmarks() {

    const container = document.getElementById("bookmark-container");
    container.innerHTML = "";

    const savedResources = resources.filter(resource => bookmarkedResources.includes(resource.name));

    // show a message if there are no bookmarks
    if (savedResources.length === 0) {
        container.innerHTML = "<p class='no-bookmarks'>You haven't saved any resources yet.</p>";
        return;
    }

    // create a card for each bookmarked resource
    savedResources.forEach(resource => {
        const card = document.createElement("div");
        card.classList.add("resource-card");

        card.innerHTML = `
            <h4>${resource.name}</h4>
            <p>${resource.description}</p>

            <button class="bookmark-button" data-name="${resource.name}">
                ★ Remove Bookmark
            </button>

            <a href="${resource.link}" class="resource-link" target="_blank" rel="noopener noreferrer">Visit Website</a>
        `;

        container.appendChild(card);
    });
}

// add a new task
function addTask() {
    const taskInput = document.getElementById("task-input");
    const taskDate = document.getElementById("task-date");
    const taskText = taskInput.value.trim();
    const dueDate = taskDate.value;

    // validation
    if (taskText === "" || dueDate === "") {
        alert("Please enter a task and due date.");
        return;
    }

    // create the new task
    const newTask = {
        text: taskText,
        dueDate: dueDate,
        completed: false
    };
    tasks.push(newTask);

    // save tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // clear the inputs
    taskInput.value = "";
    taskDate.value = "";

    displayTasks();
}

// edit an existing task
function editTask(index) {
    const newTaskText = prompt("Edit your task:", tasks[index].text);

    // cancel if nothing was entered
    if (newTaskText === null || newTaskText.trim() === "")
        return;

    const newDueDate = prompt(
        "Enter the new due date (YYYY-MM-DD):",
        tasks[index].dueDate
    );

    // cancel if the date prompt was canceled
    if (newDueDate === null || newDueDate === "") {
        return;
    }

    // update the task
    tasks[index].text = newTaskText.trim();
    tasks[index].dueDate = newDueDate;

    // save updated tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// display tasks on the webpage
function displayTasks() {
    const upcomingContainer = document.getElementById("task-container");
    const completedContainer = document.getElementById("completed-task-container");
    upcomingContainer.innerHTML = "";
    completedContainer.innerHTML = "";

    // sort tasks by due date
    tasks.sort((a, b) => {
        return (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31");
    });

    // display a message if there are no tasks
    if (tasks.length === 0) {
        upcomingContainer.innerHTML = "<p class='no-tasks'>You don't have any tasks yet.</p>";
        return;
    }

    // create a card for each task
    tasks.forEach((task, index) => {
        const taskCard = document.createElement("div");
        taskCard.classList.add("task-card");

        // show completed tasks
        if (task.completed)
            taskCard.classList.add("completed");

        taskCard.innerHTML = `
            <label class="task-label">
                <input type="checkbox" class="task-checkbox" data-index="${index}" ${task.completed ? "checked" : ""}>
                <span>
                    ${task.text}
                    <small class="task-due-date">
                        Due: ${task.dueDate ? new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-US") : "No due date"}
                    </small>
                </span>
            </label>

            <div class="task-buttons">
                <button class="edit-task-button" data-index="${index}">
                    Edit
                </button>

                <button class="delete-task-button" data-index="${index}">
                    Delete
                </button>
            </div>
        `;

        // put the task in the correct container
        if (task.completed) {
            completedContainer.appendChild(taskCard);
        } else {
            upcomingContainer.appendChild(taskCard);
        }
    });
}

// back to top buttons
const backToTopButtons = document.querySelectorAll(".back-to-top");

backToTopButtons.forEach(button => {
    button.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

displayResources();
displayBookmarks();
displayTasks();