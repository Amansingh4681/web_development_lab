
// Q8: Interactive List
document.getElementById('addBtn').addEventListener('click', function () {
  const txt = document.getElementById('newItem').value.trim();
  if (txt === '') {
    alert('Enter an item');
    return;
  }
  const li = document.createElement('li');
  li.textContent = txt;
  document.getElementById('itemList').appendChild(li);
  document.getElementById('newItem').value = '';
});

// Q9: Form Validation
document.getElementById('valForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('vname').value.trim();
  const email = document.getElementById('vemail').value.trim();
  const phone = document.getElementById('vphone').value.trim();

  if (name === '') {
    alert('Name cannot be empty');
    return;
  }
  if (!email.includes('@')) {
    alert('Invalid email');
    return;
  }
  if (phone.length !== 10) {
    alert('Phone must be 10 digits');
    return;
  }

  alert('Form is valid');
});

// Q10: Calculator
document.getElementById('calcBtn').addEventListener('click', function () {
  const a = parseFloat(document.getElementById('num1').value);
  const b = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('op').value;

  if (isNaN(a) || isNaN(b)) {
    alert('Enter valid numbers');
    return;
  }

  let result;
  if (op === 'add') result = a + b;
  else if (op === 'sub') result = a - b;
  else if (op === 'mul') result = a * b;
  else if (op === 'div') result = a / b;

  document.getElementById('resVal').textContent = result;
});
