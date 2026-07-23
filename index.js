
/*const userlist = document.getElementById("users")

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(posts => {
        posts.forEach(post => {
            const li = document.createElement("li");
            li.textContent = post.name;
            userlist.append(li);
        })
    });


---  ---
const userlist = document.getElementById("users")

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(posts => {
        posts.forEach(post => {
            const li = document.createElement("li");
            li.textContent = post.email;
            userlist.append(li);
        })
    });



---  ---
async function getUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    console.log(users)
}
getUsers();



---  ---
async function getUsers(){

        try{

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const post = await response.json();
    console.log(post);
     }
     catch(error){
        console.error(error.message)
     }
}

getUsers();



---  ---
async function getUsers(){

        try{

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const user = await response.json();
    console.log(userrwd);
     }
     catch(error){
        const result = document.createElement("h2");
        result.textContent = "Failed to load users! --"
                                                         + error.message;
        document.body.append(result)
        
     }
}

getUsers();




--- using POST to send data to backend  ---
fetch("https://jsonplaceholder.typicode.com/users" ,
    {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: "John",
            age: 25
        })
})
    .then(response => response.json())
    .then(data => {
        console.log(data)
    });


fetch("https://jsonplaceholder.typicode.com/users" ,
    {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: "Phone Charger",
            price: 450
        })
})
    .then(response => response.json())
    .then(data => {
        console.log(data)
    });


async function getAllUsers() {

    try{

    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    
    if(!response.ok){
        throw new Error("Failed")
    }
    
    const users = await response.json();
    return users;

    }
    catch(error){
        console.error(error.message)
    }
}

getAllUsers()
*/