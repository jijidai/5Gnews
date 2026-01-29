import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Activity, GitCompare, MonitorPlay, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      title: '智能处理流程',
      description: '可视化展示5步处理流程，实时数据流动画，模拟消息融合与分发过程。',
      icon: PlayCircle,
      path: '/process',
      color: 'bg-blue-500',
    },
    {
      title: '实时监控仪表板',
      description: '实时显示RCS、SMS、OTT等通道的状态、延迟、负载指标及告警信息。',
      icon: Activity,
      path: '/dashboard',
      color: 'bg-green-500',
    },
    {
      title: '性能对比分析',
      description: '对比本系统与传统系统在交付成功率、延迟、消息丢失率等方面的性能差异。',
      icon: GitCompare,
      path: '/comparison',
      color: 'bg-purple-500',
    },
    {
      title: '场景模拟器',
      description: '提供金融、医疗、交通等场景的预设任务，展示不同场景下的系统表现。',
      icon: MonitorPlay,
      path: '/simulator',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">多通道5G消息融合分发处理系统</h1>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            基于AI驱动的多模态融合与智能分发平台，解决传统单通道消息处理效率低、安全性差的问题。
            通过智能博弈与同态加密技术，显著提升消息交付成功率与用户体验。
          </p>
          <Link 
            to="/process" 
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-sm"
          >
            开始运行 <ArrowRight size={18} />
          </Link>
        </div>
        
        {/* Abstract Background Shapes */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-blue-400 opacity-10 rounded-full blur-2xl translate-y-1/3"></div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Link 
            key={index} 
            to={feature.path}
            className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm`}>
                <feature.icon size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* System Status Summary */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">系统运行概览</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-slate-500 text-sm mb-1">接入通道数</div>
            <div className="text-2xl font-bold text-slate-800">4</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-slate-500 text-sm mb-1">今日处理消息</div>
            <div className="text-2xl font-bold text-slate-800">1.2M+</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-slate-500 text-sm mb-1">平均融合时延</div>
            <div className="text-2xl font-bold text-slate-800">45ms</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-slate-500 text-sm mb-1">分发成功率</div>
            <div className="text-2xl font-bold text-green-600">99.8%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
