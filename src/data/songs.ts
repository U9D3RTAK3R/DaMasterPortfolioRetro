export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  src: string;
}

/*
 * Add your Spotify top songs here.
 * Place mp3 files in public/music/ and set src to '/music/filename.mp3'.
 * cover: URL or path to album art (optional, can be empty string).
 *
 * Example:
 * { id: '1', title: 'Blinding Lights', artist: 'The Weeknd', cover: '', src: '/music/blinding-lights.mp3' },
 */
const songs: Song[] = [
  { id: '1', title: 'One More Wish (KR Version)', artist: 'Jung Soyeon', cover: '/covers/one-more-wish-wuwa.jpg', src: '/music/one-more-wish-wuwa.mp3' },
  { id: '2', title: 'Song Two', artist: 'Artist Two', cover: '', src: '' },
  { id: '3', title: 'Song Three', artist: 'Artist Three', cover: '', src: '' },
  { id: '4', title: 'Song Four', artist: 'Artist Four', cover: '', src: '' },
  { id: '5', title: 'Song Five', artist: 'Artist Five', cover: '', src: '' },
];

export default songs;
