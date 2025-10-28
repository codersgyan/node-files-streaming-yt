import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ❌ WRONG WAY
app.get('/download-wrong', (req, res) => {
    const filePath = path.join(__dirname, 'large-video.mp4');

    fs.readFile(filePath, (err, data) => {
        if (err) {
            return res.status(500).send('Error reading file');
        }

        res.setHeader('Content-Type', 'video/mp4');
        res.send(data);
    });
});

// ✅ RIGHT WAY: Streaming the file
app.get('/download-right', (req, res) => {
    const filePath = path.join(__dirname, 'large-video.mp4');

    // Check if file exists
    if (!fs.existsSync(filePath)) {
        return res.status(404).send('File not found');
    }

    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Disposition', 'attachment; filename="video.mp4"');

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on('error', (err) => {
        res.status(500).send('Error streaming file');
    });
});

// ✅ EVEN BETTER: Using Express built-in methods
app.get('/download-best', (req, res) => {
    const filePath = path.join(__dirname, 'large-video.mp4');

    // Express handles streaming automatically with sendFile
    res.sendFile(filePath, (err) => {
        if (err) {
            res.status(500).send('Error sending file');
        }
    });
});

// ✅ Or for downloads with proper headers
app.get('/download-attachment', (req, res) => {
    const filePath = path.join(__dirname, 'large-video.mp4');
    res.download(filePath, 'my-video.mp4'); // Streams + sets headers automatically
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
