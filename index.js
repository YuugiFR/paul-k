const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder,
  SlashCommandBuilder,
  EmbedBuilder
} = require('discord.js');
require('dotenv').config();

// Client
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Commande /jam
const commands = [
  new SlashCommandBuilder()
    .setName('jam')
    .setDescription('Envoie un message d’invitation au Jam Spotify')
    .addStringOption(option =>
      option
        .setName('lien')
        .setDescription('Lien du Jam Spotify (facultatif)')
        .setRequired(false)
    )
].map(c => c.toJSON());

// REST
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

client.once('ready', async () => {
  console.log(`✅ Connecté en tant que ${client.user.tag}`);
  try {
    const guildId = '1423750507218075740'; // 
    await rest.put(
      Routes.applicationGuildCommands(client.user.id, guildId),
      { body: commands }
    );
    console.log('✅ Commande /jam enregistrée !');
  } catch (err) {
    console.error('❌ Erreur d’enregistrement :', err);
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'jam') {
    const lien = interaction.options.getString('lien') || process.env.SPOTIFY_LINK;

    const jamButton = new ButtonBuilder()
      .setLabel('🎵 Rejoindre le Jam Spotify')
      .setStyle(ButtonStyle.Link)
      .setURL(lien);

    const row = new ActionRowBuilder().addComponents(jamButton);

    const embed = new EmbedBuilder()
      .setColor('#1DB954')
      .setTitle('🎶 Jam Spotify du serveur !')
      .setDescription('🕺 Rejoins la session musicale du moment et partage tes sons 🎧')
      .setFooter({ text: 'Lance ton propre Jam sur Spotify et colle le lien dans le salon !' });

    await interaction.reply({ embeds: [embed], components: [row] });
  }
});

client.login(process.env.DISCORD_TOKEN);
