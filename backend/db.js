import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL connected.");

  db.query("CREATE DATABASE IF NOT EXISTS myapp_db", (err2) => {
    if (err2) throw err2;
    console.log("✅ Database ready.");

    db.changeUser({ database: "myapp_db" });

    const createTable = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        price DECIMAL(10,2)
      )
    `;
    db.query(createTable, (err3) => {
      if (err3) throw err3;
      console.log("✅ Products table ready.");
    });
  });
});

export default db;
