class Listener {
  constructor(playlistsService, mailSender) {
    this._playlistsService = playlistsService;
    this._mailSender = mailSender;

    this.listen = this.listen.bind(this);
  }

  async listen(message) {
    try {
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());

      // Ambil data playlist beserta songs
      const playlist = await this._playlistsService.getPlaylistById(playlistId);

      // Format data sesuai struktur yang diminta
      const result = {
        playlist: {
          id: playlist.id,
          name: playlist.name,
          songs: playlist.songs.map((song) => ({
            id: song.id,
            title: song.title,
            performer: song.performer,
          })),
        },
      };

      // Kirim email
      await this._mailSender.sendEmail(targetEmail, "Export Playlist", JSON.stringify(result, null, 2));

      console.log(`Email sent to ${targetEmail} for playlist ${playlistId}`);
    } catch (error) {
      console.error("Error processing message:", error);
    }
  }
}

module.exports = Listener;
