const express = require("express");
const {
Client,
GatewayIntentBits
} = require("discord.js");

const app = express();

// ===============================
// WEB SERVER (Render Fix)
// ===============================

app.get("/", (req, res) => {
res.send("Bot is running!");
});

app.listen(3000, () => {
console.log("Web server running on port 3000");
});

// ===============================
// DISCORD CLIENT
// ===============================

const client = new Client({
intents: [
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMessages,
GatewayIntentBits.MessageContent
]
});

// ===============================
// READY EVENT
// ===============================

client.once("clientReady", () => {
console.log("🔥 Bot Ready: ${client.user.tag}");
});

// ===============================
// MESSAGE COMMANDS
// ===============================

client.on("messageCreate", async (message) => {

if (message.author.bot) return;

// PING COMMAND
if (message.content === "!ping") {
return message.reply("🏓 Pong!");
}

// HELP COMMAND
if (message.content === "!help") {
return message.reply("📌 Commands: !ping - Check bot !help - Show commands");
}
});

// ===============================
// ERROR HANDLER
// ===============================

process.on("uncaughtException", err => {
console.log("ERROR:", err);
});

// ===============================
// LOGIN
// ===============================

client.login(process.env.TOKEN);
