import React, { useState } from 'react';
import { 
  Settings, Save, RotateCw, Download, 
  Shield, Server, Activity, Database, FileText 
} from 'lucide-react';

const Admin: React.FC = () => {
  const [config, setConfig] = useState({
    rcsWeight: 40,
    smsWeight: 30,
    ottWeight: 30,
    securityLevel: 'high',
    autoOptimization: true,
    logRetentionDays: 30,
  });

  const [logs] = useState([
    { id: 1, time: '2023-10-27 10:23:45', level: 'INFO', module: 'Auth', message: '管理员登录成功 (IP: 192.168.1.10)' },
    { id: 2, time: '2023-10-27 10:20:12', level: 'WARN', module: 'Channel', message: 'SMS通道响应延迟超过阈值 (200ms)' },
    { id: 3, time: '2023-10-27 10:15:33', level: 'INFO', module: 'System', message: '系统自动备份完成' },
    { id: 4, time: '2023-10-27 09:58:21', level: 'ERROR', module: 'Fusion', message: '多模态融合模型加载失败，已重试' },
    { id: 5, time: '2023-10-27 09:45:10', level: 'INFO', module: 'Distribution', message: '完成批量消息分发任务 (ID: T-9928)' },
  ]);

  const handleSave = () => {
    alert('系统配置已保存并生效');
  };

  const handleExport = () => {
    alert('系统运行报告正在生成中...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">系统管理</h2>
          <p className="text-gray-500">配置系统核心参数，监控运行日志及维护操作。</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Download size={18} /> 导出报告
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Save size={18} /> 保存配置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Configuration */}
        <div className="lg:col-span-2 space-y-6">
          {/* Channel Weights */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Server size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">通道权重配置</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">RCS 通道权重</span>
                  <span className="text-sm text-gray-500">{config.rcsWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={config.rcsWeight}
                  onChange={(e) => setConfig({...config, rcsWeight: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">SMS 通道权重</span>
                  <span className="text-sm text-gray-500">{config.smsWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={config.smsWeight}
                  onChange={(e) => setConfig({...config, smsWeight: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">OTT 通道权重</span>
                  <span className="text-sm text-gray-500">{config.ottWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={config.ottWeight}
                  onChange={(e) => setConfig({...config, ottWeight: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>
            </div>
          </div>

          {/* Security & System Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                  <Shield size={20} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">安全策略</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">默认加密级别</label>
                  <select 
                    value={config.securityLevel}
                    onChange={(e) => setConfig({...config, securityLevel: e.target.value})}
                    className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-2 border"
                  >
                    <option value="low">低 (仅传输加密)</option>
                    <option value="medium">中 (标准AES加密)</option>
                    <option value="high">高 (同态加密 + 混淆)</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-gray-700">自动优化策略</span>
                  <button 
                    onClick={() => setConfig({...config, autoOptimization: !config.autoOptimization})}
                    className={`w-11 h-6 flex items-center rounded-full transition-colors ${config.autoOptimization ? 'bg-blue-600' : 'bg-gray-300'}`}
                  >
                    <span className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${config.autoOptimization ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                  <Database size={20} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">数据维护</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">日志保留天数</label>
                  <select 
                    value={config.logRetentionDays}
                    onChange={(e) => setConfig({...config, logRetentionDays: parseInt(e.target.value)})}
                    className="w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm p-2 border"
                  >
                    <option value={7}>7 天</option>
                    <option value={30}>30 天</option>
                    <option value={90}>90 天</option>
                    <option value={180}>180 天</option>
                  </select>
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 border border-gray-200 text-sm transition-colors mt-2">
                  <RotateCw size={16} /> 清除缓存数据
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* System Logs */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <FileText size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">系统日志</h3>
            </div>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">最新5条</span>
          </div>
          
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {logs.map(log => (
              <div key={log.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 text-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                    log.level === 'INFO' ? 'bg-blue-100 text-blue-700' :
                    log.level === 'WARN' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {log.level}
                  </span>
                  <span className="text-xs text-gray-400">{log.time}</span>
                </div>
                <div className="text-gray-500 text-xs mb-1">[{log.module}]</div>
                <div className="text-gray-700">{log.message}</div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-100">
            <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
              查看全部日志 &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
