function checkNumber(num, callback) {
  callback(num);
}

checkNumber(17, (num) => {
  if (num <= 1) return console.log(false);
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return console.log(false);
  }
  console.log(true);
});

