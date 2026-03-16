fetch('http://localhost:3000/api/courses')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));