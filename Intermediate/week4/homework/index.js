function Search(event) {
  event.preventDefault();

  let InputEvent = document.querySelector(".search-input");
  //alert(InputEvent.value);
  console.log(InputEvent.value);

  let headerh1 = document.querySelector(".current-city");
  headerh1.innerHTML = InputEvent.value;

  console.log(headerh1.innerHTML);
}

let form = document.querySelector("form");
form.addEventListener("submit", Search);

function getTime() {
  let now = new Date();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let thisDay = days[now.getDay()];
  let hours = now.getHours();
  let min = now.getMinutes();

  if (min < 10) {
    min = `0${min}`;
  }
  if (hours < 10) {
    hours = `0${hours}`;
  }

  let newDate = document.querySelector(".date");
  newDate.innerHTML = `${thisDay} ${hours}:${min}`;
}
console.log(getTime(new Date()));
