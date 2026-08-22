const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const app = express();

const BOT_TOKEN = process.env.BOT_TOKEN;
const bot = new TelegramBot(BOT_TOKEN);

app.get('/embed/:file_id', async (req, res) => {
  try {
    const fileId = req.params.file_id;
    const file = await bot.getFile(fileId);
    const directUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${file.file_path}`;

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body, html { margin:0; padding:0; width:100%; height:100%; background:#000; overflow:hidden; }
          video { width:100%; height:100%; object-fit:contain; }
        </style>
      </head>
      <body>
        <video controls autoplay name="media">
          <source src="${directUrl}" type="video/mp4">
        </video>
      </body>
      </html>
    `);
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

module.exports = app;
