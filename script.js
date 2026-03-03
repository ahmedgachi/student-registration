


document.getElementById("studentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const file = document.getElementById("photo").files[0];
  const reader = new FileReader();

  reader.onload = function() {

    const branches = [];
    document.querySelectorAll("input[name=branch]:checked")
      .forEach(cb => branches.push(cb.value));

    const gender = document.querySelector("input[name=gender]:checked").value;

    localStorage.setItem("firstName", document.getElementById("firstName").value);
    localStorage.setItem("lastName", document.getElementById("lastName").value);
    localStorage.setItem("phone", document.getElementById("phone").value);
    localStorage.setItem("email", document.getElementById("email").value);
    localStorage.setItem("username", document.getElementById("username").value);
    localStorage.setItem("dob", document.getElementById("dob").value);
    localStorage.setItem("address", document.getElementById("address").value);
    localStorage.setItem("gender", gender);
    localStorage.setItem("branches", branches.join(", "));
    
    localStorage.setItem("photo", reader.result);

    window.location.href = "result.html";
  };

  if (file) {
    reader.readAsDataURL(file);
  }
});

