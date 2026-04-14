// Funções para lidar com o produto

const productType = {
  version: "Digital",
  tax: "x1",
};

// Hidden const
const apiURL = {
  url: "www.google.com/api",
};

const getProductFullName = async (codeId, productName) => {
  console.log(`${codeId} -- ${productName}`);
  await doBreakLine();
};

// Hidden function
const doBreakLine = async () => {
  console.log("\n");
};

const getProductLabel = async (productName) => {
  console.log(`\n`);

  console.log(`Product: ${productName}`);
};

// Exportar as funções
module.exports = {
  getProductFullName,
  getProductLabel,
  productType,
};
