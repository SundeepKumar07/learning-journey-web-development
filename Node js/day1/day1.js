const fs = require("fs");

fs.writeFile("structured.json", JSON.stringify([]), (err) => {
  if (err) console.log(err);
  console.log("file created");
})

const newData = {
  name: "Sundeep",
  role: "Dev",
  skill: "MERN STACK"
}

fs.readFile("structured.json", 'utf8', (err, data) => {
  if (err) console.log(err);
  const appended = JSON.parse(data);
  appended.push(newData);
  fs.writeFile("structured.json", JSON.stringify(appended, null, 2), (err) => {
    if (err) console.log(err);
    console.log("DAta appended Successfully!!");
    fs.readFile("structured.json", 'utf8', (err, data) => {
      if (err) {
        return console.log("Error reading file:", err);
      }
      console.log("File content: \n", data); // this is your JSON string
    });
  })
})

