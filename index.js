const { Client, GatewayIntentBits, EmbedBuilder, ActivityType } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
    ]
});

const PREFIX = "!";

client.on('ready', () => {
    console.log(`✅ Wil A Bot is online as ${client.user.tag}`);
    client.user.setActivity('YouTube Live 🔴', { type: ActivityType.Streaming, url: 'https://youtube.com/@Randomrudyyt' });
});

client.on('messageCreate', async message => {
    if (message.author.bot || !message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // Basic Commands
    if (command === 'ping') {
        message.reply(`🏓 Pong! Latency: ${Date.now() - message.createdTimestamp}ms`);
    }

    if (command === 'help') {
        const embed = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle('Wil A Bot - Commands')
            .setDescription('All-in-one bot for RandomRudyYT')
            .addFields(
                { name: '🔴 Streaming', value: '`!live` - Announce live stream\n`!schedule` - Show schedule' },
                { name: '🎉 Fun', value: '`!giveaway` - Start giveaway\n`!poll` - Create poll' },
                { name: '👋 Utility', value: '`!welcome` - Test welcome\n`!roles` - Reaction roles' },
                { name: '!clear <amount>' , value: 'Clear messages (Admin only)' }
            );
        message.channel.send({ embeds: [embed] });
    }

    // YouTube Live Command
    if (command === 'live') {
        const embed = new EmbedBuilder()
            .setColor('#FF0000')
            .setTitle('🔴 RandomRudyYT IS LIVE!')
            .setDescription('Come join the stream!')
            .setURL('https://youtube.com/@Randomrudyyt/live')
            .setTimestamp();
        message.channel.send({ embeds: [embed] });
    }
});

client.on('guildMemberAdd', member => {
    const channel = member.guild.channels.cache.find(ch => ch.name === 'welcome');
    if (channel) {
        channel.send(`Welcome <@${member.id}> to the server! Make sure to check the rules and enjoy the streams! 🔥`);
    }
});

client.login(process.env.TOKEN);
