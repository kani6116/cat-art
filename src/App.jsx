import React, { useState } from 'react';
import { Clock, Calendar, AlertCircle, CheckCircle2, LayoutTemplate, BarChart3, Info, TriangleAlert } from 'lucide-react';

// --- 数据定义 ---

// 管线标准数据
const pipelineStandards = [
  {
    id: 'char',
    name: '单角色管线',
    totalDays: '约 70 天 (按关键路径)',
    nodes: [
      { name: '概念设计', days: 3, type: 'normal' },
      { name: '三视图', days: 6, type: 'normal' },
      { name: '立绘(9d) / 素体(10d)', days: 10, type: 'parallel', desc: '三视图后同步进行' },
      { name: '模型制作', days: 15, type: 'normal', desc: '10-12天后可给绑定' },
      { name: '绑定', days: 4, type: 'normal' },
      { name: '动作', days: 19, type: 'normal', desc: '需绑定与分镜完成 (大招/抽卡/养成)' },
      { name: '特效', days: 16, type: 'normal', desc: '需动画完成' },
      { name: '战斗音效', days: 3, type: 'normal' },
    ],
    parallels: ['战斗设计(10d)', '分镜设计(7d)']
  },
  {
    id: 'weapon',
    name: '单武装管线',
    totalDays: '约 67 天',
    nodes: [
      { name: '三视图', days: 5, type: 'normal' },
      { name: '模型制作', days: 14, type: 'normal' },
      { name: '绑定', days: 4, type: 'normal' },
      { name: '动作', days: 19, type: 'normal' },
      { name: '特效', days: 16, type: 'normal' },
      { name: '战斗音效', days: 3, type: 'normal' }
    ],
    parallels: ['立绘(9d)', '战斗设计(10d)', '分镜设计(7d)']
  },
  {
    id: 'skin-a',
    name: 'A皮管线',
    totalDays: '29.5 天',
    nodes: [
      { name: '概念设计', days: 1, type: 'normal' },
      { name: '三视图', days: 4, type: 'normal' },
      { name: '立绘', days: 9, type: 'normal' },
      { name: '模型', days: 12, type: 'normal' },
      { name: '绑定', days: 3.5, type: 'normal' }
    ]
  },
  {
    id: 'skin-a-minus',
    name: 'A-皮管线',
    totalDays: '4 天',
    nodes: [
      { name: '三视图', days: 1, type: 'normal' },
      { name: '立绘', days: 1, type: 'normal' },
      { name: '模型', days: 2, type: 'normal' }
    ]
  },
  {
    id: 'skin-a-plus',
    name: 'A+皮管线',
    totalDays: '69 天',
    nodes: [
      { name: '概念设计', days: 1, type: 'normal' },
      { name: '三视图', days: 7, type: 'normal' },
      { name: '立绘', days: 9, type: 'normal' },
      { name: '素体', days: 1, type: 'normal' },
      { name: '模型', days: 18, type: 'normal' },
      { name: '绑定', days: 6, type: 'normal' },
      { name: '深度互动', days: 16, type: 'normal' },
      { name: '特效', days: 8, type: 'normal' },
      { name: '战斗音效', days: 3, type: 'normal' }
    ]
  },
  {
    id: 'skin-s',
    name: 'S皮管线',
    totalDays: '84 天',
    nodes: [
      { name: '概念设计', days: 2, type: 'normal' },
      { name: '三视图', days: 5, type: 'normal' },
      { name: '立绘', days: 9, type: 'normal' },
      { name: '素体', days: 1, type: 'normal' },
      { name: '模型', days: 20, type: 'normal' },
      { name: '绑定', days: 6, type: 'normal' },
      { name: '深度互动', days: 30, type: 'normal' },
      { name: '特效', days: 8, type: 'normal' },
      { name: '战斗音效', days: 3, type: 'normal' }
    ]
  }
];

