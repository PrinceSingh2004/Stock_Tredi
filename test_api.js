const axios = require('axios');

async function test() {
  try {
    const res = await axios.post('http://127.0.0.1:5000/api/auth/register', {
      name: "Prince",
      email: "princeSingh@gmail.com",
      password: "password123"
    });
    console.log(res.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

test();
