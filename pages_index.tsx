import React, { useState, useEffect } from 'react';
import { Shield, Globe, Wifi, WifiOff, Settings, ChevronRight, Lock, Server, Activity, Zap, Eye, EyeOff, Check, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Server {
  id: string;
  country: string;
  city: string;
  flag: string;
  load: number;
  ping: number;
}

interface DataUsage {
  time: string;
  upload: number;
  download: number;
}

export default function VPNService() {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [currentIP, setCurrentIP] = useState('192.168.1.100');
  const [maskedIP, setMaskedIP] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [autoConnect, setAutoConnect] = useState(false);
  const [killSwitch, setKillSwitch] = useState(true);
  const [protocol, setProtocol] = useState('WireGuard');
  const [showIP, setShowIP] = useState(true);
  const [connectionTime, setConnectionTime] = useState(0);
  const [totalDataUsed, setTotalDataUsed] = useState({ upload: 0, download: 0 });
  const [dataHistory, setDataHistory] = useState<DataUsage[]>([]);

  const servers: Server[] = [
    { id: '1', country: 'United States', city: 'New York', flag: '\ud83c\uddfa\ud83c\uddf8', load: 35, ping: 45 },
    { id: '2', country: 'United Kingdom', city: 'London', flag: '\ud83c\uddec\ud83c\udde7', load: 42, ping: 38 },
    { id: '3', country: 'Germany', city: 'Frankfurt', flag: '\ud83c\udde9\ud83c\uddea', load: 28, ping: 52 },
    { id: '4', country: 'Japan', city: 'Tokyo', flag: '\ud83c\uddef\ud83c\uddf5', load: 55, ping: 120 },
    { id: '5', country: 'Canada', city: 'Toronto', flag: '\ud83c\udde8\ud83c\udde6', load: 31, ping: 68 },
    { id: '6', country: 'Australia', city: 'Sydney', flag: '\ud83c\udde6\ud83c\uddfa', load: 48, ping: 150 },
    { id: '7', country: 'Singapore', city: 'Singapore', flag: '\ud83c\uddf8\ud83c\uddec', load: 39, ping: 95 },
    { id: '8', country: 'Netherlands', city: 'Amsterdam', flag: '\ud83c\uddf3\ud83c\uddf1', load: 33, ping: 41 },
  ];

  useEffect(() => {
    if (isConnected && selectedServer) {
      const interval = setInterval(() => {
        setConnectionTime(prev => prev + 1);
        setTotalDataUsed(prev => ({
          upload: prev.upload + Math.random() * 0.5,
          download: prev.download + Math.random() * 2
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isConnected, selectedServer]);

  useEffect(() => {
    if (isConnected) {
      const timer = setInterval(() => {
        const newData = {
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          upload: totalDataUsed.upload,
          download: totalDataUsed.download
        };
        setDataHistory(prev => [...prev.slice(-9), newData]);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isConnected, totalDataUsed]);

  const handleConnect = () => {
    if (!selectedServer && !isConnected) {
      setSelectedServer(servers[0]);
    }
    setIsConnected(!isConnected);
    if (!isConnected) {
      const mockIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
      setMaskedIP(mockIP);
      setConnectionTime(0);
      setTotalDataUsed({ upload: 0, download: 0 });
      setDataHistory([]);
    } else {
      setMaskedIP('');
      setConnectionTime(0);
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes.toFixed(1)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">SecureVPN</h1>
              <p className="text-gray-400 text-sm">Privacy & Security First</p>
            </div>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="bg-white/10 backdrop-blur-sm p-3 rounded-xl hover:bg-white/20 transition-all"
          >
            <Settings className="w-6 h-6 text-white" />
          </button>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Connection Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Connection Status Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="text-center space-y-6">
                <div className="relative inline-block">
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isConnected ? 'bg-gradient-to-r from-green-400 to-blue-500' : 'bg-gray-700'
                  }`}>
                    {isConnected ? (
                      <Wifi className="w-16 h-16 text-white" />
                    ) : (
                      <WifiOff className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  {isConnected && (
                    <div className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-20"></div>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-white mb-2">
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </h2>
                  {selectedServer && (
                    <p className="text-gray-300">
                      {selectedServer.flag} {selectedServer.city}, {selectedServer.country}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleConnect}
                  className={`px-12 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 ${
                    isConnected
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white'
                  }`}
                >
                  {isConnected ? 'Disconnect' : 'Connect'}
                </button>

                {isConnected && (
                  <div className="flex items-center justify-center space-x-2 text-gray-300">
                    <Activity className="w-4 h-4" />
                    <span className="text-sm">{formatTime(connectionTime)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Server Selection */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Server Locations
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {servers.map(server => (
                  <button
                    key={server.id}
                    onClick={() => setSelectedServer(server)}
                    disabled={isConnected}
                    className={`p-4 rounded-xl border transition-all ${
                      selectedServer?.id === server.id
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    } ${isConnected ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{server.flag}</span>
                      {selectedServer?.id === server.id && (
                        <Check className="w-5 h-5 text-green-400" />
                      )}
                    </div>
                    <div className="text-left">
                      <p className="text-white font-medium text-sm">{server.city}</p>
                      <p className="text-gray-400 text-xs">{server.country}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-400">Ping: {server.ping}ms</span>
                        <div className="flex items-center">
                          <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                server.load < 40 ? 'bg-green-400' : server.load < 70 ? 'bg-yellow-400' : 'bg-red-400'
                              }`}
                              style={{ width: `${server.load}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 ml-2">{server.load}%</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Data Usage Chart */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">Data Usage</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Upload</p>
                  <p className="text-2xl font-bold text-blue-400">{formatBytes(totalDataUsed.upload)}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Download</p>
                  <p className="text-2xl font-bold text-green-400">{formatBytes(totalDataUsed.download)}</p>
                </div>
              </div>
              {dataHistory.length > 0 && (
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={dataHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="time" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Line type="monotone" dataKey="upload" stroke="#60A5FA" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="download" stroke="#34D399" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* IP Address Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Lock className="w-5 h-5 mr-2" />
                IP Address
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Current IP</p>
                  <div className="flex items-center justify-between">
                    <p className="text-white font-mono">
                      {showIP ? currentIP : '\u2022\u2022\u2022.\u2022\u2022\u2022.\u2022\u2022\u2022.\u2022\u2022\u2022'}
                    </p>
                    <button
                      onClick={() => setShowIP(!showIP)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {showIP ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {isConnected && maskedIP && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Protected IP</p>
                    <div className="flex items-center justify-between">
                      <p className="text-green-400 font-mono">{maskedIP}</p>
                      <Shield className="w-4 h-4 text-green-400" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Connection Info */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Connection Info
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Protocol</span>
                  <span className="text-white font-medium">{protocol}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Encryption</span>
                  <span className="text-white font-medium">AES-256</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">DNS Protection</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    <span className="text-green-400 font-medium">Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Kill Switch</span>
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    killSwitch ? 'bg-green-400' : 'bg-gray-500'
                  }`}></div>
                  <span className={`font-medium ${
                    killSwitch ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    {killSwitch ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Speed</p>
                  <p className="text-xl font-bold text-white">
                    {selectedServer ? `${100 - selectedServer.ping} Mbps` : '--'}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Server Load</p>
                  <p className="text-xl font-bold text-white">
                    {selectedServer ? `${selectedServer.load}%` : '--'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Settings</h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <p className="text-white font-medium">Auto-connect on startup</p>
                    <p className="text-gray-400 text-sm">Automatically connect when app starts</p>
                  </div>
                  <button
                    onClick={() => setAutoConnect(!autoConnect)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      autoConnect ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      autoConnect ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <p className="text-white font-medium">Kill Switch</p>
                    <p className="text-gray-400 text-sm">Block internet if VPN disconnects</p>
                  </div>
                  <button
                    onClick={() => setKillSwitch(!killSwitch)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      killSwitch ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      killSwitch ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>

                <div className="p-4 bg-white/5 rounded-xl">
                  <p className="text-white font-medium mb-3">Protocol</p>
                  <div className="space-y-2">
                    {['WireGuard', 'OpenVPN', 'IKEv2'].map(p => (
                      <button
                        key={p}
                        onClick={() => setProtocol(p)}
                        className={`w-full p-3 rounded-lg text-left transition-colors ${
                          protocol === p
                            ? 'bg-blue-500/20 border border-blue-400'
                            : 'bg-white/5 border border-transparent hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-white">{p}</span>
                          {protocol === p && <Check className="w-4 h-4 text-blue-400" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
