const {loadContacts, saveContacts} = require('../utills/fileHandler.js');

exports.getHome = (req, res) => {
  res.send("Welcome to first express app");
};

exports.addContact = (req, res) => {
  const { name, phone, email } = req.body;
  const contacts = loadContacts();
  contacts.push({ name, phone, email });
  saveContacts(contacts);
  res.status(201).json({ message: "Contact added!" });
};

exports.getAllContacts = (req, res) => {
  const contacts = loadContacts();
  res.json(contacts);
};

exports.getSingleContact = (req, res) => {
  const contacts = loadContacts();
  const name = req.params.name;
  const found = contacts.find(c => c.name.toLowerCase() === name.toLowerCase());
  if (found) res.json(found);
  else res.status(404).json({ message: "Contact not found" });
};

exports.deleteContact = (req, res) => {
  const contacts = loadContacts();
  const name = req.params.name;
  const updated = contacts.filter(c => c.name.toLowerCase() !== name.toLowerCase());
  if (updated.length < contacts.length) {
    saveContacts(updated);
    res.json({ message: "Contact deleted" });
  } else {
    res.status(404).json({ message: "Contact not found" });
  }
};

exports.updateContact = (req, res) => {
  const contacts = loadContacts();
  const name = req.params.name;
  const index = contacts.findIndex(c => c.name.toLowerCase() === name.toLowerCase());
  if (index !== -1) {
    contacts[index] = { ...contacts[index], ...req.body };
    saveContacts(contacts);
    res.json({ message: "Contact updated", contact: contacts[index] });
  } else {
    res.status(404).json({ message: "Contact not found" });
  }
};
