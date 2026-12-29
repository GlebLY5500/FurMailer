const server = require('http'); 
const proc = require('child_process')
const fs = require('fs/promises');

const TELEGRAM_API_URL = "https://api.telegram.org";

const HOST = 'FurMailer.localhost';
const PORT = '80';

const SERVER = server.createServer(async (request, response)=>{
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (request.method === 'OPTIONS') {
        response.writeHead(204);
        response.end();
        return;
    }

    if (request.url === '/') {
        response.setHeader('Content-Type', 'application/json');
        response.end("{\"server-status\": \"ok\"}");
        return;
    }
    if (request.method === "POST" && request.url === "/checkToken"){
        let RequestBody = "";
        for await (let chunk of request){
            RequestBody += chunk;
        }

        let resp = await fetch(`${TELEGRAM_API_URL}/bot${RequestBody}/getMe`);
        let respjson = await resp.json();
        
        response.setHeader('Content-Type', 'application/json');

        if(respjson.ok) {
            response.end(JSON.stringify({isValid:true}));
            return;
        }

        
        response.end(JSON.stringify({isValid:false}));
        return;
    }
    if (request.method === "POST" && request.url === "/getBot"){
        let RequestBody = "";
        for await (let chunk of request){
            RequestBody += chunk;
        }
        let resp = await fetch(`${TELEGRAM_API_URL}/bot${RequestBody}/getMe`);
        let respjson = await resp.json();
        
        let obj = {
            id: respjson.result.id,
            name: respjson.result.first_name,
            tag: `@`+respjson.result.username,
            pfp_link: ""
        }
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify(obj));
        return;
    }
    
    response.writeHead(404);
    response.end('Not found');
})

SERVER.listen(PORT, HOST, ()=>{
    //const URL = `http://${HOST}:${PORT}`;
    console.log(`Server open - (${HOST})`);
    console.log("(to close the server press CTRL+C or close the console window)");
    //proc.exec(`start "" "main.html"`);
});