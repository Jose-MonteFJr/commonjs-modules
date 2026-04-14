const { getProductFullName, getProductLabel } = require("./services/products"); // Destructuring
const statusAPI = require("./services/config");
const database = require("./services/database");

const main = async () => {
  console.log("Carrinho de compras:");

  await getProductFullName(48, "Rubber's duck");
  await getProductLabel("Mouse");

  // product.getProductFullName(48, "Rubber's duck");
  // product.getProductFullName(26, "Keyboard");

  await database.connectToDataBase("PostGresSQL");
};

main();
