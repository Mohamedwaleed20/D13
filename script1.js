const tracks = [
    "./01. Khatfoony.flac",
    "./06. Shaif Amar.flac",
    "./11. Baba.flac",
    "./07. Ebtadena.flac"
];

let currentTrackIndex = 0;
const audioPlayer = document.getElementById('audio-player');
const seekBar = document.getElementById('seek-bar');

function loadTrack(index) {
    currentTrackIndex = index;
    audioPlayer.src = tracks[currentTrackIndex];
    audioPlayer.load();
    audioPlayer.play();
    updateTrackTitle();
}

function playTrack() {
    audioPlayer.play();
}

function pauseTrack() {
    audioPlayer.pause();
}

function stopTrack() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
}

function toggleMute() {
    audioPlayer.muted = !audioPlayer.muted;
}

audioPlayer.addEventListener('timeupdate', () => {
    seekBar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
});

seekBar.addEventListener('input', () => {
    audioPlayer.currentTime = (seekBar.value / 100) * audioPlayer.duration;
});

function updateTrackTitle() {
    const trackTitle = document.getElementById('track-title');
    trackTitle.innerText = `Playing: ${tracks[currentTrackIndex].split("/").pop().split(".")[0]}`;
}


loadTrack(currentTrackIndex);
