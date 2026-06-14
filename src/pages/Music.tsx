import { useState, useRef, useEffect, useCallback } from 'react';
import VolumeKnob from '@/components/ui/control-knob';
// import { FloatingRobot } from '../components/FloatingRobot';

// Library icons
import iconGodMode from '@/assets/Library icons/GodMode.png';
import iconDeepFocus from '@/assets/Library icons/DeepFocus.png';
import iconNightCoding from '@/assets/Library icons/NightCoding.png';
import iconPlaylist from '@/assets/Library icons/Playlist.png';

// Thumbnails
import thumb52Bars from '@/assets/Thumbnail/52-Bars.png';
import thumbAamJahe from '@/assets/Thumbnail/Aam-jehe-Munde.png';
import thumbVenom from '@/assets/Thumbnail/venom.png';
import thumbHope from '@/assets/Thumbnail/Hope.png';
import thumbSearch from '@/assets/Thumbnail/The-search.png';
import thumbGrowUp from '@/assets/Thumbnail/When-I-Grow-Up.png';
import thumbShivTandav from '@/assets/Thumbnail/Shiv-Tandav.png';
import thumbShoorveer from '@/assets/Thumbnail/shoorveer3.png';
import thumbGoldenBrown from '@/assets/Thumbnail/GoldenBrown.png';
import thumbVardaan from '@/assets/Thumbnail/Vardaan.png';
import thumbWinning from '@/assets/Thumbnail/Winning-speech.png';
import thumbAarambh from '@/assets/Thumbnail/aarambh-hai-prachand.png';
import thumbSkyfall from '@/assets/Thumbnail/skyfall.png';
import thumbOnOn from '@/assets/Thumbnail/On&on.png';
import thumbRoyalty from '@/assets/Thumbnail/Royalty.png';
import thumbStarboy from '@/assets/Thumbnail/starboy.png';
import thumbMemoryReboot from '@/assets/Thumbnail/MemoryReboot.png';
import thumbClandestina from '@/assets/Thumbnail/Clandestina.png';
import thumbFearless from '@/assets/Thumbnail/Fearless-pt-II.png';
import thumbDarkside from '@/assets/Thumbnail/darkside.png';
import thumbUnstoppable from '@/assets/Thumbnail/Unstoppable.png';
import thumbControl from '@/assets/Thumbnail/control.png';
import thumb40Hz from '@/assets/Thumbnail/40hz-Bineural-Beats.png';
import thumbDeepGamma from '@/assets/Thumbnail/deepGemmaWaves.png';
import thumbAlphaTheta from '@/assets/Thumbnail/alphathetaWaves.png';
import thumb528Hz from '@/assets/Thumbnail/528Hz-sound-Bath.png';
import thumbDeepFocus from '@/assets/Thumbnail/Deep-focusMeditation.png';
import thumbPowerNap from '@/assets/Thumbnail/PowerNap.png';
import thumbDandelion from '@/assets/Thumbnail/Dandelion.png';
import thumbDaylight from '@/assets/Thumbnail/Daylight.png';
import thumbPerfect from '@/assets/Thumbnail/Perfect.png';
import thumbSailor from '@/assets/Thumbnail/Sailor.png';
import thumbLoveStory from '@/assets/Thumbnail/LoveStory.png';
import thumbEyeOnYou from "@/assets/Thumbnail/i've-got-my-eyes-on-you.png";
import thumbIWannaBeYours from '@/assets/Thumbnail/IWannaBeYours.png';
import thumbInfinity from '@/assets/Thumbnail/Infinity.png';
import thumbDieWithASmile from '@/assets/Thumbnail/DieWithASmile.png';
import thumbDietMtnDew from '@/assets/Thumbnail/DietMountainDew.png';
import thumb7Years from '@/assets/Thumbnail/7years.png';
import thumbCold from '@/assets/Thumbnail/cold.png';
import thumbWasted from '@/assets/Thumbnail/Wasted.png';
import thumbNightChanges from '@/assets/Thumbnail/NightChanges.png';
import thumbPlaydate from '@/assets/Thumbnail/PlayDAte.png';
import thumbSnowman from '@/assets/Thumbnail/Snowman.png';
import thumbSweaterWeather from '@/assets/Thumbnail/SweaterWheather.png';

// God Mode Flow root assets
import gm01 from '@/assets/52_Bars_Official_Video_Karan_Aujla_Ikky_Four_You_EP_First_Song_Latest_Punjabi_Songs_2023_128kbps.webm';
import gm02 from '@/assets/Aam_Jahe_Munde_Parmish_Verma_feat_Pardhaan_Desi_Crew_Laddi_Chahal_256kbps.webm';
import gm03 from '@/assets/Eminem_-_Venom_128KBPS.webm';
import gm04 from '@/assets/NF_-_HOPE_256kbps.webm';
import gm05 from '@/assets/NF_-_The_Search_256kbps.webm';
import gm06 from '@/assets/NF_-_When_I_Grow_Up_256kbps.webm';
import gm07 from '@/assets/Shiv_Tandav_Stotram_Lyrics_-_Shankar_Mahadevan_256KBPS.webm';
import gm08 from '@/assets/SHOORVEER_3_-_A_Tribute_to_Rapperiya_Baalam_Ft._Shambho_I_Meetu_Solanki_256kbps.webm';
import gm09 from '@/assets/The_Stranglers_-_Golden_Brown_128KBPS.webm';
import gm10 from '@/assets/VARDAAN_-_CARRYMINATI_X_Wily_Frenzy_256kbps.webm';
import gm11 from '@/assets/Winning_Speech_Music_Video_Karan_Aujla_Mxrci_Latest_Punjabi_Songs_2024_256kbps.webm';
import gm12 from '@/assets/_Aarambh_hai_Prachand_Full_Song_with_HINDI_LYRICS_128kbps.webm';

