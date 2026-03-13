import fs from "fs";

const home = (req, res) => {
  res.send("Página Principal desde Router");
};

const about = (req, res) => {
  res.send("Página de Nosotros desde Router");
};

const contact = (req, res) => {
  res.send("página de contactos desde Router'");
};

const getUsers = (req, res) => {
  const users = JSON.parse(fs.readFileSync("./src/data/users.json", "utf8"));
  res.json(users);
};

const getProducts = (req, res) => {
  const products = JSON.parse(
    fs.readFileSync("./src/data/products.json", "utf8"),
  );
  res.json(products);
};

const addProduct = (req, res) => {
  const product = req.body;
  const products = JSON.parse(
    fs.readFileSync("./src/data/products.json", "utf8"),
  );
  products.push(product);
  fs.writeFileSync("./src/data/products.json", JSON.stringify(products));

  res.send("Producto agregado con éxito");
};

const addUser = (req, res) => {
  const user = req.body;
  //Leer primero el archivo
  const users = JSON.parse(fs.readFileSync("./src/data/users.json", "utf8"));
  //agrega con el metodo push
  users.push(user);
  fs.writeFileSync("./src/data/users.json", JSON.stringify(users));

  res.send("Usuario agregado con éxito");
};

export { home, about, contact, getUsers, getProducts, addProduct, addUser };
