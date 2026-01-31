
const contactHandler = (req, res, next) => {
     res.write(`
    <h1>Form Data</h1>
      <form action='/contact-us' method='POST'>
      Name: <input type='text' name='name'><br>
      Gender: <input type='radio' name='gender' value='male'> Male <input type='radio' name='gender' value='female'> Female<br>
      Email: <input type='email' name='email'><br>
      Password: <input type='password' name='password'><br>
      <input type='submit' value='Submit'>
      </form>
    `);
    res.end();
};

module.exports = contactHandler;