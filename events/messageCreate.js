const { EmbedBuilder } = require("discord.js");

module.exports = async (message) => {

    if (message.author.bot) return;

    if (message.channel.id !== process.env.SUGGESTION_CHANNEL) return;


    const embed = new EmbedBuilder()
        .setColor("#000000")
        .setAuthor({
            name: message.author.username,
            iconURL: message.author.displayAvatarURL()
        })
        .setDescription(
            `⭐ **التقييم:**\n${message.content}`
        )
        .setTimestamp();


    await message.channel.send({
        embeds: [embed]
    });


    try {
        await message.delete();
    } catch (err) {
        console.log("❌ لم يتم حذف الرسالة:", err.message);
    }

};
