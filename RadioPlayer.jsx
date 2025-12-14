import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Volume1, VolumeX, Radio, ChevronUp, ChevronDown, Play, Pause, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

const radioStations = [
  { id: 'radio538', name: 'Radio 538', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO538.mp3', genre: 'Pop/Dance' },
  { id: 'radio10', name: 'Radio 10', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO10.mp3', genre: 'Hits' },
  { id: 'qmusic', name: 'Qmusic', url: 'https://stream.qmusic.nl/qmusic/mp3', genre: 'Pop' },
  { id: '100nl', name: '100% NL', url: 'https://stream.100p.nl/100pctnl.mp3', genre: 'Dutch' },
  { id: 'sky', name: 'Sky Radio', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/SKYRADIO.mp3', genre: 'Pop' },
  { id: 'vechtdal', name: 'RTV Vechtdal', url: 'https://streams.rtvvechtdal.nl/VechtdalNL.mp3', genre: 'Regional' },
  { id: 'slotstad', name: 'Slotstad Radio', url: 'https://redbeemedia.streamabc.net/redbm-slotstad-mp3-192-8209361', genre: 'Regional' },
  { id: 'radioplus', name: 'Radio Plus', url: 'https://str1.hollanddata.eu/proxy/plus/stream', genre: 'Classics' },
  { id: 'hollandradio', name: 'Holland Radio', url: 'https://mscp4.live-streams.nl:8212/radio', genre: 'Dutch' },
  { id: 'radio1', name: 'NPO Radio 1', url: 'https://icecast.omroep.nl/radio1-sb-mp3', genre: 'News' },
  { id: 'bnr', name: 'BNR Nieuwsradio', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/BNR_NIEUWSRADIO.mp3', genre: 'News' },
  { id: 'joe', name: 'Joe NL', url: 'https://icecast-qmusicnl-cdp.triple-it.nl/Joe_nl_high.aac', genre: 'Hits' },
  { id: 'veronica', name: 'Radio Veronica', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/VERONICA.mp3', genre: 'Rock' },
  { id: 'sublime', name: 'Sublime FM', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/SUBLIME.mp3', genre: 'Dance' },
  { id: 'nostalgie', name: 'Nostalgie NL', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/NOSTALGIENL.mp3', genre: 'Oldies' },
  { id: 'nhradio', name: 'NH Radio', url: 'https://i2.cdn.jetstre.am:8000/sz=nhnieuws=NHRadio_mp3', genre: 'Regional' },
  { id: 'amsterdamfm', name: 'Amsterdam FM', url: 'https://stream.radio.co/s0023dc012/listen', genre: 'Local' }
];

// Função para validar e corrigir posição
const getValidPosition = () => {
  const saved = localStorage.getItem('radioPlayerPosition');
  const defaultPosition = { 
    x: Math.max(0, window.innerWidth - 420), 
    y: Math.max(100, window.innerHeight - 120) 
  };

  if (!saved) return defaultPosition;

  try {
    const parsed = JSON.parse(saved);
    
    // Verifica se a posição está em área válida
    // Mínimo Y = 100px (abaixo do header que tem ~96px)
    // Mínimo X = 0
    // Máximo X = largura da janela - 420px (largura do player expandido)
    // Máximo Y = altura da janela - 100px (altura mínima do player)
    
    const minY = 100; // Abaixo do header
    const minX = 0;
    const maxX = window.innerWidth - 420;
    const maxY = window.innerHeight - 120;

    // Se a posição salva estiver fora dos limites, volta para default
    if (parsed.y < minY || parsed.y > maxY || parsed.x < minX || parsed.x > maxX) {
      console.log('Posição inválida detectada, resetando para padrão');
      localStorage.removeItem('radioPlayerPosition'); // Limpa posição inválida
      return defaultPosition;
    }

    return parsed;
  } catch (error) {
    console.error('Erro ao parsear posição salva:', error);
    localStorage.removeItem('radioPlayerPosition');
    return defaultPosition;
  }
};

export default function RadioPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentStation, setCurrentStation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState(getValidPosition());
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const audioRef = useRef(null);
  const playerRef = useRef(null);

  // Revalida posição quando a janela é redimensionada
  useEffect(() => {
    const handleResize = () => {
      const newValidPosition = getValidPosition();
      setPosition(newValidPosition);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;
      
      audioRef.current.addEventListener('error', (error) => {
        console.error("Audio playback error:", error);
        setIsPlaying(false);
        setIsLoading(false);
      });
      
      audioRef.current.addEventListener('canplay', () => {
        setIsLoading(false);
      });
      
      audioRef.current.addEventListener('waiting', () => {
        setIsLoading(true);
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current && currentStation) {
      if (isPlaying) {
        setIsLoading(true);
        audioRef.current.play().catch(error => {
          console.error("Error playing audio:", error);
          setIsPlaying(false);
          setIsLoading(false);
        });
      } else {
        audioRef.current.pause();
        setIsLoading(false);
      }
    }
  }, [isPlaying, currentStation]);

  useEffect(() => {
    localStorage.setItem('radioPlayerPosition', JSON.stringify(position));
  }, [position]);

  const handleMouseDown = (e) => {
    if (e.target.closest('.no-drag')) return;
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // Limites de posição - impede arrastar para fora da tela ou abaixo do header
    const minY = 100; // Abaixo do header fixo
    const minX = 0;
    const maxX = window.innerWidth - (playerRef.current?.offsetWidth || 384);
    const maxY = window.innerHeight - (playerRef.current?.offsetHeight || 100);
    
    setPosition({
      x: Math.max(minX, Math.min(newX, maxX)),
      y: Math.max(minY, Math.min(newY, maxY))
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const playStation = (station) => {
    if (currentStation?.id === station.id && isPlaying) {
      setIsPlaying(false);
    } else {
      if (currentStation?.id !== station.id) {
        setCurrentStation(station);
        if (audioRef.current) {
          audioRef.current.src = station.url;
          audioRef.current.load();
        }
      }
      setIsPlaying(true);
    }
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (currentStation) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (value) => {
    const volumeValue = value[0] / 100;
    setVolume(volumeValue);
  };

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX className="h-4 w-4" />;
    if (volume < 0.5) return <Volume1 className="h-4 w-4" />;
    return <Volume2 className="h-4 w-4" />;
  };

  return (
    <motion.div
      ref={playerRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: isExpanded ? '384px' : '280px',
        zIndex: 50,
        cursor: isDragging ? 'grabbing' : 'grab'
      }}
    >
      <div className="bg-[#1e40af] border-2 border-[#ff6600] rounded-2xl shadow-2xl overflow-hidden backdrop-blur-lg">
        {/* Minimized Player - Draggable */}
        <div 
          className="p-3 flex items-center justify-between select-none"
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <GripVertical className="h-4 w-4 text-orange-300 flex-shrink-0" />
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full bg-[#ff6600] hover:bg-[#ff5722] text-white flex-shrink-0 no-drag"
              onClick={togglePlay}
            >
              {isLoading ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <Radio className="h-3 w-3 text-[#ff6600] flex-shrink-0" />
                <p className="text-xs font-bold text-white truncate">
                  {currentStation ? currentStation.name : 'Radio Amsterdu'}
                </p>
              </div>
              {currentStation && (
                <p className="text-xs text-blue-200 truncate">
                  {currentStation.genre}
                </p>
              )}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-blue-800 flex-shrink-0 h-8 w-8 no-drag"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Expanded Player */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden no-drag"
            >
              <div className="p-4 pt-0 space-y-4">
                {/* Volume Control */}
                <div className="flex items-center gap-3 bg-blue-900 rounded-lg p-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-white hover:bg-blue-800"
                    onClick={() => handleVolumeChange([volume === 0 ? 70 : 0])}
                  >
                    {getVolumeIcon()}
                  </Button>
                  <Slider
                    value={[volume * 100]}
                    max={100}
                    step={1}
                    className="flex-1"
                    onValueChange={handleVolumeChange}
                  />
                  <span className="text-xs text-blue-200 w-8 text-right">
                    {Math.round(volume * 100)}%
                  </span>
                </div>

                {/* Station List */}
                <div className="bg-blue-900 rounded-lg p-3">
                  <h4 className="text-[#ff6600] text-xs uppercase font-bold mb-3 flex items-center gap-2">
                    <Radio className="h-4 w-4" />
                    Estações Disponíveis
                  </h4>
                  <div className="max-h-72 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                    {radioStations.map(station => (
                      <button
                        key={station.id}
                        onClick={() => playStation(station)}
                        className={`w-full p-3 text-left rounded-lg transition-all duration-200 ${
                          currentStation?.id === station.id && isPlaying
                            ? 'bg-[#ff6600] text-white shadow-lg scale-[1.02]'
                            : 'bg-blue-800 text-white hover:bg-blue-700 hover:scale-[1.01]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm truncate">{station.name}</p>
                            <p className={`text-xs truncate ${
                              currentStation?.id === station.id && isPlaying
                                ? 'text-orange-100'
                                : 'text-blue-300'
                            }`}>
                              {station.genre}
                            </p>
                          </div>
                          {currentStation?.id === station.id && isPlaying && (
                            <div className="flex items-center gap-1 ml-2">
                              <div className="w-1 h-3 bg-white animate-pulse rounded-full" style={{ animationDelay: '0ms' }} />
                              <div className="w-1 h-4 bg-white animate-pulse rounded-full" style={{ animationDelay: '150ms' }} />
                              <div className="w-1 h-3 bg-white animate-pulse rounded-full" style={{ animationDelay: '300ms' }} />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Now Playing Info */}
                {currentStation && isPlaying && (
                  <div className="bg-gradient-to-r from-[#ff6600] to-[#ff5722] rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                        <Radio className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-orange-100 uppercase tracking-wide">Tocando Agora</p>
                        <p className="text-white font-bold text-base truncate">{currentStation.name}</p>
                        <p className="text-orange-100 text-sm">{currentStation.genre}</p>
                      </div>
                      <div className="text-white animate-pulse">
                        <div className="flex gap-1">
                          <div className="w-1 h-8 bg-white rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                          <div className="w-1 h-10 bg-white rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                          <div className="w-1 h-6 bg-white rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                          <div className="w-1 h-9 bg-white rounded-full animate-pulse" style={{ animationDelay: '450ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 64, 175, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ff6600;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #ff5722;
        }
      `}</style>
    </motion.div>
  );
}