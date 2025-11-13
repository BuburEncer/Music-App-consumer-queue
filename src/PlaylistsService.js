const { Pool } = require("pg");

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistById(playlistId) {
    // Query untuk mendapatkan data playlist
    const playlistQuery = {
      text: "SELECT id, name FROM playlists WHERE id = $1",
      values: [playlistId],
    };

    const playlistResult = await this._pool.query(playlistQuery);

    if (!playlistResult.rows.length) {
      throw new Error("Playlist tidak ditemukan");
    }

    const playlist = playlistResult.rows[0];

    // Query untuk mendapatkan songs di playlist
    const songsQuery = {
      text: `SELECT songs.id, songs.title, songs.performer 
             FROM songs
             INNER JOIN playlist_songs ON songs.id = playlist_songs.song_id
             WHERE playlist_songs.playlist_id = $1`,
      values: [playlistId],
    };

    const songsResult = await this._pool.query(songsQuery);

    return {
      id: playlist.id,
      name: playlist.name,
      songs: songsResult.rows,
    };
  }
}

module.exports = PlaylistsService;
