import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Play, Pause, RotateCcw, 
  MessageSquare, Layers, BrainCircuit, ShieldCheck, RefreshCw,
  Smartphone, Radio, Globe,
  ArrowRight, Check, FileText, Image as ImageIcon, Video
} from 'lucide-react';

type StepStatus = 'pending' | 'active' | 'completed';

interface Step {
  id: number;
  name: string;
  icon: React.ElementType;
  description: string;
}

const steps: Step[] = [
  { id: 1, name: '消息接收', icon: MessageSquare, description: '接收多源异构消息 (RCS/SMS/OTT/5G)' },
  { id: 2, name: '多模态融合', icon: Layers, description: '融合文本、图像、视频、语音生成统一实体' },
  { id: 3, name: '智能决策', icon: BrainCircuit, description: '博弈论算法决策最佳分发路径' },
  { id: 4, name: '加密分发', icon: ShieldCheck, description: '同态加密保障数据安全分发' },
  { id: 5, name: '反馈优化', icon: RefreshCw, description: '收集反馈并优化下一轮策略' },
];

const ProcessFlow: React.FC = () => {
  const [searchParams] = useSearchParams();
  const scenario = searchParams.get('scenario') || 'finance';
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${msg}`]);
  };

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Simulation Logic
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isPlaying) {
      if (currentStep === 0) {
        addLog(`启动场景任务: ${scenario}`);
        setCurrentStep(1);
      }

      timer = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= 5) {
            setIsPlaying(false);
            addLog('处理流程结束');
            return prev;
          }
          
          const nextStep = prev + 1;
          const stepName = steps.find(s => s.id === nextStep)?.name;
          addLog(`进入阶段 ${nextStep}: ${stepName}...`);
          
          // Specific logs based on step
          if (nextStep === 2) addLog('正在处理多模态数据: 文本(12KB), 图片(2MB)...');
          if (nextStep === 3) addLog('计算纳什均衡点... 选定最佳通道: RCS + SMS备用');
          if (nextStep === 4) addLog('应用同态加密算法... 密钥长度: 2048bit');
          if (nextStep === 5) addLog('接收送达回执: 成功. 更新Q-Learning权重.');

          return nextStep;
        });
      }, 3000); // 3 seconds per step
    }

    return () => clearInterval(timer);
  }, [isPlaying, currentStep, scenario]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setLogs([]);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">智能处理流程</h2>
          <p className="text-gray-500 text-sm">当前任务: <span className="font-semibold text-blue-600 capitalize">{scenario}</span></p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= 5}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition-colors ${
              isPlaying 
                ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                : currentStep >= 5 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
            }`}
          >
            {isPlaying ? <><Pause size={18} /> 暂停</> : <><Play size={18} /> 开始</>}
          </button>
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium"
          >
            <RotateCcw size={18} /> 重置
          </button>
        </div>
      </div>

      {/* Main Visualization Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Step Progress */}
        <div className="lg:col-span-2 bg-white p-8 rounded-xl border border-gray-100 shadow-sm min-h-[500px] flex flex-col relative overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          
          {/* Step Indicators */}
          <div className="flex justify-between mb-12 relative z-10">
            {steps.map((step, index) => {
              const status: StepStatus = currentStep > step.id ? 'completed' : currentStep === step.id ? 'active' : 'pending';
              return (
                <div key={step.id} className="flex flex-col items-center gap-3 w-1/5 relative">
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className={`absolute top-5 left-1/2 w-full h-1 -z-10 transition-colors duration-500 ${
                      currentStep > step.id ? 'bg-blue-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                  
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 shadow-sm ${
                    status === 'completed' ? 'bg-blue-500 text-white scale-100' :
                    status === 'active' ? 'bg-white border-2 border-blue-500 text-blue-500 scale-110 ring-4 ring-blue-50' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {status === 'completed' ? <Check size={20} /> : <step.icon size={20} />}
                  </div>
                  <span className={`text-xs font-medium text-center transition-colors ${
                    status === 'active' ? 'text-blue-600 font-bold' : 'text-gray-500'
                  }`}>
                    {step.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Dynamic Content Area */}
          <div className="flex-1 flex items-center justify-center relative z-10">
            {currentStep === 0 && (
              <div className="text-center text-gray-400">
                <PlayCircleIcon size={64} className="mx-auto mb-4 opacity-50" />
                <p>点击"开始"按钮启动处理</p>
              </div>
            )}

            {currentStep === 1 && (
              <div className="grid grid-cols-2 gap-8 animate-fade-in">
                {['RCS', 'SMS', 'OTT', '5G'].map((ch, i) => (
                  <div key={ch} className="bg-slate-50 p-4 rounded-lg flex items-center gap-3 border border-slate-200 animate-pulse">
                    <div className="bg-blue-100 p-2 rounded text-blue-600">
                      {i === 0 ? <Smartphone size={20} /> : i === 1 ? <MessageSquare size={20} /> : i === 2 ? <Globe size={20} /> : <Radio size={20} />}
                    </div>
                    <div>
                      <div className="font-bold text-slate-700">{ch} 消息</div>
                      <div className="text-xs text-slate-500">接收中...</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentStep === 2 && (
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-purple-500 rounded-full opacity-20 animate-ping"></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100 relative z-10 flex flex-col items-center gap-4">
                  <Layers size={48} className="text-purple-600" />
                  <div className="text-center">
                    <div className="font-bold text-gray-800">多模态融合引擎</div>
                    <div className="flex gap-2 mt-2 justify-center">
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded flex items-center gap-1"><FileText size={10}/> 文本</span>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded flex items-center gap-1"><ImageIcon size={10}/> 图像</span>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded flex items-center gap-1"><Video size={10}/> 视频</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex items-center gap-8">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm opacity-50 scale-90">
                  <div className="text-sm font-bold text-gray-500 mb-2">策略 A</div>
                  <div className="h-2 w-24 bg-red-200 rounded mb-1"></div>
                  <div className="h-2 w-16 bg-red-200 rounded"></div>
                </div>
                <div className="bg-white p-6 rounded-xl border-2 border-green-500 shadow-md scale-110 z-10">
                  <div className="flex items-center gap-2 text-green-600 mb-2">
                    <BrainCircuit size={20} />
                    <span className="font-bold">最优策略</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <div>路径: RCS (主) + SMS (备)</div>
                    <div>置信度: 98.5%</div>
                    <div>预计时延: 45ms</div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm opacity-50 scale-90">
                  <div className="text-sm font-bold text-gray-500 mb-2">策略 B</div>
                  <div className="h-2 w-24 bg-gray-200 rounded mb-1"></div>
                  <div className="h-2 w-16 bg-gray-200 rounded"></div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 text-white p-4 rounded-lg flex items-center gap-3">
                  <FileText size={24} />
                  <span>原始数据</span>
                </div>
                <div className="flex flex-col items-center text-blue-500">
                  <span className="text-xs mb-1">同态加密</span>
                  <ArrowRight size={24} className="animate-pulse" />
                </div>
                <div className="bg-green-600 text-white p-4 rounded-lg flex items-center gap-3 shadow-lg shadow-green-200">
                  <ShieldCheck size={24} />
                  <span className="font-mono">ENCRYPTED_PAYLOAD</span>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="text-center animate-bounce-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Check size={40} />
                </div>
                <h3 className="text-xl font-bold text-gray-800">分发完成</h3>
                <p className="text-gray-500 mt-2">系统已自动收集反馈并优化模型参数</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Logs */}
        <div className="bg-slate-900 text-slate-300 rounded-xl shadow-sm flex flex-col overflow-hidden h-[500px]">
          <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-sm font-mono text-slate-500">System Logs</span>
          </div>
          <div className="flex-1 p-4 font-mono text-xs space-y-2 overflow-y-auto">
            {logs.length === 0 ? (
              <div className="text-slate-600 italic">等待系统启动...</div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="break-all border-l-2 border-slate-700 pl-2">
                  <span className="text-blue-400">{log.split(']')[0]}]</span>
                  <span className="text-slate-300">{log.split(']')[1]}</span>
                </div>
              ))
            )}
            <div ref={logsEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

const PlayCircleIcon: React.FC<{ size?: number; className?: string }> = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="10 8 16 12 10 16 10 8"></polygon>
  </svg>
);

export default ProcessFlow;
