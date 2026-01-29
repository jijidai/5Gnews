## 1. 架构设计

```mermaid
graph TD
    A[User Browser] --> B[React Frontend]
    B --> C[WebSocket Connection]
    C --> D[Node.js Backend]
    D --> E[MQTT Broker]
    D --> F[Supabase Database]
    
    subgraph "Frontend Layer"
        B
        G[Three.js 3D Visualization]
        H[Chart.js Charts]
        I[WebSocket Client]
    end
    
    subgraph "Backend Services"
        D
        J[Algorithm Simulator]
        K[Data Mock Service]
        L[MQTT Client]
    end
    
    subgraph "Data Layer"
        F
        M[Performance Metrics]
        N[Simulation Data]
        O[System Logs]
    end
    
    subgraph "Communication Layer"
        E
        P[Channel: /message/input]
        Q[Channel: /fusion/output]
        R[Channel: /decision/result]
        S[Channel: /feedback/adjust]
    end
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + Vite + TailwindCSS@3
- **3D可视化**: Three.js + React Three Fiber + Drei
- **图表库**: Chart.js + React Chart.js
- **状态管理**: Zustand
- **初始化工具**: vite-init
- **后端**: Node.js@18 + Express@4 + TypeScript
- **数据库**: Supabase (PostgreSQL)
- **实时通信**: Socket.io + MQTT.js
- **算法模拟**: 自定义模拟器服务

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 系统主页，导航入口 |
| /demo | 算法流程演示页面 |
| /dashboard | 实时监控仪表板 |
| /comparison | 性能对比分析页面 |
| /simulator | 场景模拟器页面 |
| /admin | 管理员配置面板 |

## 4. API定义

### 4.1 核心API

**获取通道状态**
```
GET /api/channels/status
```

响应:
| 参数名 | 类型 | 描述 |
|--------|------|------|
| rcs | object | RCS通道状态信息 |
| sms | object | SMS通道状态信息 |
| ott | object | OTT通道状态信息 |
| dedicated5g | object | 专用5G通道状态信息 |

示例:
```json
{
  "rcs": {
    "available": true,
    "latency": 45,
    "load": 32,
    "security_level": "high"
  },
  "sms": {
    "available": true,
    "latency": 25,
    "load": 15,
    "security_level": "medium"
  }
}
```

**启动算法演示**
```
POST /api/demo/start
```

请求:
| 参数名 | 类型 | 必需 | 描述 |
|--------|------|------|------|
| scenario | string | true | 演示场景类型 |
| speed | number | false | 演示速度倍数 |

**获取性能对比数据**
```
GET /api/metrics/comparison
```

响应:
| 参数名 | 类型 | 描述 |
|--------|------|------|
| our_system | object | 本系统性能指标 |
| traditional | object | 传统系统性能指标 |
| timestamp | string | 数据时间戳 |

### 4.2 WebSocket事件

**算法步骤更新**
```
ws event: algorithm:step_update
```

数据格式:
```json
{
  "step": 2,
  "step_name": "多模态融合",
  "status": "processing",
  "data": {
    "input_channels": ["rcs", "sms"],
    "fusion_progress": 65,
    "generated_modalities": ["image", "voice"]
  }
}
```

**实时指标推送**
```
ws event: metrics:realtime
```

## 5. 服务器架构

```mermaid
graph TD
    A[Frontend Request] --> B[API Gateway]
    B --> C[Algorithm Simulator]
    B --> D[Data Service]
    C --> E[Message Receiver]
    C --> F[Fusion Processor]
    C --> G[Decision Engine]
    C --> H[Distribution Manager]
    C --> I[Monitor Service]
    
    subgraph "Core Services"
        E
        F
        G
        H
        I
    end
    
    D --> J[Supabase Client]
    J --> K[(PostgreSQL)]
    
    C --> L[MQTT Publisher]
    L --> M[MQTT Broker]
    M --> N[WebSocket Bridge]
    N --> O[Frontend Clients]
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    MESSAGE_INPUT {
        uuid id PK
        string channel_type
        jsonb raw_content
        timestamp received_at
        string status
    }
    
    FUSION_RESULT {
        uuid id PK
        uuid input_id FK
        jsonb fused_entity
        jsonb modality_weights
        timestamp fused_at
    }
    
    DISTRIBUTION_DECISION {
        uuid id PK
        uuid fusion_id FK
        jsonb selected_channels
        jsonb negotiation_log
        timestamp decided_at
    }
    
    PERFORMANCE_METRICS {
        uuid id PK
        string metric_type
        float our_value
        float traditional_value
        timestamp recorded_at
    }
    
    MESSAGE_INPUT ||--o{ FUSION_RESULT : produces
    FUSION_RESULT ||--o{ DISTRIBUTION_DECISION : guides
```

### 6.2 数据定义语言

**消息输入表**
```sql
CREATE TABLE message_inputs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel_type VARCHAR(20) NOT NULL CHECK (channel_type IN ('rcs', 'sms', 'ott', 'dedicated5g')),
    raw_content JSONB NOT NULL,
    received_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(20) DEFAULT 'received' CHECK (status IN ('received', 'processing', 'completed', 'failed'))
);

CREATE INDEX idx_message_inputs_channel ON message_inputs(channel_type);
CREATE INDEX idx_message_inputs_received_at ON message_inputs(received_at DESC);
```

**融合结果表**
```sql
CREATE TABLE fusion_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    input_id UUID REFERENCES message_inputs(id),
    fused_entity JSONB NOT NULL,
    modality_weights JSONB NOT NULL,
    fused_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_fusion_results_input ON fusion_results(input_id);
```

**性能指标表**
```sql
CREATE TABLE performance_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_type VARCHAR(50) NOT NULL,
    our_value DECIMAL(10,2) NOT NULL,
    traditional_value DECIMAL(10,2) NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_metrics_type ON performance_metrics(metric_type);
CREATE INDEX idx_metrics_recorded_at ON performance_metrics(recorded_at DESC);

-- 初始化对比数据
INSERT INTO performance_metrics (metric_type, our_value, traditional_value) VALUES
('delivery_success_high_load', 97.2, 82.6),
('delivery_success_low_load', 99.1, 90.8),
('average_latency_high_load', 58.0, 135.0),
('average_latency_low_load', 40.0, 85.0),
('message_loss_rate_high_load', 1.5, 9.3),
('message_loss_rate_low_load', 0.4, 4.1),
('energy_consumption_high_load', 140.0, 240.0),
('energy_consumption_low_load', 105.0, 195.0);
```

**MQTT主题配置**
```javascript
// 主题定义
const MQTT_TOPICS = {
    MESSAGE_INPUT: '/message/input',
    FUSION_OUTPUT: '/fusion/output', 
    DECISION_RESULT: '/decision/result',
    DISTRIBUTION_RESULT: '/distribute/result',
    FEEDBACK_ADJUST: '/feedback/adjust'
};

// QoS级别
const MQTT_QOS = {
    AT_MOST_ONCE: 0,
    AT_LEAST_ONCE: 1,
    EXACTLY_ONCE: 2
};
```