import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Store, 
  BadgeDollarSign, 
  Headset, 
  Target, 
  Bell, 
  Search,
  UserCircle,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Zap,
  BarChart3,
  FileText,
  Network,
  GitMerge,
  Layers,
  Users,
  Receipt,
  Percent,
  Filter
} from 'lucide-react';

// --- Reusable Components ---

const StatCard = ({ title, value, subtext, icon: Icon, trend, trendUp, highlight }) => (
  <div className={`bg-white rounded-xl p-6 shadow-sm border ${highlight ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-100'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${highlight ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-600'}`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`text-sm font-medium flex items-center ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          {trendUp ? '↑' : '↓'} {trend}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <div className="text-2xl font-bold text-gray-800 mb-1">{value}</div>
    <p className="text-xs text-gray-400">{subtext}</p>
  </div>
);

const ProgressBar = ({ label, percentage, colorClass = "bg-blue-600" }) => (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1">
      <span className="font-medium text-gray-700">{label}</span>
      <span className="text-gray-500">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-100 rounded-full h-2.5">
      <div className={`h-2.5 rounded-full ${colorClass}`} style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
);

// --- Main Views ---

const DashboardView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">全域戰情室 (Dashboard)</h2>
        <p className="text-gray-500 text-sm mt-1">跨部門營運數據即時同步與自動化概況</p>
      </div>
      <div className="text-sm text-gray-500 flex items-center gap-2">
        <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
        系統資料已同步 (最後更新: 剛剛)
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="今日平台總交易額 (GMV)" value="$12,450,800" subtext="較昨日同時段增長 12%" icon={BadgeDollarSign} trend="12%" trendUp={true} highlight={true} />
      <StatCard title="全站自動化處理率" value="86.4%" subtext="AI 與 RPA 介入比例" icon={Zap} trend="5.2%" trendUp={true} />
      <StatCard title="跨部門待處理警報" value="3" subtext="需人工介入的異常事件" icon={AlertTriangle} trend="2" trendUp={false} />
      <StatCard title="當前活躍商家數" value="4,281" subtext="包含餐飲、美容、旅宿" icon={Store} trend="45" trendUp={true} />
    </div>

    {/* 新增：資金分潤漏斗圖 */}
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <Filter className="text-gray-400" size={20} />
          平台資金流向與即時分潤漏斗
        </h3>
        <span className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded font-medium">RPA 即時拆帳結算中</span>
      </div>
      
      <div className="flex flex-col items-center pt-2 pb-4 overflow-x-auto">
        {/* Top Level: GMV */}
        <div className="w-64 bg-slate-800 text-white rounded-xl p-4 text-center shadow-md z-10 relative">
          <p className="text-xs text-slate-300 mb-1 font-medium">消費者支付總額 (GMV) - 100%</p>
          <p className="text-2xl font-black tracking-tight">$12,450,800</p>
          <div className="absolute -bottom-6 left-1/2 w-0.5 h-6 bg-gray-300"></div>
        </div>

        {/* Level 1 Connectors */}
        <div className="w-[85%] border-t-2 border-gray-300 mt-6 relative">
           {/* Vertical drop lines */}
           <div className="absolute top-0 left-0 w-0.5 h-6 bg-gray-300"></div>
           <div className="absolute top-0 left-1/2 w-0.5 h-6 bg-gray-300 transform -translate-x-1/2"></div>
           <div className="absolute top-0 right-0 w-0.5 h-6 bg-gray-300"></div>
        </div>

        {/* Level 1 Splits */}
        <div className="w-[95%] flex justify-between gap-4 mt-6">
          {/* Merchant */}
          <div className="flex-1 bg-green-50 border border-green-200 rounded-xl p-4 text-center relative shadow-sm">
            <p className="text-xs text-green-700 font-bold mb-1">商家實收帳款 (82%)</p>
            <p className="text-xl font-bold text-green-800">$10,209,656</p>
            <p className="text-[10px] text-gray-500 mt-2 border-t border-green-200/50 pt-1">拋轉 T+N 撥款佇列</p>
          </div>

          {/* Platform Gross */}
          <div className="flex-1 bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-center relative shadow-sm">
            <p className="text-xs text-indigo-700 font-bold mb-1">平台抽成毛利 (15%)</p>
            <p className="text-xl font-bold text-indigo-800">$1,867,620</p>
            
            {/* Level 2 Connectors (Platform sub-split) */}
            <div className="absolute -bottom-6 left-1/2 w-0.5 h-6 bg-gray-300"></div>
          </div>

          {/* Payment Gateway */}
          <div className="flex-1 bg-orange-50 border border-orange-200 rounded-xl p-4 text-center relative shadow-sm">
            <p className="text-xs text-orange-700 font-bold mb-1">金流手續費 (3%)</p>
            <p className="text-xl font-bold text-orange-800">$373,524</p>
            <p className="text-[10px] text-gray-500 mt-2 border-t border-orange-200/50 pt-1">藍新/綠界/LinePay</p>
          </div>
        </div>

        {/* Level 2 Platform Sub-splits */}
        <div className="w-[95%] flex justify-center mt-6">
          <div className="flex-1"></div> {/* Spacer to align with Platform Gross */}
          <div className="flex-1 flex flex-col items-center">
             <div className="w-3/4 border-t-2 border-gray-300 relative">
                <div className="absolute top-0 left-0 w-0.5 h-6 bg-gray-300"></div>
                <div className="absolute top-0 right-0 w-0.5 h-6 bg-gray-300"></div>
             </div>
             <div className="w-full flex justify-between gap-3 mt-6 px-4">
                <div className="flex-1 bg-red-50 border border-red-100 rounded-lg p-3 text-center shadow-sm">
                   <p className="text-[10px] text-red-600 font-bold mb-0.5">行銷與折扣補貼</p>
                   <p className="text-sm font-bold text-red-700">-$450,000</p>
                </div>
                <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg p-3 text-center shadow-sm ring-1 ring-blue-500/20">
                   <p className="text-[10px] text-blue-600 font-bold mb-0.5">平台淨利潤</p>
                   <p className="text-sm font-bold text-blue-800">$1,417,620</p>
                </div>
             </div>
          </div>
          <div className="flex-1"></div> {/* Spacer */}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 lg:col-span-2">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <BarChart3 className="text-gray-400" size={20} />
            各品類銷售速度 (即時)
          </h3>
          <button className="text-blue-600 text-sm font-medium hover:underline">查看詳情報表</button>
        </div>
        <div className="space-y-5">
          <ProgressBar label="餐飲美食 (火鍋、燒肉領跑)" percentage={92} colorClass="bg-orange-500" />
          <ProgressBar label="美容舒壓 (SPA、美甲)" percentage={78} colorClass="bg-pink-500" />
          <ProgressBar label="旅遊住宿 (連假早鳥促銷)" percentage={85} colorClass="bg-blue-500" />
          <ProgressBar label="生活娛樂 (展覽、電影)" percentage={64} colorClass="bg-purple-500" />
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Headset className="text-gray-400" size={20} />
          跨部門協作動態 (MD/BD/CS)
        </h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3 border-b border-gray-50 pb-3">
            <div className="bg-red-50 p-2 rounded text-red-600 mt-1"><AlertTriangle size={16} /></div>
            <div>
              <p className="text-sm font-medium text-gray-800">【CS 通報】A店核銷異常</p>
              <p className="text-xs text-gray-500 mt-1">客訴突增，已自動通知負責 BD 介入調查。</p>
            </div>
          </div>
          <div className="flex items-start gap-3 border-b border-gray-50 pb-3">
            <div className="bg-green-50 p-2 rounded text-green-600 mt-1"><Sparkles size={16} /></div>
            <div>
              <p className="text-sm font-medium text-gray-800">【MD 捷報】麻辣鍋促銷達標</p>
              <p className="text-xs text-gray-500 mt-1">庫存消耗達 90%，建議 BD 洽談追加組數。</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-blue-50 p-2 rounded text-blue-600 mt-1"><FileText size={16} /></div>
            <div>
              <p className="text-sm font-medium text-gray-800">【系統】50 份新合約已生效</p>
              <p className="text-xs text-gray-500 mt-1">電子簽章流程完畢，方案自動上架中。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const MerchantView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">多層級商家與批次自動化</h2>
      <p className="text-gray-500 text-sm mt-1">支援連鎖總部合約向下派發，與多門市 AI 批次上架管理</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="連鎖總部/獨立店家比例" value="45% / 55%" subtext="支援複雜母子帳號權限架構" icon={Layers} trend="連鎖增加 5%" trendUp={true} highlight={true} />
      <StatCard title="AI 批次處理通量" value="1,200+ 件/日" subtext="多門市方案圖片與文案自動適配" icon={Network} trend="24%" trendUp={true} />
      <StatCard title="多點合約電子簽署率" value="94.5%" subtext="總部統簽，分店自動生效" icon={FileText} trend="穩定" trendUp={true} />
    </div>

    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <GitMerge className="text-gray-400" size={20} />
          連鎖品牌批次上架與合約向下同步監控
        </h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium">總部合約處理</span>
          <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs rounded-full font-medium">分店 AI 適配中</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500 bg-gray-50/50">
              <th className="p-3 font-medium rounded-tl-lg">品牌總部 (主合約)</th>
              <th className="p-3 font-medium">涵蓋門市數</th>
              <th className="p-3 font-medium">合約分發狀態</th>
              <th className="p-3 font-medium">AI 區域化文案生成</th>
              <th className="p-3 font-medium">各店上架進度</th>
              <th className="p-3 font-medium rounded-tr-lg">操作</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            <tr className="border-b border-gray-50 hover:bg-gray-50/30 transition">
              <td className="p-3 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-red-50 text-red-600 flex items-center justify-center font-bold">王</div>
                  王品牛排集團
                </div>
              </td>
              <td className="p-3">15 間分店</td>
              <td className="p-3"><span className="text-green-600 flex items-center gap-1"><CheckCircle2 size={14}/>總部已簽，向下授權</span></td>
              <td className="p-3">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">結合各店地標自動微調</span>
              </td>
              <td className="p-3">
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{width: '100%'}}></div></div>
                  <span className="text-xs text-gray-500">15/15</span>
                </div>
              </td>
              <td className="p-3"><button className="text-blue-500 hover:text-blue-700 text-xs font-medium">展開門市</button></td>
            </tr>
            <tr className="border-b border-gray-50 hover:bg-gray-50/30 transition">
              <td className="p-3 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-orange-50 text-orange-600 flex items-center justify-center font-bold">星</div>
                  星醫美學集團
                </div>
              </td>
              <td className="p-3">8 間診所</td>
              <td className="p-3"><span className="text-green-600 flex items-center gap-1"><CheckCircle2 size={14}/>總部已簽，向下授權</span></td>
              <td className="p-3">
                <span className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded">AI 依各店設備生成差異化特色</span>
              </td>
              <td className="p-3">
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full animate-pulse" style={{width: '60%'}}></div></div>
                  <span className="text-xs text-gray-500">5/8</span>
                </div>
              </td>
              <td className="p-3"><button className="text-blue-500 hover:text-blue-700 text-xs font-medium">展開門市</button></td>
            </tr>
            <tr className="hover:bg-gray-50/30 transition">
              <td className="p-3 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-gray-100 text-gray-600 flex items-center justify-center font-bold">獨</div>
                  某某文青咖啡館 (獨立)
                </div>
              </td>
              <td className="p-3">單一門市</td>
              <td className="p-3"><span className="text-orange-500 flex items-center gap-1"><Clock size={14}/>負責人審核中</span></td>
              <td className="p-3"><span className="text-gray-400 text-xs">等待合約生效</span></td>
              <td className="p-3"><span className="text-gray-400 text-xs">-</span></td>
              <td className="p-3"><button className="text-blue-500 hover:text-blue-700 text-xs font-medium">催辦</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const FinanceView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">動態分潤矩陣與自動結算 (Clearing & Settlement)</h2>
      <p className="text-gray-500 text-sm mt-1">處理多方參與（平台、商家、金流、行銷補貼）的複雜訂單資金拆帳</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="複雜訂單 RPA 拆帳率" value="99.8%" subtext="涵蓋點數折抵、行銷券、多階抽成" icon={Percent} trend="無誤差" trendUp={true} highlight={true} />
      <StatCard title="待撥付商家總額 (T+N)" value="$48,250,120" subtext="跨 4,200+ 個獨立商家帳戶" icon={Receipt} trend="結算中" trendUp={true} />
      <StatCard title="平台行銷補貼池" value="$1,200,000" subtext="本月預算，系統自動核銷分攤" icon={BadgeDollarSign} trend="消耗 45%" trendUp={false} />
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <Layers className="text-gray-400" size={20} />
          即時多方分潤演算隊列 (Real-time Settlement Queue)
        </h3>
        <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full font-medium">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          RPA 引擎運轉中
        </span>
      </div>
      <div className="p-0 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-white border-b border-gray-100 text-gray-500">
            <tr>
              <th className="p-4 font-medium w-48">訂單節點</th>
              <th className="p-4 font-medium">消費者實付</th>
              <th className="p-4 font-medium">動態拆帳參數 (多方分攤)</th>
              <th className="p-4 font-medium">資金流向結算</th>
              <th className="p-4 font-medium">處理狀態</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 divide-y divide-gray-50">
            <tr className="hover:bg-blue-50/10 transition">
              <td className="p-4">
                <p className="font-bold text-gray-800">#ORD-091A</p>
                <p className="text-xs text-gray-500">老四川 (信義店)</p>
              </td>
              <td className="p-4 font-bold text-lg text-gray-800">$1,800</td>
              <td className="p-4">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between w-64"><span className="text-gray-500">基礎方案定價:</span> <span>$2,000</span></div>
                  <div className="flex justify-between w-64 text-red-500"><span className="flex items-center gap-1">雙11折價券 (-$200):</span> <span>平台補貼 $150 / 商家吸收 $50</span></div>
                  <div className="flex justify-between w-64 text-blue-500"><span>平台抽成 (15%):</span> <span>($2000-$50) * 15% = $292.5</span></div>
                  <div className="flex justify-between w-64 text-orange-500"><span>LinePay 手續費 (2%):</span> <span>$1800 * 2% = $36</span></div>
                </div>
              </td>
              <td className="p-4">
                <div className="bg-gray-50 p-2 rounded border border-gray-100 text-xs space-y-1">
                  <div className="flex justify-between"><span className="text-gray-500">商家實收撥款:</span> <span className="font-bold text-green-600">$1,621.5</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">平台淨利潤:</span> <span className="font-bold text-blue-600">$106.5</span></div>
                </div>
              </td>
              <td className="p-4"><span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded"><CheckCircle2 size={12}/> RPA 結算完成</span></td>
            </tr>
            <tr className="hover:bg-blue-50/10 transition">
              <td className="p-4">
                <p className="font-bold text-gray-800">#ORD-882B</p>
                <p className="text-xs text-gray-500">六星集 (南京會館)</p>
              </td>
              <td className="p-4 font-bold text-lg text-gray-800">$950</td>
              <td className="p-4">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between w-64"><span className="text-gray-500">基礎方案定價:</span> <span>$1,000</span></div>
                  <div className="flex justify-between w-64 text-red-500"><span className="flex items-center gap-1">GOMAJI 點數折抵:</span> <span>50點 (平台100%吸收)</span></div>
                  <div className="flex justify-between w-64 text-blue-500"><span>合約階梯抽成 (12%):</span> <span>$1000 * 12% = $120</span></div>
                  <div className="flex justify-between w-64 text-orange-500"><span>信用卡手續費 (1.5%):</span> <span>$950 * 1.5% = $14.25</span></div>
                </div>
              </td>
              <td className="p-4">
                <div className="bg-gray-50 p-2 rounded border border-gray-100 text-xs space-y-1">
                   <div className="flex justify-between"><span className="text-gray-500">商家實收撥款:</span> <span className="font-bold text-green-600">$880.0</span></div>
                   <div className="flex justify-between"><span className="text-gray-500">平台淨利潤:</span> <span className="font-bold text-blue-600">$55.75</span></div>
                </div>
              </td>
              <td className="p-4"><span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded"><Zap size={12}/> 拋轉會計系統中</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const CSView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">AI 客服體系與異常預警</h2>
      <p className="text-gray-500 text-sm mt-1">生成式 AI 常見問題攔截與店家營運狀態主動監測</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="AI 客服問題攔截率" value="72.8%" subtext="退費查詢、核銷碼遺失等" icon={Headset} trend="18%" trendUp={true} highlight={true} />
      <StatCard title="人工客服平均接起時間" value="15 秒" subtext="因 AI 攔截，效率大幅提升" icon={Clock} trend="45秒" trendUp={true} />
      <StatCard title="店家營運異常預警數" value="5" subtext="系統主動派案給營運團隊 (OP)" icon={AlertTriangle} trend="1" trendUp={false} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">AI 語意理解攔截分類 (今日)</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">1</span>
              <div>
                <p className="text-sm font-medium text-gray-800">票券過期退費規則</p>
                <p className="text-xs text-gray-500">AI 直接引導至退費金流頁面</p>
              </div>
            </div>
            <span className="text-sm font-bold text-gray-700">4,210 件</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">2</span>
              <div>
                <p className="text-sm font-medium text-gray-800">核銷碼遺失/重發</p>
                <p className="text-xs text-gray-500">AI 驗證身份後自動重發簡訊</p>
              </div>
            </div>
            <span className="text-sm font-bold text-gray-700">2,845 件</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">3</span>
              <div>
                <p className="text-sm font-medium text-gray-800">店家預約不到位</p>
                <p className="text-xs text-gray-500">自動轉交專人 (無法攔截)</p>
              </div>
            </div>
            <span className="text-sm font-bold text-gray-700 text-red-500">856 件</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-red-100 ring-1 ring-red-50">
        <h3 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
          <AlertTriangle size={20} />
          系統主動異常預警 (需介入)
        </h3>
        <div className="space-y-4">
          <div className="p-4 border border-red-100 bg-red-50/50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-sm font-bold text-gray-800">XX 溫泉渡假村</h4>
              <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-medium">高風險</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">
              <strong>預警原因：</strong> 近三日投訴量暴增 300%，多提及「臨時歇業」、「大門深鎖」。
            </p>
            <div className="flex justify-end gap-2 mt-3">
              <button className="text-xs bg-white border border-gray-300 px-3 py-1.5 rounded text-gray-600 hover:bg-gray-50">暫停販售</button>
              <button className="text-xs bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700">緊急派案給 BD</button>
            </div>
          </div>
          <div className="p-4 border border-orange-100 bg-orange-50/50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-sm font-bold text-gray-800">人氣排隊拉麵店</h4>
              <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-medium">觀察中</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">
              <strong>預警原因：</strong> 票券售出極快，但「核銷率」異常低迷 (低於同業平均 40%)，可能有預約困難問題。
            </p>
             <div className="flex justify-end">
              <button className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded hover:bg-orange-600">通知營運輔導</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const MarketingView = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">多客戶跨界行銷與生命週期管理</h2>
      <p className="text-gray-500 text-sm mt-1">透過 CDP 追蹤客戶跨品類消費行為，自動觸發跨商家交叉銷售 (Cross-selling) 旅程</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="活躍客戶總池" value="1.2M+" subtext="具備 5 個以上行為標籤的用戶" icon={Users} trend="增長 3%" trendUp={true} highlight={true} />
      <StatCard title="跨品類轉換率" value="14.2%" subtext="如：買完餐飲後購買美容券" icon={Network} trend="4.2%" trendUp={true} />
      <StatCard title="自動化旅程運轉數" value="128 個" subtext="24小時無休自動比對觸發" icon={Target} trend="新增 12 個" trendUp={true} />
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <GitMerge className="text-gray-400" size={20} />
          跨商家/跨品類自動化行銷旅程 (Customer Journeys)
        </h3>
        <button className="flex items-center gap-1 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Sparkles size={16} /> 新增 AI 策略
        </button>
      </div>
      <div className="p-0">
        <table className="w-full text-left text-sm">
          <thead className="bg-white text-gray-500 border-b border-gray-100">
            <tr>
              <th className="p-4 font-medium w-64">觸發事件 (客戶行為)</th>
              <th className="p-4 font-medium">跨界導流 AI 邏輯 (Cross-sell)</th>
              <th className="p-4 font-medium">AI 動態文案與選品</th>
              <th className="p-4 font-medium">涵蓋受眾</th>
              <th className="p-4 font-medium">成效</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 divide-y divide-gray-50">
            <tr className="hover:bg-gray-50/30 transition">
              <td className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-gray-500">觸發條件：</span>
                  <span className="px-2 py-1 bg-orange-50 text-orange-700 border border-orange-100 rounded text-xs font-medium w-max">購買【高檔鐵板燒】核銷完成</span>
                  <span className="text-xs text-gray-500 mt-1">且 30 天內無美容消費</span>
                </div>
              </td>
              <td className="p-4">
                <div className="flex items-center gap-2 text-gray-600 text-xs">
                  <span className="p-1.5 bg-gray-100 rounded">餐飲客戶</span>
                  <ArrowRight size={14} className="text-blue-500" />
                  <span className="p-1.5 bg-pink-50 text-pink-700 rounded border border-pink-100">導流至：周邊頂級 SPA</span>
                </div>
              </td>
              <td className="p-4 text-xs italic text-gray-600 border-l-2 border-pink-400 bg-pink-50/30 m-2 p-2 rounded">
                「享用完大餐，需要放鬆一下嗎？為您推薦距離鐵板燒僅 500 公尺的頂級 SPA...」
              </td>
              <td className="p-4 font-medium">8,240 人</td>
              <td className="p-4"><span className="text-green-600 font-bold">12.5%</span> 轉換</td>
            </tr>
            <tr className="hover:bg-gray-50/30 transition">
              <td className="p-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-gray-500">觸發條件：</span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded text-xs font-medium w-max">預訂【宜蘭包棟民宿】成功</span>
                  <span className="text-xs text-gray-500 mt-1">入住日為一週後</span>
                </div>
              </td>
              <td className="p-4">
                <div className="flex items-center gap-2 text-gray-600 text-xs">
                  <span className="p-1.5 bg-gray-100 rounded">旅宿客戶</span>
                  <ArrowRight size={14} className="text-blue-500" />
                  <span className="p-1.5 bg-purple-50 text-purple-700 rounded border border-purple-100">導流至：宜蘭展覽/農場票券</span>
                </div>
              </td>
              <td className="p-4 text-xs italic text-gray-600 border-l-2 border-purple-400 bg-purple-50/30 m-2 p-2 rounded">
                「準備好宜蘭之旅了嗎？出發前先買好張美阿嬤農場門票，免排隊再享 9 折！」
              </td>
              <td className="p-4 font-medium">3,150 人</td>
              <td className="p-4"><span className="text-green-600 font-bold">18.2%</span> 轉換</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navigation = [
    { id: 'dashboard', label: '戰情室', icon: LayoutDashboard },
    { id: 'merchant', label: '商家管理', icon: Store },
    { id: 'finance', label: '財務結算', icon: BadgeDollarSign },
    { id: 'cs', label: '智能客服', icon: Headset },
    { id: 'marketing', label: '精準行銷', icon: Target },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'merchant': return <MerchantView />;
      case 'finance': return <FinanceView />;
      case 'cs': return <CSView />;
      case 'marketing': return <MarketingView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Zap size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-gray-800">GOMAJI</h1>
            <p className="text-[10px] text-gray-500 tracking-wider font-semibold uppercase">Ops OS</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 mt-2 px-3">
            核心模組
          </div>
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-blue-600' : 'text-gray-400'} />
                {item.label}
                {isActive && <ArrowRight size={14} className="ml-auto text-blue-400" />}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-3 py-2">
            <UserCircle size={32} className="text-gray-400" />
            <div className="text-left">
              <p className="text-sm font-bold text-gray-700">管理員 Admin</p>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                系統在線
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="ml-64 flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="搜尋訂單、商家、或合約編號..." 
              className="w-full bg-gray-50 border border-gray-200 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
            <button className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-200 transition">
              匯出報表
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

    </div>
  );
}
