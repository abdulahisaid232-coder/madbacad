// let table = document.getElementById("dsp");
// let id = 1;

// document.getElementById("btn").onclick = function () {

//   let magac   = document.getElementById("magac").value;
//   let age     = document.getElementById("age").value;
//   let gender  = document.getElementById("gender").value;
//   let phone   = document.getElementById("phone").value;
//   let adress  = document.getElementById("adress").value;
//   let disease = document.getElementById("disease").value;

//   let row = table.insertRow();

//   row.insertCell(0).textContent = id++; 
//   row.insertCell(1).textContent = magac;
//   row.insertCell(2).textContent = age;
//   row.insertCell(3).textContent = gender;
//   row.insertCell(4).textContent = phone;
//   row.insertCell(5).textContent = adress;
//   row.insertCell(6).textContent = disease;

//   document.getElementById("regis").reset();



// }






let table = document.getElementById("dsp");
let id = 1;

document.getElementById("btn").onclick = function (e) {
  e.preventDefault(); // jooji refresh

  let magac  = document.getElementById("magac").value;
  let phone  = document.getElementById("age").value;    // phone
  let email  = document.getElementById("phone").value;  // email
  let adress = document.getElementById("adress").value; // disease / address

  let row = table.insertRow();

  row.insertCell(0).textContent = id++;
  row.insertCell(1).textContent = magac;
  row.insertCell(2).textContent = phone;
  row.insertCell(3).textContent = email;
  row.insertCell(4).textContent = adress;

  document.getElementById("regis").reset();
};





  document.getElementById("tbn1").addEventListener("click", function () {
    window.location.href = "index.html";
  });

  document.getElementById("tbn2").addEventListener("click", function () {
    window.location.href = "borrow.index.html";
  });

  document.getElementById("tbn3").addEventListener("click", function () {
    window.location.href = "borrow.html";
  });




  function login(){
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    // check username & password
    if(user === "suudi" && pass === "1234"){
        // redirect to dashboard page
        window.location.href = "Dashboard index.html";
    } else {
        document.getElementById("msg").innerHTML = "Username ama Password waa qalad ❌";
    }
}





