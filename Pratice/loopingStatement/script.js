function sumOfDigit() {
  let num = parseInt(document.getElementById("number").value);

  let sum = 0;
  Math.abs(sum);

  while (num > 0) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }
  console.log(sum);
  document.getElementById("result").innerText = `The sum of Digit is ${sum}`;
}

function factorialNum() {
  let num = 10;
  for (let i = 1; i < num; i++) {}
}
