'use strict';
/* =============================================
   CLEINO FIT — Apple Music Integration
   Using MusicKit JS API
   ============================================= */

// ─── CONFIG ───────────────────────────────────────────────────────────────────
// You will need to generate a Developer Token from Apple Developer account
// and paste it in the modal or it will be loaded from localStorage

const WORKOUT_PLAYLISTS = [
  { name: 'Pure Workout', id: 'pl.567c8a7516434984bf8f00c86b5bbf49' },
  { name: 'Gym Flow', id: 'pl.5ee8333dbe944d9f9151e97d92f2c34a' },
  { name: 'Beast Mode', id: 'pl.f4d106fed2bd41149aaacabb233eb5eb' },
];

// ─── STATE ────────────────────────────────────────────────────────────────────

const music = {
  instance: null,
  devToken: localStorage.getItem('am_dev_token') || '',
  pollInterval: null,
  isPlaying: false,
  currentTrack: null,
};

// ─── MUSICKIT INIT ────────────────────────────────────────────────────────────

async function initMusicKit(devToken) {
  if (!devToken || devToken.length < 50) {
    alert('Please enter a valid Apple Music Developer Token.');
    return false;
  }

  try {
    await MusicKit.configure({
      developerToken: devToken,
      app: {
        name: 'CLEINO FIT',
        build: '1.0',
      },
    });

    music.instance = MusicKit.getInstance();
    music.devToken = devToken;
    localStorage.setItem('am_dev_token', devToken);

    // Authorize user
    const userToken = await music.instance.authorize();
    if (!userToken) {
      throw new Error('Authorization failed');
    }

    onMusicConnected();
    return true;
  } catch (err) {
    console.error('Apple Music init error:', err);
    showMusicError('Failed to connect Apple Music. Please check your token.');
    return false;
  }
}

// ─── PLAYBACK CONTROLS ───────────────────────────────────────────────────────

async function playPause() {
  if (!music.instance) return;
  
  if (music.instance.isPlaying) {
    await music.instance.pause();
  } else {
    await music.instance.play();
  }
  updatePlayerUI();
}

async function nextTrack() {
  if (!music.instance) return;
  await music.instance.skipToNextItem();
  setTimeout(updatePlayerUI, 300);
}

async function prevTrack() {
  if (!music.instance) return;
  await music.instance.skipToPreviousItem();
  setTimeout(updatePlayerUI, 300);
}

async function setVolume(vol) {
  if (!music.instance) return;
  music.instance.volume = vol / 100;
}

async function openWorkoutPlaylist() {
  const playlist = WORKOUT_PLAYLISTS[Math.floor(Math.random() * WORKOUT_PLAYLISTS.length)];
  window.open(`https://music.apple.com/playlist/${playlist.id}`, '_blank');
}

// ─── UI UPDATES ───────────────────────────────────────────────────────────────

function updatePlayerUI() {
  if (!music.instance) return;

  const bar = document.getElementById('music-bar');
  const titleEl = document.getElementById('sp-title');
  const artistEl = document.getElementById('sp-artist');
  const artEl = document.getElementById('sp-art');
  const playIcon = document.getElementById('sp-play-icon');

  const nowPlaying = music.instance.nowPlayingItem;

  if (!nowPlaying) {
    titleEl.textContent = 'Nothing playing';
    artistEl.textContent = 'Open Apple Music and start a track';
    artEl.src = '';
    artEl.style.display = 'none';
    playIcon.className = 'fas fa-play';
    music.isPlaying = false;
    return;
  }

  const track = nowPlaying.attributes;
  const artwork = track.artwork;
  const artUrl = artwork ? artwork.url.replace('{w}', '300').replace('{h}', '300') : '';

  titleEl.textContent = track.name || 'Unknown Track';
  artistEl.textContent = track.artistName || 'Unknown Artist';
  artEl.src = artUrl;
  artEl.style.display = artUrl ? 'block' : 'none';

  music.isPlaying = music.instance.isPlaying;
  playIcon.className = music.isPlaying ? 'fas fa-pause' : 'fas fa-play';
  bar.classList.remove('hidden');
}

function onMusicConnected() {
  const bar = document.getElementById('music-bar');
  const btnTxt = document.getElementById('music-btn-text');
  const modal = document.getElementById('setup-modal');

  bar.classList.remove('hidden');
  btnTxt.textContent = 'Apple Music ✓';
  modal.classList.add('hidden');

  // Listen for playback changes
  music.instance.addEventListener('playbackStateDidChange', updatePlayerUI);
  music.instance.addEventListener('nowPlayingItemDidChange', updatePlayerUI);

  updatePlayerUI();
  
  // Poll every 5s for safety
  if (music.pollInterval) clearInterval(music.pollInterval);
  music.pollInterval = setInterval(updatePlayerUI, 5000);
}

function disconnectMusic() {
  if (music.pollInterval) clearInterval(music.pollInterval);
  if (music.instance) {
    music.instance.removeEventListener('playbackStateDidChange', updatePlayerUI);
    music.instance.removeEventListener('nowPlayingItemDidChange', updatePlayerUI);
  }
  music.devToken = '';
  localStorage.removeItem('am_dev_token');
  document.getElementById('music-bar').classList.add('hidden');
  document.getElementById('music-btn-text').textContent = 'Connect Apple Music';
}

function showMusicError(msg) {
  console.error(msg);
  alert(msg);
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

function showSetupModal() {
  const modal = document.getElementById('setup-modal');
  const inputEl = document.getElementById('token-input');

  if (music.devToken) inputEl.value = music.devToken;
  modal.classList.remove('hidden');
}

// ─── EVENT LISTENERS ──────────────────────────────────────────────────────────

document.getElementById('music-btn').addEventListener('click', () => {
  if (music.instance && music.instance.isAuthorized) {
    // Already connected — toggle bar
    const bar = document.getElementById('music-bar');
    bar.classList.toggle('hidden');
  } else {
    showSetupModal();
  }
});

document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('setup-modal').classList.add('hidden');
});

document.getElementById('btn-connect-music').addEventListener('click', () => {
  const token = document.getElementById('token-input').value.trim();
  initMusicKit(token);
});

// Enter key in token input
document.getElementById('token-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const token = e.target.value.trim();
    initMusicKit(token);
  }
});

// Playback controls
document.getElementById('sp-play').addEventListener('click', playPause);
document.getElementById('sp-next').addEventListener('click', nextTrack);
document.getElementById('sp-prev').addEventListener('click', prevTrack);
document.getElementById('sp-vol').addEventListener('input', e => setVolume(e.target.value));
document.getElementById('sp-open-playlist').addEventListener('click', openWorkoutPlaylist);

// ─── INIT ─────────────────────────────────────────────────────────────────────

(async function init() {
  if (music.devToken) {
    // Try to reconnect with saved token
    await initMusicKit(music.devToken);
  }
})();
