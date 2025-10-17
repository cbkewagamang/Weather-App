let now = new Date();
console.log(now);

console.log(now.getMilliseconds());

console.log(now.getDay());

console.log(now.getFullYear());

console.log(now.getMonth());

console.log(now.getFullYear());

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
let Now = new Date();
let h2 = document.querySelector("h2");

let thisDay = days[Now.getDay()];
let thisMonth = months[Now.getMonth()];
let date = Now.getDate();
let year = Now.getFullYear();

h2.innerHTML = `Today is ${thisDay}, ${thisMonth} ${date}, ${year}`;

function formatDate(date) {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let thisDay = days[Now.getDay()];
  let thisMonth = months[Now.getMonth()];
  let ddate = Now.getDate();
  let year = Now.getFullYear();

  return `${thisDay}, ${thisMonth} ${ddate}, ${year}`;
}
console.log(formatDate(new Date()));
