const User = require("../model/user");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  await User.create({
    name,
    email,
    password,
  });
  return res.redirect("/");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
   if (!email || !password) {
    return res.render("login", {
      error: "Please enter both email and password.",
    });
  }

  const user = await User.findOne({email,password});
  if (!user){
    console.log("Error: Invalid username or password");
    return res.render("login", {
      error: "Invalid Username or Password",
    })};
  console.log("Successfully logged in to the home page!!")
  return res.render("home");
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};