// God Mode folder
import gmf01 from '@/assets/God mode/Adele_-_Skyfall_Lyrics_256kbps.webm';
import gmf02 from '@/assets/God mode/Cartoon_J_ja_-_On_On_Lyrics_feat._Daniel_Levi_256kbps.webm';
import gmf03 from '@/assets/God mode/Egzod & Maestro Chives - Royalty (Lyrics) ft. Neoni.mp3';
import gmf04 from '@/assets/God mode/Gojo_Satoru_-_Starboy_Edit_AMV_256KBPS.webm';
import gmf05 from '@/assets/God mode/GoodBye_Nanami_-_Memory_Reboot_EDIT_AMV_Quick_256KBPS.webm';
import gmf06 from '@/assets/God mode/JVSTIN_-_CLANDESTINA_TikTok_Remix_LYRICS_256kbps.webm';
import gmf07 from '@/assets/God mode/Lost_Sky_-_Fearless_pt.II_feat._Chris_Linton_Trap_NCS_-_Copyright_Free_Music_256kbps.webm';
import gmf08 from '@/assets/God mode/NEONI_-_Darkside_Lyrics_256kbps.webm';
import gmf09 from '@/assets/God mode/Sia_-_Unstoppable_Lyrics_48KBPS.mp4';
import gmf10 from '@/assets/God mode/Unknown_Brain_x_Rival_-_Control_feat._Jex_Trap_NCS_-_Copyright_Free_Music_256kbps.webm';

// Deep Focus
import df01 from '@/assets/deep focus/40Hz_Binaural_Beats_5_Minutes_for_Intense_Focus_48KBPS.mp4';
import df02 from '@/assets/deep focus/5-Minute_Deep_Gamma_Wave_Meditation_Music_-_Unlock_Focus_Clarity_Instantly_256KBPS.webm';
import df03 from '@/assets/deep focus/5-Minute_Meditation_Music_Alpha_Theta_Waves_Binaural_Beats_for_Relaxation_Focus_LOW.mp4';
import df04 from '@/assets/deep focus/528_Hz_Sound_Bath_5_Minute_Meditation_Positive_Change_Solfeggio_Frequency_Series_256KBPS.webm';
import df05 from '@/assets/deep focus/5_Minute_Deep_Focus_Meditation_Music_48KBPS.mp4';
import df06 from '@/assets/deep focus/6-Minute_POWER_NAP_for_Energy_and_Focus_The_Best_Binaural_Beats_256KBPS.webm';

// Night Coding
import nc01 from '@/assets/Night Coding/Dandelion-Slowed_reverb_Nightmare_256KBPS.webm';
import nc02 from '@/assets/Night Coding/David_Kushner_-_Daylight_Official_Music_Video_128KBPS.mp4';
import nc03 from '@/assets/Night Coding/Ed_Sheeran_-_Perfect_Official_Music_Video_256KBPS.webm';
import nc04 from '@/assets/Night Coding/Gigi_Perez_-_Sailor_Song_Lyrics_256kbps.webm';
import nc05 from '@/assets/Night Coding/Indila_-_Love_Story_Slowed-Reverb_128kbps.mp4';
import nc06 from '@/assets/Night Coding/I_ve_got_my_eye_on_you._256KBPS.webm';
import nc07 from '@/assets/Night Coding/I_Wanna_Be_Yours_128KBPS.mp4';
import nc08 from '@/assets/Night Coding/Jaymes_Young_-_Infinity_128kbps.mp4';
import nc09 from '@/assets/Night Coding/Lady_Gaga_Bruno_Mars_-_Die_With_A_Smile_Official_Music_Video_128kbps.mp4';
import nc10 from '@/assets/Night Coding/Lana_Del_Rey-Diet_Mountain_Dew_The_Flight_Demo-lyrics_128kbps.mp4';
import nc11 from '@/assets/Night Coding/Lukas_Graham_-_7_Years_Official_Music_Video_128kbps.mp4';
import nc12 from '@/assets/Night Coding/NEFFEX_-_Cold_Copyright_Free_No.60_256kbps.webm';
import nc13 from '@/assets/Night Coding/NIGHTCORE_-_huken_x_murkish_-_WASTED_Bass_Boosted_Juice_Wrld_x_Lil_Uzi_Vert_128KBPS.mp4';
import nc14 from '@/assets/Night Coding/One_Direction_-_Night_Changes_128kbps.mp4';
import nc15 from '@/assets/Night Coding/Playdate_Violin_Slowed_-_Edit_Audio_By_Lindsey_Stirling_128kbps.mp4';
import nc16 from '@/assets/Night Coding/Sia_-_Snowman_Official_Video_128kbps.mp4';
import nc17 from '@/assets/Night Coding/The_Neighbourhood_-_Sweater_Weather_Lyrics_256kbps.webm';

/* Types */
interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  src: string;
  category: 'godmode' | 'deepfocus' | 'nightcoding';
}

interface UserPlaylist {
  id: string;
  name: string;
  trackIds: string[];
}

interface PersistedState {
  likedIds: string[];
  playlists: UserPlaylist[];
}

