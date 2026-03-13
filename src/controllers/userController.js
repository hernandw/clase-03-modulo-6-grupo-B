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
    const products = JSON.parse(fs.readFileSync("./src/data/products.json", "utf8"));
  res.json(products);
};

const addProduct = (req, res)=>{
  res.send('Producto agregado con éxito')
}

const addUser = (req, res)=>{
  res.send('Usuario agregado con éxito')
}

export { home, about, contact, getUsers, getProducts, addProduct, addUser };
