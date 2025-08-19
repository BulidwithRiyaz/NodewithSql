const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');


const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'node_app',
    password: 'Riyaz@code',
  });

  let q = `INSERT INTO \`user\` (\`id\`, \`username\`, \`email\`, \`password\`) VALUES ?;`;

  let data =[];

  for (let i = 0; i <= 100; i++) {
    data.push(getUser());
    
  }

  try {
    connection.query( q , [data] ,(err, results) => {
        if(err) throw err ;
        console.log(results);
      }
    );
  } catch {
    console.log("some error in database") ;
  }

  connection.end();
  


function getUser() {
    return [
      faker.string.uuid(),
      faker.internet.username(), // before version 9.1.0, use userName()
      faker.internet.email(),
      faker.internet.password(),
    ]
  }


