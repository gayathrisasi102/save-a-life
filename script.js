let donors = [];
function showDonorForm() {
  document.getElementById('donor-form').style.display = 'block';
  document.getElementById('needer-form').style.display = 'none';
  document.getElementById('donor-dataset').style.display = 'none';
}

function showNeederForm() {
  document.getElementById('needer-form').style.display = 'block';
  document.getElementById('donor-form').style.display = 'none';
  document.getElementById('donor-dataset').style.display = 'none';
}
function submitDonor(event) {
  event.preventDefault();

  const donor = {
    name: document.getElementById('donor-name').value,
    age: document.getElementById('donor-age').value,
    address: document.getElementById('donor-address').value,
    phone: document.getElementById('donor-phone').value,
    blood: document.getElementById('donor-blood').value,
    payment: document.getElementById('donor-payment').value
  };

  donors.push(donor);
  document.getElementById('donor-msg').textContent = "Thank you! Your donation application has been submitted. ❤️";
  document.getElementById('donor-form-data').reset();
}
function submitNeeder(event) {
  event.preventDefault();

  if (donors.length === 0) {
    document.getElementById('needer-msg').textContent = "No donors available currently. ❌";
    return;
  }
  alert("All is well");
  document.getElementById('needer-msg').textContent = "Your application has been submitted successfully! ✅";
  let tbody = document.getElementById('dataset-body');
  tbody.innerHTML = "";
  donors.forEach(d => {
    tbody.innerHTML += `<tr>
      <td>${d.name}</td>
      <td>${d.age}</td>
      <td>${d.address}</td>
      <td>${d.phone}</td>
      <td>${d.blood}</td>
      <td>${d.payment}</td>
    </tr>`;
  });

  document.getElementById('donor-dataset').style.display = 'block';
  document.getElementById('needer-form').style.display = 'none';
}
