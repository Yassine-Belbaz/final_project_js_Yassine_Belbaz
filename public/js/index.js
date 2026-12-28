//! class for accounts
class Account {
  constructor(name, age, email, password) {
    this.name = name
    this.age = age
    this.email = email
    this.password = password
  }
}



//! function to validate the sign in name

const isValidName = (name) => {

  if (name.trim() === "") {
    alert("name is required");

  } else if (name !== name.trim()) {
    alert("name must not start or end with space");

  } else if (/[^a-zA-Z ]/.test(name)) {
    alert("name must contain only letters and space");

  } else if (name.replaceAll(" ", "").length < 5) {
    alert("name must contain at least 5 characters");

  } else if (!name.split(" ").every(ele =>
    ele[0] === ele[0].toUpperCase() &&
    ele.slice(1) === ele.slice(1).toLowerCase()
  )) {
    alert("each word must start with uppercase and continue with lowercase");

  } else {
    alert("valid name");
    return true;
  }

  return false;
};



//! function to validate the sign in age

const isValidAge = (age) => {

  if (age.trim() === "") {
    alert("age is required");

  } else if (age.includes(" ")) {
    alert("age must not contain space");

  } else if (/\D/.test(age)) {
    alert("age must contain only digits");

  } else if (age.length >= 3) {
    alert("age must contain only 1 or 2 digits");

  } else {
    alert("Valid age!");
    return true;
  }

  return false;
};



//! showing a promt for choosing a service

let welcome = ""

while (welcome !== "4" && welcome !== "exit") {

  welcome = prompt(
    "greetings , please choose : 1) sign in , 2) log in , 3) change password , 4) exit"
  )

  if (welcome === "1" || welcome === "signing up") {

    let fullName = prompt("enter your full name")

    if (isValidName(fullName)) {
      alert("name is valid")
    }

  } else if (welcome === "2" || welcome === "logging in") {

  } else if (welcome === "3" || welcome === "changing the password") {

  } else if (welcome === "4" || welcome === "exit") {
    alert("see you next time")
  } else {
    alert("we dont have this option")
  }
}