/* All tracks */
const ALL_TRACKS: Track[] = [
  // God Mode Flow
  { id: 'gm01', title: '52 Bars', artist: 'Karan Aujla ft. Ikky', cover: thumb52Bars, src: gm01, category: 'godmode' },
  { id: 'gm02', title: 'Aam Jahe Munde', artist: 'Parmish Verma ft. Pardhaan', cover: thumbAamJahe, src: gm02, category: 'godmode' },
  { id: 'gm03', title: 'Venom', artist: 'Eminem', cover: thumbVenom, src: gm03, category: 'godmode' },
  { id: 'gm04', title: 'HOPE', artist: 'NF', cover: thumbHope, src: gm04, category: 'godmode' },
  { id: 'gm05', title: 'The Search', artist: 'NF', cover: thumbSearch, src: gm05, category: 'godmode' },
  { id: 'gm06', title: 'When I Grow Up', artist: 'NF', cover: thumbGrowUp, src: gm06, category: 'godmode' },
  { id: 'gm07', title: 'Shiv Tandav Stotram', artist: 'Shankar Mahadevan', cover: thumbShivTandav, src: gm07, category: 'godmode' },
  { id: 'gm08', title: 'SHOORVEER 3', artist: 'Rapperiya Baalam ft. Shambho', cover: thumbShoorveer, src: gm08, category: 'godmode' },
  { id: 'gm09', title: 'Golden Brown', artist: 'The Stranglers', cover: thumbGoldenBrown, src: gm09, category: 'godmode' },
  { id: 'gm10', title: 'VARDAAN', artist: 'CarryMinati x Wily Frenzy', cover: thumbVardaan, src: gm10, category: 'godmode' },
  { id: 'gm11', title: 'Winning Speech', artist: 'Karan Aujla ft. Mxrci', cover: thumbWinning, src: gm11, category: 'godmode' },
  { id: 'gm12', title: 'Aarambh Hai Prachand', artist: 'Piyush Mishra', cover: thumbAarambh, src: gm12, category: 'godmode' },
  { id: 'gmf01', title: 'Skyfall', artist: 'Adele', cover: thumbSkyfall, src: gmf01, category: 'godmode' },
  { id: 'gmf02', title: 'On & On', artist: 'Cartoon ft. Daniel Levi', cover: thumbOnOn, src: gmf02, category: 'godmode' },
  { id: 'gmf03', title: 'Royalty', artist: 'Egzod & Maestro Chives ft. Neoni', cover: thumbRoyalty, src: gmf03, category: 'godmode' },
  { id: 'gmf04', title: 'Starboy (Gojo Edit)', artist: 'The Weeknd', cover: thumbStarboy, src: gmf04, category: 'godmode' },
  { id: 'gmf05', title: 'Memory Reboot', artist: 'VØJ & Narvent', cover: thumbMemoryReboot, src: gmf05, category: 'godmode' },
  { id: 'gmf06', title: 'CLANDESTINA', artist: 'JVSTIN (Remix)', cover: thumbClandestina, src: gmf06, category: 'godmode' },
  { id: 'gmf07', title: 'Fearless pt.II', artist: 'Lost Sky ft. Chris Linton', cover: thumbFearless, src: gmf07, category: 'godmode' },
  { id: 'gmf08', title: 'Darkside', artist: 'NEONI', cover: thumbDarkside, src: gmf08, category: 'godmode' },
  { id: 'gmf09', title: 'Unstoppable', artist: 'Sia', cover: thumbUnstoppable, src: gmf09, category: 'godmode' },
  { id: 'gmf10', title: 'Control', artist: 'Unknown Brain x Rival ft. Jex', cover: thumbControl, src: gmf10, category: 'godmode' },

  // Deep Focus
  { id: 'df01', title: '40Hz Binaural Beats', artist: 'Focus Lab', cover: thumb40Hz, src: df01, category: 'deepfocus' },
  { id: 'df02', title: 'Deep Gamma Wave', artist: 'Meditation Music', cover: thumbDeepGamma, src: df02, category: 'deepfocus' },
  { id: 'df03', title: 'Alpha Theta Waves', artist: 'Binaural Beats', cover: thumbAlphaTheta, src: df03, category: 'deepfocus' },
  { id: 'df04', title: '528 Hz Sound Bath', artist: 'Solfeggio Frequency', cover: thumb528Hz, src: df04, category: 'deepfocus' },
  { id: 'df05', title: 'Deep Focus Meditation', artist: 'Meditation Music', cover: thumbDeepFocus, src: df05, category: 'deepfocus' },
  { id: 'df06', title: 'Power Nap Beats', artist: 'Binaural Beats', cover: thumbPowerNap, src: df06, category: 'deepfocus' },

  // Night Coding
  { id: 'nc01', title: 'Dandelion (Slowed)', artist: 'Nightmare', cover: thumbDandelion, src: nc01, category: 'nightcoding' },
  { id: 'nc02', title: 'Daylight', artist: 'David Kushner', cover: thumbDaylight, src: nc02, category: 'nightcoding' },
  { id: 'nc03', title: 'Perfect', artist: 'Ed Sheeran', cover: thumbPerfect, src: nc03, category: 'nightcoding' },
  { id: 'nc04', title: 'Sailor Song', artist: 'Gigi Perez', cover: thumbSailor, src: nc04, category: 'nightcoding' },
  { id: 'nc05', title: 'Love Story (Slowed)', artist: 'Indila', cover: thumbLoveStory, src: nc05, category: 'nightcoding' },
  { id: 'nc06', title: "I've Got My Eye On You", artist: 'Unknown', cover: thumbEyeOnYou, src: nc06, category: 'nightcoding' },
  { id: 'nc07', title: 'I Wanna Be Yours', artist: 'Arctic Monkeys', cover: thumbIWannaBeYours, src: nc07, category: 'nightcoding' },
  { id: 'nc08', title: 'Infinity', artist: 'Jaymes Young', cover: thumbInfinity, src: nc08, category: 'nightcoding' },
  { id: 'nc09', title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', cover: thumbDieWithASmile, src: nc09, category: 'nightcoding' },
  { id: 'nc10', title: 'Diet Mountain Dew', artist: 'Lana Del Rey', cover: thumbDietMtnDew, src: nc10, category: 'nightcoding' },
  { id: 'nc11', title: '7 Years', artist: 'Lukas Graham', cover: thumb7Years, src: nc11, category: 'nightcoding' },
  { id: 'nc12', title: 'Cold', artist: 'NEFFEX', cover: thumbCold, src: nc12, category: 'nightcoding' },
  { id: 'nc13', title: 'WASTED (Nightcore)', artist: 'huken x murkish', cover: thumbWasted, src: nc13, category: 'nightcoding' },
  { id: 'nc14', title: 'Night Changes', artist: 'One Direction', cover: thumbNightChanges, src: nc14, category: 'nightcoding' },
  { id: 'nc15', title: 'Playdate Violin', artist: 'Lindsey Stirling', cover: thumbPlaydate, src: nc15, category: 'nightcoding' },
  { id: 'nc16', title: 'Snowman', artist: 'Sia', cover: thumbSnowman, src: nc16, category: 'nightcoding' },
  { id: 'nc17', title: 'Sweater Weather', artist: 'The Neighbourhood', cover: thumbSweaterWeather, src: nc17, category: 'nightcoding' },
];

const SECTIONS = [
  { key: 'godmode' as const, name: 'God Mode Flow', icon: iconGodMode, gradient: 'from-red-900/60 to-transparent' },
  { key: 'deepfocus' as const, name: 'Deep Focus', icon: iconDeepFocus, gradient: 'from-blue-900/60 to-transparent' },
  { key: 'nightcoding' as const, name: 'Night Coding', icon: iconNightCoding, gradient: 'from-purple-900/60 to-transparent' },
];

/* Persistence helpers */
const STORAGE_KEY = 'divyanshu_music_state';

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { likedIds: [], playlists: [] };
}

