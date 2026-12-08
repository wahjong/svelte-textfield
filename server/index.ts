/**
 * How to upload Image in Node JS and Handle File Size, Type with Multer
 * https://www.jsmount.com/upload-image-in-node-js-with-multer/
 */
import cors from 'cors';
import https from 'node:https';
import compression from 'compression';
import express from 'express';
import bodyParser from 'body-parser';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

function getLocalIp() {
    for (let interfaces of Object.values(os.networkInterfaces())) {
        if (!interfaces) continue;
        for (let int of interfaces) {
            if (int.address.startsWith('10.') ||
                int.address.startsWith('192.') ) {
                return int.address;
            }
        }
    }
}

const eth1 = getLocalIp();

const credentials = {
    key: fs.readFileSync(`./${eth1}.key`, 'utf8'),
    cert: fs.readFileSync(`./${eth1}.crt`, 'utf8')
};

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());
app.use(compression());

app.use(express.static(path.join('../html/')));

app.get('/api/', function(req, res) {

	res.status(200);

	fs.readFile('data.json', 'utf8', (err, data) => {
		if (err) {
			console.error(err);
		}
		console.log('data', data);
		res.send(data);
	});

});

var httpsServer = https.createServer(credentials, app)
	.listen(8043, eth1, () => {
		console.log('HTTPS server starting', httpsServer.address())
	});
