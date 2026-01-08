let span = document.querySelectorAll("span");
let btn = document.querySelector("#btn");
let email = document.form.email;
let password = document.form.password;

const user = ["javohirtojaliyev15@gmail.com", 7979];

btn.addEventListener("click", function (e) {
  let inputvalue = email.value;
  let passwordvalue = password.value;

  emailCheck(inputvalue);
  passwordcheck(passwordvalue);

  if (user[0] == inputvalue && user[1] == passwordvalue) {
    form.action = "https://kun.uz/";
  } else {
    e.preventDefault();
  }
});

function emailCheck(value) {
  if (value == user[0]) {
    span[0].innerHTML = `<i class="fa-sharp fa-solid fa-circle-check"></i>`;
    span[0].style.color = "green";
    document.querySelector("#envelop").style.color = "green";
    email.style.color = "green";
  } else {
    span[0].innerHTML = `<i class="fa-sharp fa-solid fa-triangle-exclamation"></i>`;
    span[0].style.color = "red";
    document.querySelector("#envelop").style.color = "red";
    email.style.color = "red";
  }
}

function passwordcheck(value) {
  if (value == user[1]) {
    span[1].innerHTML = `<i class="fa-sharp fa-solid fa-circle-check"></i>`;
    span[1].style.color = "green";
    document.querySelector("#lock").style.color = "green";
    password.style.color = "green";
  } else {
    span[1].innerHTML = `<i class="fa-sharp fa-solid fa-triangle-exclamation"></i>`;
    span[1].style.color = "red";
    document.querySelector("#lock").style.color = "red";
    password.style.color = "red";
  }
}