function saveState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* Component */
export default function Music() {
  // Persisted state
  const [liked, setLiked] = useState<Set<string>>(() => new Set(loadState().likedIds));
  const [userPlaylists, setUserPlaylists] = useState<UserPlaylist[]>(() => loadState().playlists);

  // Player state
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(0);

  // UI state
  const [activeView, setActiveView] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuTrack, setMenuTrack] = useState<string | null>(null);
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('New Playlist');
  const [playlistSearchQuery, setPlaylistSearchQuery] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Persist on change
  useEffect(() => {
    saveState({ likedIds: Array.from(liked), playlists: userPlaylists });
  }, [liked, userPlaylists]);

  // Audio setup
  useEffect(() => {
    const audio = new Audio();
    audio.volume = volume / 100;
    audioRef.current = audio;
    const onTime = () => {
      if (audio.duration) {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onMeta = () => setDuration(audio.duration);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  // Handle track end
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      if (repeat === 2) {
        audio.currentTime = 0;
        audio.play();
        return;
      }
      const pool = getActivePool();
      const idx = currentTrack ? pool.findIndex((t) => t.id === currentTrack.id) : -1;
      if (shuffle) {
        playTrack(pool[Math.floor(Math.random() * pool.length)]);
      } else if (repeat === 1 || idx < pool.length - 1) {
        playTrack(pool[(idx + 1) % pool.length]);
      } else {
        setIsPlaying(false);
      }
    };
    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [currentTrack, repeat, shuffle, activeView]);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuTrack(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Helpers
  const getActivePool = useCallback((): Track[] => {
    if (activeView === 'liked') return ALL_TRACKS.filter((t) => liked.has(t.id));
    if (activeView === 'home') return ALL_TRACKS;
    const section = SECTIONS.find((s) => s.key === activeView);
    if (section) return ALL_TRACKS.filter((t) => t.category === section.key);
    const pl = userPlaylists.find((p) => p.id === activeView);
    if (pl) return ALL_TRACKS.filter((t) => pl.trackIds.includes(t.id));
    return ALL_TRACKS;
  }, [activeView, liked, userPlaylists]);

  const playTrack = useCallback(
    (track: Track) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (currentTrack?.id !== track.id) {
        audio.src = track.src;
        audio.load();
      }
      audio.play().catch(() => {});
      setCurrentTrack(track);
      setIsPlaying(true);
    },
    [currentTrack],
  );

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!currentTrack) {
      const pool = getActivePool();
      if (pool.length) playTrack(pool[0]);
      return;
    }
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    if (!currentTrack) return;
    const pool = getActivePool();
    const idx = pool.findIndex((t) => t.id === currentTrack.id);
    const next = shuffle ? pool[Math.floor(Math.random() * pool.length)] : pool[(idx + 1) % pool.length];
    playTrack(next);
  };

  const prevTrack = () => {
    const audio = audioRef.current;
    if (!currentTrack || !audio) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const pool = getActivePool();
    const idx = pool.findIndex((t) => t.id === currentTrack.id);
    playTrack(pool[(idx - 1 + pool.length) % pool.length]);
  };

  const seekTo = (pct: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = (pct / 100) * audio.duration;
  };

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

  const formatTime = (sec: number) => {
    if (!sec || !isFinite(sec)) return '0:00';
    return `${Math.floor(sec / 60)}:${Math.floor(sec % 60).toString().padStart(2, '0')}`;
  };

  const addToPlaylist = (playlistId: string, trackId: string) => {
    setUserPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, trackIds: p.trackIds.includes(trackId) ? p.trackIds : [...p.trackIds, trackId] }
          : p,
      ),
    );
    setMenuTrack(null);
  };

  const createPlaylist = (name: string) => {
    const id = 'pl_' + Date.now();
    setUserPlaylists((prev) => [...prev, { id, name: name || 'New Playlist', trackIds: [] }]);
    setShowCreatePlaylist(false);
    setNewPlaylistName('New Playlist');
    setActiveView(id);
  };

  const renamePlaylist = (id: string, name: string) => {
    setUserPlaylists((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const deletePlaylist = (id: string) => {
    setUserPlaylists((prev) => prev.filter((p) => p.id !== id));
    if (activeView === id) setActiveView('home');
  };

  const filteredSearchTracks = playlistSearchQuery
    ? ALL_TRACKS.filter(
        (t) =>
          t.title.toLowerCase().includes(playlistSearchQuery.toLowerCase()) ||
          t.artist.toLowerCase().includes(playlistSearchQuery.toLowerCase()),
      )
    : [];

  const sectionTracks = (cat: Track['category']) => {
    const q = searchQuery.toLowerCase();
    return ALL_TRACKS.filter(
      (t) => t.category === cat && (!q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)),
    );
  };

  const viewTitle = () => {
    if (activeView === 'home') return 'All Songs';
    if (activeView === 'liked') return 'Liked Songs';
    const sec = SECTIONS.find((s) => s.key === activeView);
    if (sec) return sec.name;
    const pl = userPlaylists.find((p) => p.id === activeView);
    if (pl) return pl.name;
    return 'Playlist';
  };

  /* Render */
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#000', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      {/* <FloatingRobot size="sm" position="bottom-right" /> */}
      <div
        className="flex flex-1 overflow-hidden"
        style={{ paddingTop: '70px', paddingBottom: currentTrack ? '80px' : '0' }}
      >
        {/* Sidebar */}
        <aside
          className="hidden lg:flex flex-col w-[280px] flex-shrink-0 p-2 gap-2 relative z-[51]"
          style={{ height: 'calc(100vh - 80px - 96px)' }}
        >
          <div className="rounded-lg p-4 flex-1 overflow-y-auto" style={{ background: '#121212' }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 22V2L7 4V20L3 22Z" fill="#b3b3b3" />
                  <path d="M10 22V2L14 4V20L10 22Z" fill="#b3b3b3" />
                  <path d="M17 22V2L21 4V20L17 22Z" fill="#b3b3b3" />
                </svg>
                <span className="font-bold text-sm" style={{ color: '#b3b3b3' }}>
                  Your Library
                </span>
              </div>
              <button
                onClick={() => setShowCreatePlaylist(true)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition"
                style={{ color: '#b3b3b3' }}
                title="Create Playlist"
              >
                <svg width="16" height="16" viewBox="0 0 16 16">
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </button>
            </div>

            {/* Nav items */}
            <div className="space-y-1">
              {/* Home and all */}
              <SidebarItem
                icon="🏠"
                label="All Songs"
                sub={`${ALL_TRACKS.length} songs`}
                active={activeView === 'home'}
                onClick={() => setActiveView('home')}
              />

              {/* Liked songs */}
              <div
                className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-white/10 transition"
                onClick={() => setActiveView('liked')}
              >
                <div
                  className="w-12 h-12 rounded flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #450af5, #c4efd9)' }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                    <path d="M8 3C5.5 0.5 0 2 0 6.5S8 14 8 14s8-3 8-7.5S10.5 0.5 8 3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: activeView === 'liked' ? '#1DB954' : '#fff' }}>
                    Liked Songs
                  </div>
                  <div className="text-xs" style={{ color: '#b3b3b3' }}>
                    Playlist • {liked.size} songs
                  </div>
                </div>
              </div>

              {/* Section shortcuts */}
              {SECTIONS.map((s) => (
                <SidebarItem
                  key={s.key}
                  icon={s.icon}
                  label={s.name}
                  sub={`${ALL_TRACKS.filter((t) => t.category === s.key).length} songs`}
                  active={activeView === s.key}
                  onClick={() => setActiveView(s.key)}
                />
              ))}

              {/* User playlists */}
              {userPlaylists.map((pl) => (
                <div
                  key={pl.id}
                  className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-white/10 transition group"
                  onClick={() => setActiveView(pl.id)}
                >
                  <div
                    className="w-12 h-12 rounded flex items-center justify-center flex-shrink-0 text-xl overflow-hidden"
                    style={{ background: '#282828' }}
                  >
                    <img src={iconPlaylist} alt={pl.name} className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-medium truncate"
                      style={{ color: activeView === pl.id ? '#1DB954' : '#fff' }}
                    >
                      {pl.name}
                    </div>
                    <div className="text-xs" style={{ color: '#b3b3b3' }}>
                      Playlist • {pl.trackIds.length} songs
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deletePlaylist(pl.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 transition p-1"
                    title="Delete playlist"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M8 6V4h8v2M10 11v6M14 11v6M5 6l1 14h12l1-14" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main
          className="flex-1 overflow-y-auto rounded-lg mx-2 lg:ml-0"
          style={{ background: 'linear-gradient(180deg, #1a3a1a 0%, #121212 30%, #121212 100%)' }}
        >
          {/* Header */}
          <div
            className="p-6 lg:p-8 pb-4"
            style={{ background: 'linear-gradient(180deg, rgba(29,185,84,0.35) 0%, transparent 100%)' }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 mb-8">
              {/* Cover art */}
              <div
                className="w-40 h-40 md:w-56 md:h-56 rounded flex-shrink-0 flex items-center justify-center shadow-2xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #1DB954, #134d2a, #000)',
                  boxShadow: '0 8px 50px rgba(0,0,0,0.5)',
                }}
              >
                <div className="flex items-end gap-1 h-20">
                  {[40, 65, 50, 80, 35, 70, 55, 45].map((h, i) => (
                    <div
                      key={i}
                      className="w-2.5 rounded-t"
                      style={{
                        height: `${h}%`,
                        background: `rgba(255,255,255,${0.6 + i * 0.05})`,
                        animation: isPlaying ? `spotifyEq ${0.4 + i * 0.1}s ease-in-out infinite alternate` : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">Playlist</p>
                <h1
                  className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-none"
                  style={{ letterSpacing: '-0.04em' }}
                >
                  {viewTitle()}
                </h1>
                <p className="text-sm mb-4" style={{ color: '#b3b3b3' }}>
                  Curated by Divyanshu Jyotishi.
                </p>
                <div className="flex items-center gap-1 text-sm text-white">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: '#1DB954' }}
                  >
                    D
                  </div>
                  <span className="font-bold ml-1">Divyanshu Jyotishi</span>
                  <span style={{ color: '#b3b3b3' }}> • {getActivePool().length} songs</span>
                </div>
              </div>
            </div>

            {/* Action row */}
            <div className="flex items-center gap-6 mb-4">
              <button
                onClick={togglePlay}
                className="w-14 h-14 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                style={{ background: '#1DB954' }}
              >
                {isPlaying ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#000">
                    <rect x="5" y="3" width="5" height="18" rx="1" />
                    <rect x="14" y="3" width="5" height="18" rx="1" />
                  </svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#000">
                    <polygon points="6,3 20,12 6,21" />
                  </svg>
                )}
              </button>

              <button
                onClick={() => setShuffle(!shuffle)}
                className="transition hover:scale-110"
                style={{ color: shuffle ? '#1DB954' : '#b3b3b3' }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 4l3 3-3 3M18 14l3 3-3 3M3 7h4l4 5-4 5H3M21 7h-6M21 17h-6" />
                </svg>
                {shuffle && <div className="w-1 h-1 rounded-full mx-auto mt-1" style={{ background: '#1DB954' }} />}
              </button>

              {/* Volume knob only when a track is active */}
              {currentTrack && (
                <div className="ml-auto mr-4">
                  <VolumeKnob value={volume} onChange={(v) => setVolume(v)} size={120} />
                </div>
              )}

              {/* Search */}
              <div className={`relative${currentTrack ? '' : ' ml-auto'}`}>
                <input
                  type="text"
                  placeholder="Search songs…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded text-sm text-white placeholder-neutral-400 outline-none border border-transparent focus:border-white/30 transition w-48"
                  style={{ background: '#2a2a2a' }}
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b3b3b3" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>

              {/* Create playlist button for all screen sizes */}
              <button
                onClick={() => setShowCreatePlaylist(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-black hover:scale-105 active:scale-95 transition-transform"
                style={{ background: '#1DB954' }}
                title="Create Playlist"
              >
                <svg width="14" height="14" viewBox="0 0 16 16">
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2.5" fill="none" />
                </svg>
                <span className="hidden sm:inline">Playlist</span>
              </button>
            </div>

            {/* Rename input for user playlists */}
            {userPlaylists.find((p) => p.id === activeView) && (
              <div className="mb-4">
                <input
                  type="text"
                  value={userPlaylists.find((p) => p.id === activeView)?.name || ''}
                  onChange={(e) => renamePlaylist(activeView, e.target.value)}
                  className="bg-transparent border-b border-white/20 text-white text-sm py-1 outline-none focus:border-[#1DB954] transition w-60"
                  placeholder="Playlist name"
                />
              </div>
            )}
          </div>

          {/* Content body */}
          <div className="px-6 lg:px-8 pb-8">
            {/* Home view all three sections */}
            {(activeView === 'home' || SECTIONS.some((s) => s.key === activeView)) &&
              SECTIONS.filter((s) => activeView === 'home' || s.key === activeView).map((section) => {
                const tracks = sectionTracks(section.key);
                if (!tracks.length) return null;
                return (
                  <div key={section.key} className="mb-12">
                    <div className="flex items-center gap-3 mb-6">
                      {/* Fixed Layout: Rendering the graphic module inside an img element instead of clean string text output */}
                      <img src={section.icon} alt={section.name} className="w-8 h-8 object-contain" />
                      <h2 className="text-xl md:text-2xl font-bold text-white">{section.name}</h2>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#282828', color: '#b3b3b3' }}>
                        {tracks.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                      {tracks.map((track) => (
                        <TrackCard
                          key={track.id}
                          track={track}
                          isActive={currentTrack?.id === track.id}
                          isPlaying={isPlaying && currentTrack?.id === track.id}
                          isLiked={liked.has(track.id)}
                          onPlay={() => playTrack(track)}
                          onLike={() => toggleLike(track.id)}
                          menuOpen={menuTrack === track.id}
                          onMenuToggle={() => setMenuTrack(menuTrack === track.id ? null : track.id)}
                          playlists={userPlaylists}
                          onAddToPlaylist={(plId) => addToPlaylist(plId, track.id)}
                          menuRef={menuRef}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

            {/* Liked view */}
            {activeView === 'liked' && (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {ALL_TRACKS.filter((t) => liked.has(t.id)).map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      isActive={currentTrack?.id === track.id}
                      isPlaying={isPlaying && currentTrack?.id === track.id}
                      isLiked={true}
                      onPlay={() => playTrack(track)}
                      onLike={() => toggleLike(track.id)}
                      menuOpen={menuTrack === track.id}
                      onMenuToggle={() => setMenuTrack(menuTrack === track.id ? null : track.id)}
                      playlists={userPlaylists}
                      onAddToPlaylist={(plId) => addToPlaylist(plId, track.id)}
                      menuRef={menuRef}
                    />
                  ))}
                </div>
                {liked.size === 0 && (
                  <p className="text-center py-20" style={{ color: '#b3b3b3' }}>
                    No liked songs yet. Tap the ❤️ on any song.
                  </p>
                )}
              </div>
            )}

            {/* User playlist view */}
            {userPlaylists.find((p) => p.id === activeView) && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mb-8">
                  {ALL_TRACKS.filter((t) => userPlaylists.find((p) => p.id === activeView)?.trackIds.includes(t.id)).map(
                    (track) => (
                      <TrackCard
                        key={track.id}
                        track={track}
                        isActive={currentTrack?.id === track.id}
                        isPlaying={isPlaying && currentTrack?.id === track.id}
                        isLiked={liked.has(track.id)}
                        onPlay={() => playTrack(track)}
                        onLike={() => toggleLike(track.id)}
                        menuOpen={menuTrack === track.id}
                        onMenuToggle={() => setMenuTrack(menuTrack === track.id ? null : track.id)}
                        playlists={userPlaylists}
                        onAddToPlaylist={(plId) => addToPlaylist(plId, track.id)}
                        onRemoveFromPlaylist={() => {
                          setUserPlaylists((prev) =>
                            prev.map((p) =>
                              p.id === activeView ? { ...p, trackIds: p.trackIds.filter((id) => id !== track.id) } : p
                            )
                          );
                          setMenuTrack(null);
                        }}
                        menuRef={menuRef}
                      />
                    ),
                  )}
                </div>

                {/* Search and add tracks to playlist */}
                <div className="border-t pt-6" style={{ borderColor: '#282828' }}>
                  <h3 className="text-lg font-bold text-white mb-4">Add songs to this playlist</h3>
                  <div className="relative max-w-md mb-4">
                    <input
                      type="text"
                      placeholder="Search for songs…"
                      value={playlistSearchQuery}
                      onChange={(e) => setPlaylistSearchQuery(e.target.value)}
                      className="pl-9 pr-4 py-2 rounded text-sm text-white placeholder-neutral-400 outline-none border border-transparent focus:border-white/30 transition w-full"
                      style={{ background: '#2a2a2a' }}
                    />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b3b3b3" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                  </div>
                  {filteredSearchTracks.length > 0 && (
                    <div className="space-y-1 max-h-60 overflow-y-auto">
                      {filteredSearchTracks.map((t) => {
                        const alreadyIn = userPlaylists.find((p) => p.id === activeView)?.trackIds.includes(t.id);
                        return (
                          <div
                            key={t.id}
                            className="flex items-center gap-3 p-2 rounded hover:bg-white/10 transition cursor-pointer"
                            onClick={() => !alreadyIn && addToPlaylist(activeView, t.id)}
                          >
                            <span className="text-xl">{t.cover}</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-white truncate">{t.title}</div>
                              <div className="text-xs truncate" style={{ color: '#b3b3b3' }}>
                                {t.artist}
                              </div>
                            </div>
                            <span
                              className="text-xs px-3 py-1 rounded-full font-bold"
                              style={{
                                background: alreadyIn ? '#282828' : '#1DB954',
                                color: alreadyIn ? '#b3b3b3' : '#000',
                              }}
                            >
                              {alreadyIn ? 'Added' : 'Add'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <style>{`
            @keyframes spotifyEq { 0% { transform: scaleY(0.3); } 100% { transform: scaleY(1); } }
            @keyframes spotifyBar { 0% { height: 3px; } 100% { height: 14px; } }
          `}</style>
        </main>
      </div>

      {/* Create playlist modal */}
      {showCreatePlaylist && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70" onClick={() => setShowCreatePlaylist(false)}>
          <div className="rounded-xl p-6 w-80 shadow-2xl" style={{ background: '#282828' }} onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-white mb-4">Create Playlist</h2>
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && createPlaylist(newPlaylistName)}
              className="w-full px-4 py-2 rounded text-sm text-white outline-none border border-white/20 focus:border-[#1DB954] transition mb-4"
              style={{ background: '#3e3e3e' }}
              placeholder="Playlist name"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreatePlaylist(false)}
                className="px-4 py-2 rounded-full text-sm font-bold text-white hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => createPlaylist(newPlaylistName)}
                className="px-6 py-2 rounded-full text-sm font-bold text-black hover:scale-105 transition"
                style={{ background: '#1DB954' }}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom player bar */}
      {currentTrack && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 px-2 sm:px-4 py-2 sm:py-3 flex sm:grid items-center gap-2 sm:gap-0"
          style={{
            background: '#181818',
            borderTop: '1px solid #282828',
            gridTemplateColumns: '1fr 2fr 1fr',
            minHeight: '72px',
          }}
        >
          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink-0">
            {currentTrack.cover.startsWith('/') || currentTrack.cover.startsWith('data:') || currentTrack.cover.startsWith('http') ? (
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-10 h-10 sm:w-14 sm:h-14 rounded object-cover flex-shrink-0"
                style={{ boxShadow: isPlaying ? '0 0 20px rgba(29,185,84,0.3)' : 'none' }}
              />
            ) : (
              <div
                className="w-10 h-10 sm:w-14 sm:h-14 rounded flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #1DB954, #134d2a)',
                  boxShadow: isPlaying ? '0 0 20px rgba(29,185,84,0.3)' : 'none',
                }}
              >
                {currentTrack.cover}
              </div>
            )}
            <div className="min-w-0 hidden sm:block">
              <div className="text-sm font-medium text-white truncate">{currentTrack.title}</div>
              <div className="text-xs truncate" style={{ color: '#b3b3b3' }}>{currentTrack.artist}</div>
            </div>
            <button
              onClick={() => toggleLike(currentTrack.id)}
              className="ml-2 flex-shrink-0 transition hover:scale-110 hidden sm:block"
              style={{ color: liked.has(currentTrack.id) ? '#1DB954' : '#b3b3b3' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill={liked.has(currentTrack.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                <path d="M8 3C5.5 0.5 0 2 0 6.5S8 14 8 14s8-3 8-7.5S10.5 0.5 8 3z" />
              </svg>
            </button>
          </div>

          {/* Center */}
          <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
            <div className="flex items-center gap-5">
              <button onClick={() => setShuffle(!shuffle)} className="transition hover:scale-110 hidden sm:block" style={{ color: shuffle ? '#1DB954' : '#b3b3b3' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 4l3 3-3 3M18 14l3 3-3 3M3 7h4l4 5-4 5H3M21 7h-6M21 17h-6" />
                </svg>
              </button>
              <button onClick={prevTrack} className="transition hover:scale-110" style={{ color: '#b3b3b3' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 20L9 12l10-8v16zM5 19V5h2v14H5z" /></svg>
              </button>
              <button onClick={togglePlay} className="w-9 h-9 rounded-full flex items-center justify-center bg-white hover:scale-105 active:scale-95 transition-transform">
                {isPlaying ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#000"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#000"><polygon points="8,4 20,12 8,20" /></svg>
                )}
              </button>
              <button onClick={nextTrack} className="transition hover:scale-110" style={{ color: '#b3b3b3' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4l10 8-10 8V4zM17 5v14h2V5h-2z" /></svg>
              </button>
              <button onClick={() => setRepeat((r) => (r + 1) % 3)} className="relative transition hover:scale-110 hidden sm:block" style={{ color: repeat > 0 ? '#1DB954' : '#b3b3b3' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3" />
                </svg>
                {repeat === 2 && <span className="absolute -top-1 -right-1 text-[8px] font-bold" style={{ color: '#1DB954' }}>1</span>}
                {repeat > 0 && <div className="w-1 h-1 rounded-full mx-auto mt-0.5" style={{ background: '#1DB954' }} />}
              </button>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2 w-full max-w-lg">
              <span className="text-[11px] w-10 text-right" style={{ color: '#b3b3b3' }}>{formatTime(currentTime)}</span>
              <div
                className="flex-1 h-1 rounded-full relative cursor-pointer group"
                style={{ background: '#4d4d4d' }}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  seekTo(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
                }}
              >
                <div className="h-full rounded-full relative" style={{ width: `${progress}%`, background: '#b3b3b3' }}>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 transition shadow" />
                </div>
              </div>
              <span className="text-[11px] w-10" style={{ color: '#b3b3b3' }}>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right spacer */}
          <div />
        </div>
      )}
    </div>
  );
}

/* Sidebar item */
function SidebarItem({ icon, label, sub, active, onClick }: { icon: string; label: string; sub: string; active: boolean; onClick: () => void }) {
  const isImage = icon.startsWith('/') || icon.startsWith('data:') || icon.startsWith('http') || icon.includes('.');
  return (
    <div className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-white/10 transition" onClick={onClick}>
      <div className="w-12 h-12 rounded flex items-center justify-center flex-shrink-0 text-xl overflow-hidden" style={{ background: '#282828' }}>
        {isImage ? (
          <img src={icon} alt={label} className="w-full h-full object-cover rounded" />
        ) : (
          icon
        )}
      </div>
      <div>
        <div className="text-sm font-medium" style={{ color: active ? '#1DB954' : '#fff' }}>{label}</div>
        <div className="text-xs" style={{ color: '#b3b3b3' }}>{sub}</div>
      </div>
    </div>
  );
}

/* Track card component */
function TrackCard({
  track,
  isActive,
  isPlaying,
  isLiked,
  onPlay,
  onLike,
  menuOpen,
  onMenuToggle,
  playlists,
  onAddToPlaylist,
  onRemoveFromPlaylist,
  menuRef,
}: {
  track: Track;
  isActive: boolean;
  isPlaying: boolean;
  isLiked: boolean;
  onPlay: () => void;
  onLike: () => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  playlists: UserPlaylist[];
  onAddToPlaylist: (plId: string) => void;
  onRemoveFromPlaylist?: () => void;
  menuRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className="group relative rounded-lg p-3 transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl cursor-pointer animate-fade-in"
      style={{ background: isActive ? '#2a2a2a' : '#181818' }}
    >
      {/* Cover */}
      <div className="relative aspect-square rounded-md overflow-hidden mb-3" onClick={onPlay}>
        {track.cover.startsWith('/') || track.cover.startsWith('data:') || track.cover.startsWith('http') ? (
          <img
            src={track.cover}
            alt={track.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-110"
            style={{ background: 'linear-gradient(135deg, #282828, #1a1a1a)' }}
          >
            {track.cover}
          </div>
        )}
        {/* Play overlay */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        >
          {isPlaying ? (
            <div className="flex items-end gap-1 h-8">
              {[1, 2, 3, 4].map((b) => (
                <div
                  key={b}
                  className="w-1 bg-[#1DB954] rounded-full"
                  style={{ animation: `spotifyBar ${0.3 + b * 0.12}s ease-in-out infinite alternate` }}
                />
              ))}
            </div>
          ) : (
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-110"
              style={{ background: '#1DB954' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#000">
                <polygon points="8,4 20,12 8,20" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Title and artist */}
      <div className="min-w-0" onClick={onPlay}>
        <div className="text-sm font-bold truncate" style={{ color: isActive ? '#1DB954' : '#fff' }}>
          {track.title}
        </div>
        <div className="text-xs truncate mt-0.5" style={{ color: '#b3b3b3' }}>
          {track.artist}
        </div>
      </div>

      {/* Bottom row like and three dot */}
      <div className="flex items-center justify-between mt-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike();
          }}
          className="transition hover:scale-125"
          style={{ color: isLiked ? '#1DB954' : '#b3b3b3' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M8 3C5.5 0.5 0 2 0 6.5S8 14 8 14s8-3 8-7.5S10.5 0.5 8 3z" />
          </svg>
        </button>
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMenuToggle();
            }}
            className="p-1 rounded-full hover:bg-white/10 transition"
            style={{ color: '#b3b3b3' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="12" cy="19" r="2" />
            </svg>
          </button>
          {/* Dropdown */}
          {menuOpen && (
            <div
              ref={menuRef}
              className="absolute bottom-full right-0 mb-1 rounded-lg shadow-2xl py-1 z-50 w-48"
              style={{ background: '#282828' }}
              onClick={(e) => e.stopPropagation()}
            >
              {onRemoveFromPlaylist && (
                <button
                  onClick={onRemoveFromPlaylist}
                  className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-white/10 transition flex items-center gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M8 6V4h8v2M10 11v6M14 11v6M5 6l1 14h12l1-14" />
                  </svg>
                  Remove from playlist
                </button>
              )}
              <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider" style={{ color: '#b3b3b3' }}>
                Save to playlist
              </div>
              {playlists.length === 0 && (
                <div className="px-3 py-2 text-xs" style={{ color: '#666' }}>
                  No playlists yet
                </div>
              )}
              {playlists.map((pl) => (
                <button
                  key={pl.id}
                  onClick={() => onAddToPlaylist(pl.id)}
                  className="w-full text-left px-3 py-2 text-sm text-white hover:bg-white/10 transition truncate"
                >
                  {pl.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}