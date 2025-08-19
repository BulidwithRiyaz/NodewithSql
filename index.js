const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express =require('express');
const app = express();
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override')

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'node_app',
    password: 'Riyaz@code',
  });

  // home route for count of users
  app.get("/",(req,res) => {
    let q = "SELECT COUNT(*) FROM user";
    try {
        connection.query( q ,(err, results) => {
            if(err) throw err ;
            let count =results[0]['COUNT(*)'];
            res.render("home.ejs", {count});
          }
        );
      } catch {
        console.log("some error in database") ;
      }
  });

// show route  for show all data of user

app.get("/user",(req,res)=>{
  let q = "SELECT * FROM user";
    try {
        connection.query( q ,(err, results) => {
            if(err) throw err ;
            let users = results;
            res.render("show.ejs",{users});
          }
        );
      } catch {
        console.log("some error in database") ;
      }
});

app.get("/user/:id/edit" , (req ,res)=>{
  let {id}  =req.params;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query( q ,(err, results) => {
        if(err) throw err ;
        let user = results[0];
        console.log(user);
        res.render("edit.ejs", {user});
      }
    );
  } catch {
    console.log("some error in database") ;
  }

});

app.patch("/user/:id", (req, res) => {
  let {id} =req.params;
  let {password: formPass , username :newUsername} =req.body;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query( q ,(err, results) => {
        if(err) throw err ;
        let user = results[0];
        if(formPass != user.password){
          res.send("WRONG PASSWORD")
        }else{
          let q=`UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
          try {
            connection.query(q,(err,results) => {
              if(err) throw err;
              console.log(results);
              res.redirect("/user")
            })
          } catch{
            console.log("some error in database") ;
          }
        }
      }
    );
  } catch {
    console.log("some error in database") ;
  }
});

app.get("/user/:id/delete",(req,res)=>{
  let {id}  =req.params;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query( q ,(err, results) => {
        if(err) throw err ;
        let user = results[0];
        console.log(user);
        res.render("delete.ejs", {user});
      }
    );
  } catch {
    console.log("some error in database") ;
  }
});

app.delete("/user/:id", (req, res) => {
  let {id} =req.params;
  let {password: formPass} =req.body;
  let q =`SELECT * FROM user WHERE id='${id}'`;
  try {
    connection.query( q ,(err, results) => {
        if(err) throw err ;
        let user = results[0];
        if(formPass != user.password){
          res.send("WRONG PASSWORD FOR DELETE USER")
        }else{
          let q=`DELETE FROM user WHERE id = '${id}'`;
          try {
            connection.query(q,(err,results) => {
              if(err) throw err;
              console.log(results);
              res.redirect("/user")
            })
          } catch{
            console.log("some error in database") ;
          }
        }
      }
    );
  } catch {
    console.log("some error in database") ;
  }
});

app.get("/user/new",(req,res)=>{
  res.render("adduser.ejs");
})

app.post("/user/add", (req,res)=>{
  let id = uuidv4();
  let {username,email,password}=req.body;

  let q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
  let values = [id, username, email, password];

  connection.query(q, values, (err, results) => {
    if(err){
      if(err.code === 'ER_DUP_ENTRY'){
        return res.send("❌ User already exists!");
      }
      return res.send("⚠️ Database error");
    }
    console.log("Form data:", req.body);
    res.redirect("/");
  });
});


  // let q = `INSERT INTO \`user\` (\`id\`, \`username\`, \`email\`, \`password\`) VALUES ?;`;

  // let data =[];
 
  // for (let i = 0; i <= 100; i++) {
  //   data.push(getUser());
    
  // }

  // 
  // connection.end();
  


// function getUser() {
//     return [
//       faker.string.uuid(),
//       faker.internet.username(), // before version 9.1.0, use userName()
//       faker.internet.email(),
//       faker.internet.password(),
//     ]
//   }

app.listen("3030",(req,res) => {
  console.log("the app is listening at port 3030") ;
}) ;