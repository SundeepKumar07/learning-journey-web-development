// const http = require("http");

// const server1 = http.createServer((req, res) =>{
//   // res.writeHead(200, {"Content-type": "text/plain"});
//   res.writeHead(200, {"Content.type": "text/html"});
//   console.log(req.url);
//   if(req.url === '/')
//     // res.end("This is default page");
//     res.end("<h1>Welcome to Home Page</h1>");
//   else if(req.url === '/about'){
//     // res.end("Hello, Sundeep! Welcome to you first Node js task 🚀");
//     res.end('<h1>Hello, Sundeep! Welcome to you first Node js task 🚀</h1>');
//   }
//   else if(req.url === '/home'){
//     // res.end("Hello this is home section");
//     res.end("<h1>Hello this is home section</h1>");
//   }
//   else if(req.url === '/contact')
//     // res.end("Hello this is contact page");
//     res.end("<h1>Hello this is contact page</h1>");
//   else
//     res.end("Forbidden Error: 404");
// });

// server1.listen(3000, ()=>{
//   console.log("Server is running on http://localhost:3000");
// })

// const http = require("http");

// const server = http.createServer((req, res)=>{
//   res.writeHead(200, {"Content-type": "application/json"});
//   // res.end("<p.Congratulations, Sundeep! You are going toward your Goal</p>");
//   // res.end(JSON.stringify({name: "Sundeep", role: "Backend-Dev"}))
//   const time = new Date().toLocaleDateString();
//   res.end(JSON.stringify({time: time}));
// });

// server.listen(3000, ()=>{
//   console.log("Server is running on port 3000");
// })

const http = require("http");
const server = http.createServer((req, res)=>{
  const now = new Date();
  const date = now.toLocaleDateString();
  const time = now.toLocaleTimeString();
  const url = req.url;
  console.log(url);
    if(url === '/'){
      res.writeHead(200, {"Content-type": "application/json"});
      res.end(JSON.stringify({
        name: "Sundeep",
        role: "Dev",
        date: date,
        time: time
      }))
    }else if(url === '/about'){
      res.writeHead(200, {"Content-type": "application/json"});
      res.end(JSON.stringify({
        bio: "I'm Sundeep, a passionate web developer learning backend!",
        stack: ["HTML", "CSS", "JAVASCRIPT", "REACT", "NODE JS", 'EXPRESS', "MONGODB"],
        skills: ["Web developer", "CSS and OOP", "Digital Marketing"]
      }))
    }else{
      res.writeHead(404, {"Content-type": "application/json"});
      res.end(JSON.stringify({error: "Page not Found"}));
    }
})

server.listen(3000, ()=>{
  console.log("Server is running on port 300");
})