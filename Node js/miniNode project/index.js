const fs = require("fs");
const command = process.argv[2];

// npm install chalk
// const chalk = require("chalk");
// console.log(chalk.green("✅ Contact added successfully"));
// console.log(chalk.red("❌ Contact not found"));
// console.log(chalk.yellow("📜 Contact list:"));

const fileName = "./contact.json";
if (!fs.existsSync(fileName)) {
    fs.writeFileSync(fileName, JSON.stringify([]));
}

const loadContact = () => {
    const data = fs.readFileSync(fileName, "utf8");
    return JSON.parse(data);
}

const saveContact = (contacts) => {
    fs.writeFileSync(fileName, JSON.stringify(contacts, null, 2))
}

if (command === 'add') {
    const name = process.argv[3];
    const phone = process.argv[4];
    const email = process.argv[5];

    const contacts = loadContact();
    const duplicate = contacts.find(c => c.name.toLowerCase() === name.toLowerCase());
    if (duplicate) {
        console.log("❌ Contact with this name already exists.");
        return;
    }
    contacts.push({ name, phone, email });
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isValidPhone = /^[0-9]{10,15}$/.test(phone);

    if (!isValidEmail || !isValidPhone) {
        console.log("❌ Invalid email or phone number.");
        return;
    }
    saveContact(contacts);
    console.log("Contact added successfully");
}
else if (command === 'list') {
    const contacts = loadContact();
    console.log("Contact list......\n");
    contacts.forEach((contact, index) => {
        console.log(`${index + 1}, ${contact.name}-${contact.phone}-${contact.email}`);;
    });
}
else if (command === 'read') {
    const name = process.argv[3];
    const contacts = loadContact();
    const found = contacts.find((c) => c.name.toLowerCase() === name.toLowerCase());

    if (found) {
        console.log("Contact found...");
        console.log(found);
    }
    else {
        console.log("Contact not found");
    }
}
else if (command === 'delete') {
    const name = process.argv[3];
    let contacts = loadContact();
    const originalLength = contacts.length;
    contacts = contacts.filter(c => c.name.toLowerCase() !== name.toLowerCase());
    if (contacts.length < originalLength) {
        saveContact(contacts);
        console.log("contact deleted..");
    }
    else {
        console.log("contact not found");
    }
}
else {
    console.log("📌 Usage:");
    console.log('  node index.js add "Name" "Phone" "Email"');
    console.log('  node index.js list');
    console.log('  node index.js read "Name"');
    console.log('  node index.js delete "Name"');
}