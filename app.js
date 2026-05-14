document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    
    const userData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value,
        nationality: document.getElementById('nationality').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        address: document.getElementById('address').value
    };

    
    localStorage.setItem('registeredUser', JSON.stringify(userData));

    
    const msg = document.getElementById('msg');
    msg.innerText = "Data successfully saved in Local Storage!";
    
   
    document.getElementById('userForm').reset();
    console.log(userData)
});