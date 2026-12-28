// ! class for accounts
class Account {
  constructor(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
    this.balance = 0;
  }
}

// ! function to validate the sign in name

const isValidName = (name) => {
  if (name.trim() === "") {
    alert("name is required");
  } else if (name !== name.trim()) {
    alert("name must not start or end with space");
  } else if (/[^a-zA-Z ]/.test(name)) {
    alert("name must contain only letters and space");
  } else if (name.replaceAll(" ", "").length < 5) {
    alert("name must contain at least 5 characters");
  } else if (
    !name
      .split(" ")
      .every(
        (ele) =>
          ele[0] === ele[0].toUpperCase() &&
          ele.slice(1) === ele.slice(1).toLowerCase(),
      )
  ) {
    alert("each word must start with uppercase and continue with lowercase");
  } else {
    alert("valid name");
    return true;
  }
  return false;
};

// ! function to validate the sign in age

const isValidAge = (age) => {
  if (age.trim() === "") {
    alert("age is required");
  } else if (age.includes(" ")) {
    alert("age must not contain space");
  } else if (/\D/.test(age)) {
    alert("age must contain only digits");
  } else if (age.length >= 3) {
    alert("age must contain only 2 digits");
  } else if (age < 18) {
    alert("too young to creat a bank accout");
  } else if (age > 18) {
    alert("valid age");
    return true;
  }
  return false;
};

// ! function to validate the sign in email

let accountsArray = [];

const isValidEmail = (email) => {
  email = email.toLowerCase();

  if (email.trim() === "") {
    alert("email is required");
  } else if (email !== email.trim()) {
    alert("email must not start or end with spaces");
  } else if (email.includes(" ")) {
    alert("email must not contain spaces");
  } else if (email.split("@").length !== 2) {
    alert("email must contain only one @");
  } else if (email.length < 10) {
    alert("email must contain at least 10 characters");
  } else if (accountsArray.some((account) => account.email === email)) {
    alert("this email already exists");
  } else {
    alert("valid email");
    return true;
  }
  return false;
};

// ! function to validate the sign in password

const isValidPassword = (password) => {
  if (password.trim() === "") {
    alert("password is required");
  } else if (password !== password.trim()) {
    alert("password must not start or end with spaces");
  } else if (password.includes(" ")) {
    alert("password must not contain spaces");
  } else if (password.length < 8) {
    alert("password must contain at least 8 characters");
  } else if (!/[@#\-+*/]/.test(password)) {
    alert("password must contain at least one special character");
  } else {
    alert("valid password");
    return true;
  }
  return false;
};

// ! function to validate the sign in confirm password

const isPasswordConfirmed = (password, confirmPassword) => {
  if (confirmPassword !== password) {
    alert("passwords don't match");
  } else {
    alert("password is confirmed");
    return true;
  }
  return false;
};

// ! showing a prompt for choosing a service

let welcome = "";

while (welcome !== "4" && welcome !== "exit") {
  welcome = prompt(
    "greetings, please choose: 1) sign in, 2) log in, 3) change password, 4) exit",
  );

  if (welcome === "1" || welcome === "sign in") {
    let fullName = prompt("enter your full name");

    while (!isValidName(fullName)) {
      fullName = prompt("wrong name, try again");
    }

    let age = prompt("enter your age");

    while (!isValidAge(age)) {
      age = prompt("wrong age, try again");
    }

    let email = prompt("enter your email").toLowerCase();

    while (!isValidEmail(email)) {
      email = prompt("wrong email, try again").toLowerCase();
    }

    let password = prompt("enter your password");

    while (!isValidPassword(password)) {
      password = prompt("wrong password, try again");
    }

    let confirmPassword = prompt("enter your password again to confirm");

    while (!isPasswordConfirmed(password, confirmPassword)) {
      confirmPassword = prompt("passwords doesnt match , try again");
    }

    let newAccount = new Account(fullName, age, email, password);

    accountsArray.push(newAccount);

    alert("account created succesfully");
    alert("your balance is : " + newAccount.balance + " dh");
  } else if (welcome === "2" || welcome === "log in") {
    let email = prompt("enter your email").toLowerCase();

    let account = accountsArray.find((ele) => ele.email === email);

    while (!account) {
      email = prompt("account not found try again").toLowerCase();

      account = accountsArray.find((ele) => ele.email === email);
    }
    let password = prompt("enter your password");

    while (password !== account.password) {
      password = prompt("wrong password try again");
    }

    alert("welcome back " + account.name);
    alert("your balance is : " + account.balance + " dh");

    let service = "";

    while (service !== "1") {
      service = prompt(
        "choose a service : 1) log out , 2) withdraw, 3) deposit, 4) loan , 5) invest , 6) history",
      );

      if (service === "1" || service === "log out") {
        alert("you logged out");
      } else if (service === "2" || service === "withdraw") {
        let amount = Number(prompt("enter the amount you want to withdraw"));

        while (isNaN(amount) || amount <= 0 || amount > account.balance) {
          if (isNaN(amount) || amount <= 0) {
            amount = Number(prompt("invalid amount , pleas enter a valid amount"));
          } else if (amount > account.balance) {
            amount = Number(prompt("not enough balance try again"));
          }
        }

        account.balance = account.balance - amount;

        alert(
          "withdraw successfull , your balance is now : " +
            account.balance +
            " dh",
        );
      } else if (service === "3" || service === "deposit") {
      } else if (service === "4" || service === "loan") {
      } else if (service === "5" || service === "invest") {
      } else if (service === "6" || service === "history") {
      } else {
        alert("we don't have this option");
      }
    }
  } else if (welcome === "3" || welcome === "changing the password") {
  } else if (welcome === "4" || welcome === "exit") {
    alert("see you next time");
  } else {
    alert("we don't have this option");
  }
}
