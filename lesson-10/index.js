// DOM

const body = document.body;

const container = document.createElement("div");
container.classList.add("container");

body.prepend(container);

const firstExample = document.createElement("div");
firstExample.classList.add("fisrt-example");

const fisrtButton = document.createElement("button");
fisrtButton.classList.add("fisrt-button");
fisrtButton.textContent = "Click";

const fisrtResult = document.createElement("div");
fisrtResult.classList.add("fisrt-result");

const fisrtSpan = document.createElement("span");

fisrtResult.appendChild(fisrtSpan);

firstExample.append(fisrtButton, fisrtResult);

// Second

const secondExample = document.createElement("div");
secondExample.classList.add("second-example");

// Third

const thirdExample = document.createElement("div");
thirdExample.classList.add("third-example");

container.append(firstExample, secondExample, thirdExample);

fisrtButton.addEventListener("click", function () {
  let sum = 0;

  for (let i = 1; i <= 100; i++) {
    sum += i;
  }

  return (fisrtSpan.innerHTML = sum);
});

//   let numbers = [];
//   for (let i = 1; i <= 10; i++) {
//     numbers.push(i);
//   }

//   return (fisrtSpan.innerHTML = numbers.join(" "));

//   isEvenNumbers = []
//   if(i % 2 === 0){}
