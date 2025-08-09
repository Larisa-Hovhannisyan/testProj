/////// DELETE //////

// fetch("http://localhost:3000/api/users/2", {
//   method: "DELETE"
// })
//   .then(res => res.json())
//   .then(data => console.log(data));



////// PATCH //////

// fetch("http://localhost:3000/api/users/5", {
//   method: "PATCH",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     name: "name"
//   })
// })
//   .then(response => response.json())
//   .then(data => console.log("User updated:", data))
//   .catch(error => console.error("Error:", error));


////// POST //////

// fetch('http://localhost:3000/api/users', {
//     method : "POST",
//     headers : {
//         "content-type" : 'application/json'
//     },
//     body : JSON.stringify({
//         name : "name"
//     })
// })
//   .then((res) => res.json())
//   .then((res) => console.log(res))


////// POST - User Creation //////

// fetch("http://localhost:3000/api/users", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     name: "name surname",
//     age: 25,
//     email: "alice@example.com",
//     password: "mypassword123"
//   })
// })
// .then(res => res.json())
// .then(data => console.log("Success:", data))
// .catch(err => console.error("Error:", err));


////// POST - Miss Required Fields //////

// fetch("http://localhost:3000/api/users", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     name: "name surname",
//   })
// })
// .then(res => res.json())
// .then(data => console.log("Missing Fields:", data))
// .catch(err => console.error("Error:", err));


////// POST - Duplicate Email //////

// fetch("http://localhost:3000/api/users", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     name: "name surname",
//     age: 40,
//     email: "alice@example.com",
//     password: "anotherpass"
//   })
// })
// .then(res => res.json())
// .then(data => console.log("Duplicate:", data))
// .catch(err => console.error("Error:", err));


////// GET - Users asc desc //////

// (async () => {
//   const baseUrl = "http://localhost:3000/api/users";
//   let res = await fetch(`${baseUrl}?sort=asc`);
//   let data = await res.json();
//   console.log("Ascending by age:", data);
//   res = await fetch(`${baseUrl}?sort=desc`);
//   data = await res.json();
//   console.log("Descending by age:", data);
// })();