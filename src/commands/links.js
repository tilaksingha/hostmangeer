const Discord = require("discord.js");

/**
 * 
 * @param {Discord.Client} client 
 * @param {Discord.Message} message 
 * @param {Array} args 
 * @returns void
 */
exports.run = async (client, message, args) => {
    const LinksEmbed = new Discord.EmbedBuilder()
        .setColor("Blue")

        .addFields(
            {name: "Website", value: "", inline: true},
            {name: "Panel", value: "", inline: true},
            {name: "Service Status", value: "", inline: true},
            {name: "Uptime Site", value: "[", inline: true},
            {name: "Docs Site", value: "", inline: true},
            {name: "Billing Site", value: "", inline: true}
        )

    return message.reply({embeds: [LinksEmbed]});
};

exports.description = "Show links to DanBot Hosting services.";