// 项目资产进度数据
const projectAssets = [
  {
    id: '170008',
    name: '乌撒',
    category: '角色',
    type: '单角色管线',
    releaseDate: '4.16',
    statusText: '特效刚完成，差战斗音效',
    currentStage: '战斗音效',
    estRemaining: 3, // 音效3d
    progress: 95,
    statusColor: 'bg-emerald-500',
    details: '处于管线最末端，即将交付。'
  },
  {
    id: '169008',
    name: '新小白',
    category: '角色',
    type: '单角色管线',
    releaseDate: '5.7',
    statusText: '战中动画发外包，特效未开始',
    currentStage: '战中动画 / 特效',
    estRemaining: 38, // 动作19 + 特效16 + 音效3 = 38d
    progress: 45,
    statusColor: 'bg-blue-500',
    details: '当前关键路径阻塞在动画环节，后续还需经历特效与音效。'
  },
  {
    id: '16600802',
    name: '娜卡 A皮',
    category: '皮肤',
    type: 'A皮管线',
    releaseDate: '5.28',
    statusText: '概念设计未开始',
    currentStage: '未开始',
    estRemaining: 29.5, // 1+4+9+12+3.5
    progress: 0,
    statusColor: 'bg-slate-300',
    details: '排期5.28上线，剩余人天约29.5天，需尽快启动。'
  },
  {
    id: '16600803',
    name: '娜卡 A-皮',
    category: '皮肤',
    type: 'A-皮管线',
    releaseDate: '6.25',
    statusText: '未开始',
    currentStage: '未开始',
    estRemaining: 4, // 1+1+2
    progress: 0,
    statusColor: 'bg-slate-300',
    details: '耗时较短的A-皮，6.25上线，时间充裕。'
  },
  {
    id: '171008',
    name: '温格拉克',
    category: '角色',
    type: '单角色管线',
    releaseDate: '待定',
    statusText: '概念完成，三视图未开始',
    currentStage: '三视图',
    estRemaining: 70, // 6+10+12+4+19+16+3 = 70
    progress: 5,
    statusColor: 'bg-indigo-500',
    details: '刚完成概念设计，即将进入三视图阶段。'
  },
  {
    id: '10800650',
    name: '小白 婚皮',
    category: '皮肤',
    type: 'S皮管线 (推测)',
    releaseDate: '待定',
    statusText: '模型差贴图，绑定及后续未开始',
    currentStage: '模型收尾 / 绑定',
    estRemaining: 49, // 模型预估剩余2天 + 绑6 + 互动30 + 特8 + 音3 = 49
    progress: 40,
    statusColor: 'bg-amber-500',
    details: '模型即将完成，即将进入高耗时的绑定与深度互动环节。'
  },
  {
    id: '15500850',
    name: '克莱尔 秘书皮',
    category: '皮肤',
    type: 'A+皮管线 (推测)',
    releaseDate: '待定',
    statusText: '高模绑1天，低模未做好',
    currentStage: '模型/绑定',
    estRemaining: 35, // 绑余5 + 模余约3 + 互动16 + 特8 + 音3 = 35
    progress: 45,
    statusColor: 'bg-amber-500',
    details: '处于高低模与绑定交接期，需关注低模进度避免阻塞。'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('progress');

  // 计算距离目标日期的剩余工作日 (排除周末)
  const getWorkingDays = (dateStr) => {
    if (!dateStr || dateStr === '待定') return null;
    const [month, day] = dateStr.split('.');
    const currentYear = new Date().getFullYear();
    const targetDate = new Date(currentYear, parseInt(month) - 1, parseInt(day));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);

    if (targetDate <= today) return 0;

    let days = 0;
    let current = new Date(today);
    while (current < targetDate) {
      current.setDate(current.getDate() + 1);
      const dayOfWeek = current.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) { 
        days++;
      }
    }
    return days;
  };

  // 数据拆分
  const characters = projectAssets.filter(a => a.category === '角色');
  const skins = projectAssets.filter(a => a.category === '皮肤');

  // 抽离表格渲染组件，方便复用
  const renderAssetTable = (title, assets) => (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center gap-2 mb-4 px-1">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">{assets.length}</span>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold w-32">排期与倒计时</th>
                <th className="p-4 font-semibold">角色/皮肤</th>
                <th className="p-4 font-semibold">管线类型</th>
                <th className="p-4 font-semibold">当前环节 / 状态</th>
                <th className="p-4 font-semibold w-48">预估最少剩余人天</th>
                <th className="p-4 font-semibold w-64">总体进度指示</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assets.map((asset) => {
                const workingDays = getWorkingDays(asset.releaseDate);
                // 判断是否有排期风险（剩余工作日 < 预估需要人天）
                const isAtRisk = workingDays !== null && workingDays < asset.estRemaining;

                return (
                  <tr key={asset.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-4 align-top">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        {asset.releaseDate}
                      </div>
                      {workingDays !== null && (
                        <div className="mt-2 flex flex-col gap-1.5 items-start">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                            剩 {workingDays} 工作日
                          </span>
                          {isAtRisk && (
                            <span className="flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded bg-red-50 text-red-600 border border-red-100" title="剩余工作日不足以覆盖预估人天！">
                              <TriangleAlert className="w-3 h-3" /> 排期风险
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="p-4 align-top">
                      <div className="font-semibold text-slate-900">{asset.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">ID: {asset.id}</div>
                      <span className={`inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-medium ${
                        asset.category === '角色' ? 'bg-indigo-50 text-indigo-600' : 'bg-fuchsia-50 text-fuchsia-600'
                      }`}>
                        {asset.category}
                      </span>
                    </td>
                    <td className="p-4 align-top">
                      <span className="text-sm text-slate-700 bg-slate-100 px-2 py-1 rounded-md">
                        {asset.type}
                      </span>
                    </td>
                    <td className="p-4 align-top max-w-xs">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="relative flex h-2.5 w-2.5">
                          {asset.progress < 100 && asset.progress > 0 && (
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${asset.statusColor}`}></span>
                          )}
                          <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${asset.statusColor}`}></span>
                        </span>
                        <span className="font-medium text-slate-800 text-sm">{asset.currentStage}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{asset.statusText}</p>
                      <p className="text-[11px] text-slate-400 mt-1 bg-slate-50 p-1.5 rounded border border-slate-100">
                        {asset.details}
                      </p>
                    </td>
                    <td className="p-4 align-top">
                      <div className={`flex items-center gap-2 font-semibold text-lg ${isAtRisk ? 'text-red-600' : 'text-slate-700'}`}>
                        <Clock className={`w-4 h-4 ${isAtRisk ? 'text-red-500' : 'text-slate-400'}`} />
                        {asset.estRemaining} <span className="text-sm font-normal opacity-75">天</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">基于前后环节依赖计算</p>
                    </td>
                    <td className="p-4 align-top">
                      <div className="flex items-center gap-3">
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className={`h-2.5 rounded-full ${asset.statusColor} transition-all duration-1000 ease-out`}
                            style={{ width: `${asset.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-semibold text-slate-600 w-8">{asset.progress}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">猫之城 - 美术管线进度看板</h1>
            <p className="text-slate-500 text-sm mt-1">清晰掌控角色与皮肤的美术资产交付进度与依赖路径</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('progress')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'progress' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              项目进度
            </button>
            <button
              onClick={() => setActiveTab('pipeline')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'pipeline' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutTemplate className="w-4 h-4" />
              管线标准
            </button>
          </div>
        </div>

        {/* Tab Content: Progress */}
        {activeTab === 'progress' && (
          <div>
            {renderAssetTable('角色进度', characters)}
            {renderAssetTable('皮肤进度', skins)}
          </div>
        )}

        {/* Tab Content: Pipeline Standards */}
        {activeTab === 'pipeline' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pipelineStandards.map((pipeline) => (
              <div key={pipeline.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-slate-800">{pipeline.name}</h3>
                  <span className="text-xs font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    总耗时 {pipeline.totalDays}
                  </span>
                </div>
                
                <div className="relative">
                  {/* Connecting Line */}
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-indigo-100 -z-0"></div>
                  
                  <div className="space-y-4 relative z-10">
                    {pipeline.nodes.map((node, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                          node.type === 'parallel' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-white border-indigo-200 text-indigo-600'
                        } shrink-0`}>
                          {idx + 1}
                        </div>
                        <div className={`flex-1 rounded-lg border p-3 ${
                          node.type === 'parallel' ? 'bg-amber-50/30 border-amber-100' : 'bg-slate-50/50 border-slate-100'
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-sm text-slate-800">{node.name}</span>
                            <span className="text-xs font-medium text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-sm">
                              {node.days}d
                            </span>
                          </div>
                          {node.desc && (
                            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                              <Info className="w-3 h-3" />
                              {node.desc}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {pipeline.parallels && (
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-xs font-medium text-slate-500 mb-2">并行或非关键路径节点：</p>
                    <div className="flex flex-wrap gap-2">
                      {pipeline.parallels.map((p, idx) => (
                        <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}