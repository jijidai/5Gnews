import React, { useEffect, useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Activity, Server, Zap, AlertTriangle, CheckCircle } from 'lucide-react';
import '@/lib/chartSetup';

// Mock data generator
const generateData = (length: number, min: number, max: number) => {
  return Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1)) + min);
};

const Dashboard: React.FC = () => {
  const [dataPoints, setDataPoints] = useState<number[]>(generateData(12, 50, 100));

  // Simulate real-time update
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints(prev => [...prev.slice(1), Math.floor(Math.random() * 50) + 50]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const throughputData = {
    labels: Array.from({ length: 12 }, (_, i) => `${i * 5}s`),
    datasets: [
      {
        label: '系统吞吐量 (TPS)',
        data: dataPoints,
        fill: true,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const channelLoadData = {
    labels: ['RCS', 'SMS', 'OTT', 'Dedicated 5G'],
    datasets: [
      {
        label: '通道负载 (%)',
        data: [65, 45, 80, 30],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
      },
    ],
  };

  const statusCards = [
    { name: 'RCS 通道', status: 'online', load: '65%', latency: '45ms', color: 'blue' },
    { name: 'SMS 通道', status: 'online', load: '45%', latency: '25ms', color: 'green' },
    { name: 'OTT 通道', status: 'warning', load: '80%', latency: '120ms', color: 'orange' },
    { name: '专用 5G', status: 'online', load: '30%', latency: '15ms', color: 'purple' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">实时监控仪表板</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          数据实时刷新中
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statusCards.map((card, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <Server size={18} className={`text-${card.color}-500`} />
                <span className="font-semibold text-gray-700">{card.name}</span>
              </div>
              {card.status === 'online' ? (
                <span className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <CheckCircle size={12} /> 在线
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                  <AlertTriangle size={12} /> 拥塞
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">当前负载</div>
                <div className="text-xl font-bold text-gray-800">{card.load}</div>
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-1">平均延迟</div>
                <div className="text-xl font-bold text-gray-800">{card.latency}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Activity size={20} className="text-blue-500" />
            系统吞吐量趋势
          </h3>
          <div className="h-64">
            <Line 
              data={throughputData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
              }} 
            />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Zap size={20} className="text-orange-500" />
            通道负载分布
          </h3>
          <div className="h-64">
            <Bar 
              data={channelLoadData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, max: 100 } }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <h3 className="text-lg font-semibold text-gray-800">系统告警日志</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {[
            { time: '10:23:45', level: 'warning', msg: 'OTT通道延迟超过阈值 (100ms)' },
            { time: '09:15:30', level: 'info', msg: '系统自动切换负载均衡策略' },
            { time: '08:00:00', level: 'success', msg: '系统每日自检完成，所有服务正常' },
          ].map((log, i) => (
            <div key={i} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-400 font-mono">{log.time}</span>
              <span className={`text-xs px-2 py-1 rounded border ${
                log.level === 'warning' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                log.level === 'info' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                'bg-green-50 text-green-600 border-green-100'
              }`}>
                {log.level.toUpperCase()}
              </span>
              <span className="text-gray-600 text-sm">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
