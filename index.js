const http = require('http');
http.createServer((req, res) => {
    res.end("hello this is raveena");
}).listen(3000);