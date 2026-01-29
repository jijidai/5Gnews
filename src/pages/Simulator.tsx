import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Stethoscope, Car, ShoppingBag, ArrowRight } from 'lucide-react';

const Simulator: React.FC = () => {
  const navigate = useNavigate();

  const scenarios = [
    {
      id: 'finance',
      title: '金融交易场景',
      description: '模拟银行转账通知、验证码发送及高安全性要求的金融业务消息分发。重点展示加密传输和高优先级通道选择。',
      icon: CreditCard,
      color: 'blue',
      features: ['同态加密', '最高优先级', 'RCS+SMS互备'],
    },
    {
      id: 'medical',
      title: '医疗紧急场景',
      description: '模拟紧急救护调度、远程诊疗数据传输等时延敏感型业务。重点展示低时延路径规划和5G专用通道应用。',
      icon: Stethoscope,
      color: 'red',
      features: ['极低时延', '5G专网', '多模态数据'],
    },
    {
      id: 'traffic',
      title: '智能交通场景',
      description: '模拟车路协同、实时路况推送等高并发、广覆盖业务。重点展示大规模消息并发处理和负载均衡能力。',
      icon: Car,
      color: 'green',
      features: ['高并发', '广播分发', '位置服务'],
    },
    {
      id: 'ecommerce',
      title: '电商促销场景',
      description: '模拟双11大促、优惠券发放等营销类业务。重点展示富媒体消息融合（图文视频）和成本优化策略。',
      icon: ShoppingBag,
      color: 'orange',
      features: ['富媒体融合', '成本最优', 'OTT优先'],
    },
  ];

  const handleStartSimulation = (scenarioId: string) => {
    navigate(`/process?scenario=${scenarioId}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">场景模拟器</h2>
        <p className="text-gray-500">
          选择典型的业务场景，系统将自动加载相应的配置参数，演示特定场景下的算法调度策略。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenarios.map((scenario) => (
          <div 
            key={scenario.id}
            className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
          >
            <div className={`h-2 w-full bg-${scenario.color}-500`}></div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 bg-${scenario.color}-50 text-${scenario.color}-600 rounded-lg`}>
                  <scenario.icon size={28} />
                </div>
                <button 
                  onClick={() => handleStartSimulation(scenario.id)}
                  className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  开始模拟 <ArrowRight size={16} />
                </button>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{scenario.title}</h3>
              <p className="text-gray-500 mb-6 min-h-[48px]">{scenario.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {scenario.features.map((feature, idx) => (
                  <span 
                    key={idx}
                    className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Simulator;
