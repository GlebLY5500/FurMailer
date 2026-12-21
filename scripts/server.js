const server = require('http'); 
const proc = require('child_process')
const fs = require('fs/promises');

const HOST = 'localhost';
const PORT = '6767';

const SERVER = server.createServer(async (request, response)=>{
    if (request.url === '/') {
        const HTML = await fs.readFile('start.html', 'utf8');
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(HTML);
        return;
    }
    if (request.url === '/checkBot' && request.method === 'POST') {
        let body = '';
        for await (const chunk of request) {
            body += chunk;
        }

        try {
            const { token } = JSON.parse(body);

            const tgRes = await fetch(`https://api.telegram.org/bot${token}/getMe`);
            const tgData = await tgRes.json();

            if (!tgData.ok) {
                response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                response.end(JSON.stringify({ error: 'Неверный токен бота' }));
                return;
            }


            async function createFile() {
                await fs.writeFile('data/bots.important', JSON.stringify({name:tgData.result.username,token:token}), 'utf8');
            }
            createFile();
            console.log('Бот найден:', tgData.result.username);

            
            response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            response.end(JSON.stringify({ ok: true, botName: tgData.result.username }));
        } catch (err) {
            response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
            response.end(JSON.stringify({ error: 'Ошибка обработки запроса' }));
        }
        return;
    }

    response.writeHead(404);
    response.end('Not found');
})

SERVER.listen(PORT, HOST, ()=>{
    const URL = `http://${HOST}:${PORT}`;
    console.log("Server open");

    proc.exec(`start "" "${URL}"`);
});