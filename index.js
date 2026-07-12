require("dotenv").config();

const {
    Client,
    GatewayIntentBits
} = require("discord.js");

const fs = require("fs");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});


// تحميل الأحداث
const eventsPath = "./events";

if (fs.existsSync(eventsPath)) {

    const eventFiles = fs.readdirSync(eventsPath)
        .filter(file => file.endsWith(".js"));

    for (const file of eventFiles) {

        const event = require(`./events/${file}`);

        if (file === "messageCreate.js") {
            client.on("messageCreate", event);
        }

    }
}


client.once("ready", () => {
    console.log(`✅ ${client.user.tag} Online`);
});


client.login(process.env.TOKEN);
