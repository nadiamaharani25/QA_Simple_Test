import mysql from "mysql2/promise";

async function seed() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
  });

  console.log("🔄 Resetting database...");

  await connection.query("DROP DATABASE IF EXISTS myapp_db");
  await connection.query("CREATE DATABASE myapp_db");
  await connection.query("USE myapp_db");

  await connection.query(`
    CREATE TABLE products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(15) NOT NULL,
      image_url VARCHAR(255)
    )
  `);
  
  const products = [
    ["Laptop Pro 15", 15000000, "/uploads/laptop_pro_15.png"],
    ["Laptop Air 13", 12000000, "/uploads/laptop_air_13.webp"],
    ["Smartphone X", 8500000, "/uploads/smartphone_x.jpg"],
    ["Smartphone Mini", 5500000, "/uploads/smartphone_mini.webp"],
    ["Tablet Plus", 7000000, "/uploads/tablet_plus.jpg"],
    ["Tablet Mini", 4500000, "/uploads/tablet_mini.webp"],
    ["Wireless Earbuds", 1200000, "/uploads/wireless_earbuds.jpg"],
    ["Smartwatch Gen 5", 3500000, "/uploads/smartwatch_gen5.webp"],
    ["Gaming Mouse", 800000, "/uploads/gaming_mouse.webp"],
    ["Mechanical Keyboard", 2200000, "/uploads/mechanical_keyboaard.jpg"],
    ["4K Monitor", 5000000, "/uploads/4k_monitor.webp"],
    ["External SSD 1TB", 2500000, "/uploads/external_ssd_1tb.jpg"],
    ["Power Bank 20000mAh", 650000, "/uploads/powerbank_2000mah.webp"],
    ["Bluetooth Speaker", 1500000, "/uploads/bluetooth_speaker.jpeg"],
    ["Office Chair", 1800000, "/uploads/office_chair.webp"],
    ["Standing Desk", 3500000, "/uploads/standing_desk.jpg"],
    ["Printer Inkjet", 1200000, "/uploads/printer_inkjet.webp"],
    ["Projector HD", 4500000, "/uploads/proyektor_hd.jpg"],
    ["Router WiFi 6", 1700000, "/uploads/router_wifi6.jpg"],
    ["VR Headset", 7500000, "/uploads/vr_headset.webp"],
  ];
  
  
  await connection.query(
    "INSERT INTO products (name, price, image_url) VALUES ?",
    [products.map(p => [...p])]
  );
  
  

  console.log("✅ Database `myapp_db` seeded with dummy data!");
  await connection.end();
}

seed().catch((err) => {
  console.error("❌ Error seeding database:", err);
});
