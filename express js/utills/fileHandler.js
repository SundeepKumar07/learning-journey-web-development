const fs = require("fs");

const fileName = "contacts.json";

const loadContacts = () => {
  if (!fs.existsSync(fileName)) fs.writeFileSync(fileName, "[]");
  const data = fs.readFileSync(fileName, "utf-8");
  return JSON.parse(data);
};

const saveContacts = (contacts) => {
  fs.writeFileSync(fileName, JSON.stringify(contacts, null, 2));
};
module.exports = {loadContacts, saveContacts};