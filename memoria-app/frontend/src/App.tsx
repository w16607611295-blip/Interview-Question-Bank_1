import React, { useState, useEffect } from 'react'
import {
  Plus,
  Lightbulb,
  ChevronRight,
  CheckCircle2,
  X,
  XCircle,
  AlertCircle,
  PlaySquare,
  ListFilter,
  CheckSquare,
  Square,
  Trash2,
  ArrowRight,
  Sparkles,
  Target,
  Layers,
  Pencil,
  MoreVertical,
  Check,
} from 'lucide-react'
import { api, Flashcard, StoreData, Job } from './api'

function getCardColorStyles(mastery: string) {
  switch (mastery) {
    case 'red':
      return 'bg-gradient-to-b from-[#FFF9F9] to-[#FFF0F0] border-[#FEE2E2] shadow-[0_2px_10px_rgba(225,29,72,0.03)] hover:shadow-[0_12px_30px_rgba(225,29,72,0.12)] hover:border-red-300 hover:-translate-y-1'
    case 'yellow':
      return 'bg-gradient-to-b from-[#FFFEF5] to-[#FFFBEB] border-[#FEF08A] shadow-[0_2px_10px_rgba(217,119,6,0.03)] hover:shadow-[0_12px_30px_rgba(217,119,6,0.12)] hover:border-amber-300 hover:-translate-y-1'
    case 'green':
      return 'bg-gradient-to-b from-[#F6FDF9] to-[#ECFDF5] border-[#D1FAE5] shadow-[0_2px_10px_rgba(5,150,105,0.03)] hover:shadow-[0_12px_30px_rgba(5,150,105,0.12)] hover:border-emerald-300 hover:-translate-y-1'
    default:
      return 'bg-white border-slate-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(109,40,217,0.1)] hover:border-[#D8B4FE] hover:-translate-y-1'
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [store, setStore] = useState<StoreData>({})
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [data, jobsData] = await Promise.all([api.getAllData(), api.getJobs()])
      setStore(data)
      setJobs(jobsData)
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCFBFE] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#6D28D9] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (currentPage === 'landing') {
    return (
      <LandingPage
        onEnter={() => setCurrentPage('app')}
        onHelp={() => setCurrentPage('help')}
      />
    )
  }

  if (currentPage === 'help') {
    return (
      <HelpPage
        onBack={() => setCurrentPage('landing')}
        onEnter={() => setCurrentPage('app')}
      />
    )
  }

  return (
    <InterviewPrep
      store={store}
      jobs={jobs}
      onBack={() => setCurrentPage('landing')}
      refreshData={loadData}
    />
  )
}

function LandingPage({
  onEnter,
  onHelp,
}: {
  onEnter: () => void
  onHelp: () => void
}) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="min-h-screen bg-[#F9F7FC] font-sans text-slate-900 overflow-hidden relative selection:bg-purple-200">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#E9D5FF] rounded-full blur-[120px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D8B4FE] rounded-full blur-[150px] opacity-40 pointer-events-none"></div>

      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-[#5B21B6] font-bold text-xl tracking-tight">
          <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#7C3AED] to-[#C084FC] flex items-center justify-center text-white shadow-sm transform -rotate-3 hover:rotate-0 transition-transform">
            <Layers size={18} strokeWidth={2.5} />
          </div>
          <span>Memoria</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a href="#" className="hover:text-[#6D28D9] transition-colors">
            产品特色
          </a>
          <a href="#" className="hover:text-[#6D28D9] transition-colors">
            题库广场
          </a>
          <a href="#" className="hover:text-[#6D28D9] transition-colors">
            关于我们
          </a>
          <button
            onClick={onHelp}
            className="hover:text-[#6D28D9] transition-colors font-semibold"
          >
            使用帮助
          </button>
        </div>
        <button
          onClick={onEnter}
          className="px-6 py-2.5 bg-white text-[#6D28D9] border border-[#E9D5FF] text-sm font-bold rounded-full hover:shadow-[0_8px_20px_rgba(109,40,217,0.12)] hover:-translate-y-0.5 transition-all duration-300"
        >
          直接体验
        </button>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 lg:flex items-center justify-between gap-12">
        <div className="flex-1 text-center lg:text-left mb-16 lg:mb-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#6D28D9] font-bold text-xs tracking-wider mb-6 border border-[#D8B4FE] shadow-[0_4px_14px_rgba(109,40,217,0.12)]">
            <span>全新一代面试记忆工具</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold leading-[1.1] tracking-tight text-[#2E1065] mb-6">
            Modernizing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#C084FC]">
              Interview Prep
            </span>{' '}
            <br />
            Experience.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            100% 结构化记忆，告别死记硬背。
            <br className="hidden sm:block" />
            基于「渐进式提示」与「视觉色彩流」的高效闪卡系统，让您的每次回答都游刃有余。
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button
              onClick={onEnter}
              className="w-full sm:w-auto px-8 py-4 bg-[#6D28D9] text-white text-base font-bold rounded-full hover:bg-[#5B21B6] shadow-[0_10px_30px_rgba(109,40,217,0.25)] hover:shadow-[0_15px_40px_rgba(109,40,217,0.35)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              进入题库 <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 relative flex justify-center lg:justify-end items-center mt-12 lg:mt-0">
          <div className="relative w-full max-w-lg flex justify-center items-center h-[450px]">
            <div className="absolute top-10 left-0 lg:-left-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-purple-50 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold">状态</div>
                  <div className="text-sm font-bold text-slate-800">对答如流</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 right-0 lg:-right-4 z-20 bg-white p-4 rounded-2xl shadow-xl border border-purple-50 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                  <Target size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold">目标进度</div>
                  <div className="text-sm font-bold text-slate-800">已掌握 85%</div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 m-auto w-[350px] h-[350px] bg-gradient-to-br from-[#E9D5FF] to-[#F3E8FF] rounded-full shadow-[inset_0_0_80px_rgba(255,255,255,0.8)] border-8 border-white z-0"></div>

            <div className="relative z-10 w-[420px] h-[420px] flex items-center justify-center transform -translate-y-6">
              {!imgFailed ? (
                <img
                  src="https://static.vecteezy.com/system/resources/previews/011/153/360/original/3d-web-developer-working-on-project-illustration-png.png"
                  alt="3D人物拿着笔记本电脑"
                  className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="text-[160px] drop-shadow-2xl hover:scale-105 transition-transform duration-500">
                  👨‍💻
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 py-8 border-y border-[#E9D5FF]/60 text-center">
          <div>
            <div className="text-3xl font-extrabold text-[#2E1065] mb-1">45k+</div>
            <div className="text-sm font-semibold text-slate-500">累计参与打卡用户</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-[#E9D5FF]"></div>
          <div>
            <div className="text-3xl font-extrabold text-[#2E1065] mb-1">15min+</div>
            <div className="text-sm font-semibold text-slate-500">每日平均练习时长</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-[#E9D5FF]"></div>
          <div>
            <div className="text-3xl font-extrabold text-[#2E1065] mb-1">2000+</div>
            <div className="text-sm font-semibold text-slate-500">大厂高频面经收录</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InterviewPrep({
  store,
  jobs,
  onBack,
  refreshData,
}: {
  store: StoreData
  jobs: Job[]
  onBack: () => void
  refreshData: () => Promise<void>
}) {
  const [activeJob, setActiveJob] = useState<string>(jobs[0]?.name || '')
  const [isAddingJob, setIsAddingJob] = useState(false)
  const [studyCard, setStudyCard] = useState<Flashcard | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [activeFilters, setActiveFilters] = useState(['untested', 'red', 'yellow', 'green'])
  const [isMockConfigOpen, setIsMockConfigOpen] = useState(false)
  const [mockCards, setMockCards] = useState<Flashcard[] | null>(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [cardToDelete, setCardToDelete] = useState<Flashcard | null>(null)
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null)
  const [editingJob, setEditingJob] = useState<Job | null>(null)
  const [jobMenu, setJobMenu] = useState<{ job: Job; x: number; y: number } | null>(null)

  const currentQaList = store[activeJob] || []

  const activeJobData = jobs.find((j) => j.name === activeJob)

  async function handleUpdateMastery(cardId: number, newMastery: string) {
    try {
      await api.updateFlashcard(cardId, { mastery: newMastery })
      await refreshData()
      if (!mockCards) {
        setStudyCard(null)
      }
    } catch (error) {
      console.error('Failed to update mastery:', error)
    }
  }

  async function handleAddCard(newCard: Omit<Flashcard, 'id' | 'job_id' | 'created_at' | 'updated_at'>) {
    if (!activeJobData) return
    try {
      await api.createFlashcard(activeJobData.id, newCard)
      await refreshData()
      setIsAdding(false)
    } catch (error) {
      console.error('Failed to add card:', error)
    }
  }

  async function confirmDeleteCard() {
    if (!cardToDelete) return
    try {
      await api.deleteFlashcard(cardToDelete.id)
      await refreshData()
      setCardToDelete(null)
    } catch (error) {
      console.error('Failed to delete card:', error)
    }
  }

  async function handleAddJob(newJobName: string) {
    try {
      await api.createJob(newJobName)
      await refreshData()
      setActiveJob(newJobName)
      setIsAddingJob(false)
    } catch (error) {
      console.error('Failed to add job:', error)
    }
  }

  async function confirmDeleteJob() {
    if (!jobToDelete) return
    try {
      await api.deleteJob(jobToDelete.id)
      await refreshData()
      if (activeJob === jobToDelete.name) {
        const remainingJobs = jobs.filter((j) => j.id !== jobToDelete.id)
        setActiveJob(remainingJobs[0]?.name || '')
      }
      setJobToDelete(null)
    } catch (error) {
      console.error('Failed to delete job:', error)
    }
  }

  async function handleEditJob(oldName: string, newName: string): Promise<string | null> {
    const job = jobs.find((j) => j.name === oldName)
    if (!job) return null
    try {
      await api.updateJob(job.id, newName)
      await refreshData()
      if (activeJob === oldName) {
        setActiveJob(newName)
      }
      setEditingJob(null)
      return null
    } catch (error) {
      console.error('Failed to edit job:', error)
      return '更新失败'
    }
  }

  const toggleFilter = (mastery: string) => {
    if (activeFilters.includes(mastery)) {
      if (activeFilters.length > 1) {
        setActiveFilters(activeFilters.filter((f) => f !== mastery))
      }
    } else {
      setActiveFilters([...activeFilters, mastery])
    }
  }

  const counts = {
    total: currentQaList.length,
    green: currentQaList.filter((q) => q.mastery === 'green').length,
    yellow: currentQaList.filter((q) => q.mastery === 'yellow').length,
    red: currentQaList.filter((q) => q.mastery === 'red').length,
    untested: currentQaList.filter((q) => q.mastery === 'untested').length,
  }

  const filteredQaList = currentQaList.filter((q) => activeFilters.includes(q.mastery))

  return (
    <div className="min-h-screen bg-[#FCFBFE] p-6 md:p-12 font-sans text-slate-900 pb-24 relative selection:bg-[#E9D5FF]">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="flex items-center gap-2.5 cursor-pointer" title="返回首页">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#7C3AED] to-[#C084FC] flex items-center justify-center text-white shadow-sm hover:scale-105 transition-all">
              <Layers size={18} strokeWidth={2.5} />
            </div>
            <span className="text-[#5B21B6] font-bold text-xl tracking-tight">Memoria</span>
          </button>
        </header>

        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar w-full pb-6 mb-6 border-b border-slate-200/60">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => {
                if (activeJob !== job.name) setActiveJob(job.name)
              }}
              className={`flex items-center rounded-full whitespace-nowrap text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 group ${
                activeJob === job.name
                  ? 'bg-[#6D28D9] text-white shadow-[0_4px_10px_rgba(109,40,217,0.2)] pl-5 pr-2 py-1.5'
                  : 'bg-white text-slate-500 border border-gray-200 hover:bg-[#F9F7FC] hover:text-[#6D28D9] hover:border-[#E9D5FF] pl-5 pr-2 py-2'
              }`}
            >
              <span>{job.name}</span>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (jobMenu?.job.id === job.id) {
                    setJobMenu(null)
                  } else {
                    const rect = e.currentTarget.getBoundingClientRect()
                    setJobMenu({ job, x: rect.left - 44, y: rect.bottom + 8 })
                  }
                }}
                className={`ml-2 p-1.5 rounded-full transition-all duration-200 ${
                  activeJob === job.name
                    ? 'hover:bg-white/20 text-white/90 hover:text-white'
                    : 'hover:bg-[#E9D5FF] text-slate-400 hover:text-[#6D28D9]'
                } ${jobMenu?.job.id === job.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                title="更多操作"
              >
                <MoreVertical size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={() => setIsAddingJob(true)}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-slate-400 hover:text-[#6D28D9] hover:bg-[#F9F7FC] hover:border-[#E9D5FF] transition-colors shrink-0"
            title="添加新岗位"
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-extrabold text-[#2E1065]">{activeJob}</h2>
            <div className="px-2.5 py-1 rounded-lg bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold border border-[#E9D5FF]">
              共 {counts.total} 题
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFilterOpen(!isFilterOpen)
                }}
                className={`flex items-center justify-center w-10 h-10 rounded-[10px] border transition-all duration-300 relative ${
                  activeFilters.length < 4
                    ? 'bg-[#F3E8FF] border-[#E9D5FF] text-[#6D28D9]'
                    : 'bg-white border-gray-200 text-slate-600 hover:bg-[#F9F7FC] hover:border-[#E9D5FF] hover:text-[#6D28D9]'
                }`}
                title="筛选"
              >
                <ListFilter size={18} strokeWidth={activeFilters.length < 4 ? 2.5 : 2} />
                {activeFilters.length < 4 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {isFilterOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200" onClick={(e) => e.stopPropagation()}>
                  <div className="px-4 py-3 text-xs font-bold text-slate-400 border-b border-gray-100/50 mb-2 flex justify-between">
                    <span>显示范围</span>
                    <span>{filteredQaList.length} / {counts.total} 题</span>
                  </div>
                  {[
                    { id: 'untested', label: '未测试', color: 'bg-slate-200', count: counts.untested },
                    { id: 'red', label: '生疏', color: 'bg-rose-400', count: counts.red },
                    { id: 'yellow', label: '模糊', color: 'bg-amber-400', count: counts.yellow },
                    { id: 'green', label: '熟练', color: 'bg-emerald-400', count: counts.green },
                  ].map((f) => (
                    <div
                      key={f.id}
                      onClick={() => toggleFilter(f.id)}
                      className="flex items-center gap-3 p-2.5 mx-1 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors group"
                    >
                      {activeFilters.includes(f.id) ? (
                        <CheckSquare size={18} className="text-[#6D28D9] shrink-0" />
                      ) : (
                        <Square size={18} className="text-slate-300 shrink-0 group-hover:text-slate-400" />
                      )}
                      <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${f.color}`}></div>
                      <span className={`text-sm font-semibold ${activeFilters.includes(f.id) ? 'text-[#2E1065]' : 'text-slate-500'}`}>
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setIsMockConfigOpen(true)}
              className="flex items-center gap-2 px-5 h-10 bg-[#6D28D9] text-white font-bold text-sm rounded-[10px] hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] transition-all duration-300"
            >
              <PlaySquare size={16} strokeWidth={2.5} />
              模拟面试
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <button
            onClick={() => setIsAdding(true)}
            className="flex flex-col items-center justify-center min-h-[200px] rounded-[24px] border-2 border-dashed border-slate-200/80 bg-slate-50/30 hover:bg-white hover:border-[#D8B4FE] text-slate-400 hover:text-[#6D28D9] transition-all duration-300 group cursor-pointer hover:shadow-[0_12px_30px_rgba(109,40,217,0.08)] hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-3 group-hover:scale-110 group-hover:bg-[#F9F7FC] transition-all duration-300">
              <Plus size={24} strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-sm">录入题目</span>
          </button>

          {filteredQaList.map((card) => (
            <div
              key={card.id}
              onClick={() => setStudyCard(card)}
              className={`flex flex-col min-h-[200px] p-6 rounded-[24px] border transition-all duration-300 cursor-pointer group relative overflow-hidden ${getCardColorStyles(
                card.mastery
              )}`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent opacity-50 pointer-events-none"></div>

              <div className="absolute top-5 right-5 flex items-center justify-center w-6 h-6">
                {card.mastery === 'green' && (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-3 h-3 bg-emerald-400 rounded-full opacity-40 blur-[2px]"></div>
                    <div className="relative w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.5)]"></div>
                  </div>
                )}
                {card.mastery === 'yellow' && (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-3 h-3 bg-amber-400 rounded-full opacity-40 blur-[2px]"></div>
                    <div className="relative w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_4px_rgba(245,158,11,0.5)]"></div>
                  </div>
                )}
                {card.mastery === 'red' && (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-3 h-3 bg-rose-400 rounded-full opacity-40 blur-[2px]"></div>
                    <div className="relative w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_4px_rgba(244,63,94,0.5)]"></div>
                  </div>
                )}
              </div>

              <h3 className="text-[16px] font-bold leading-[1.6] text-[#2E1065] line-clamp-4 mt-2 mb-4 relative z-10">
                {card.question}
              </h3>

              <div className="mt-auto flex justify-between items-end relative z-10">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setCardToDelete(card)
                  }}
                  className="opacity-0 group-hover:opacity-100 p-2 -ml-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all duration-200"
                  title="删除题目"
                >
                  <Trash2 size={18} strokeWidth={2.5} />
                </button>

                <div className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-white/60 flex items-center justify-center group-hover:text-[#6D28D9] group-hover:border-[#E9D5FF] group-hover:bg-white transition-all">
                    <ChevronRight size={16} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {studyCard && <StudyModal card={studyCard} onClose={() => setStudyCard(null)} />}
      {isMockConfigOpen && (
        <MockConfigModal qaList={currentQaList} activeJob={activeJob} onClose={() => setIsMockConfigOpen(false)} onStart={(cards) => { setMockCards(cards); setIsMockConfigOpen(false) }} />
      )}
      {mockCards && (
        <MockSessionModal
          cards={mockCards}
          activeJob={activeJob}
          onClose={() => setMockCards(null)}
          onUpdateMastery={handleUpdateMastery}
        />
      )}
      {isAdding && <AddModal onClose={() => setIsAdding(false)} onSave={handleAddCard} />}
      {isAddingJob && <AddJobModal onClose={() => setIsAddingJob(false)} onSave={handleAddJob} />}
      {cardToDelete && (
        <ConfirmModal
          title="确认删除题目？"
          message="删除后将无法恢复，这会丢失该题目的掌握进度。"
          onConfirm={confirmDeleteCard}
          onClose={() => setCardToDelete(null)}
        />
      )}
      {jobToDelete && (
        <ConfirmModal
          title="确认删除岗位？"
          message={`即将永久删除「${jobToDelete.name}」及其下的所有题目，此操作不可恢复。`}
          onConfirm={confirmDeleteJob}
          onClose={() => setJobToDelete(null)}
        />
      )}
      {editingJob && (
        <EditJobModal
          currentName={editingJob.name}
          onClose={() => setEditingJob(null)}
          onSave={(oldName, newName) => handleEditJob(oldName, newName)}
        />
      )}
      {jobMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setJobMenu(null)}></div>
          <div
            className="fixed z-50 bg-white rounded-xl shadow-xl border border-gray-100 p-1.5 w-32 animate-in fade-in zoom-in-95 duration-200"
            style={{ top: jobMenu.y, left: jobMenu.x }}
          >
            <button
              onClick={() => {
                setEditingJob(jobMenu.job)
                setJobMenu(null)
              }}
              className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#6D28D9] rounded-lg flex items-center gap-2 transition-colors"
            >
              <Pencil size={15} /> 重命名
            </button>
            <div className="h-px bg-gray-100 my-1 mx-2"></div>
            <button
              onClick={() => {
                setJobToDelete(jobMenu.job)
                setJobMenu(null)
              }}
              className="w-full text-left px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Trash2 size={15} /> 删除
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function StudyModal({ card, onClose }: { card: Flashcard; onClose: () => void }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl h-[65vh] max-h-[700px] min-h-[500px]" style={{ perspective: '2000px' }}>
        <button
          onClick={onClose}
          className="absolute -top-14 right-0 md:-right-14 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-md transition-all z-10"
          title="关闭"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        <div
          className="w-full h-full relative cursor-pointer"
          style={{
            transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
          onClick={() => setIsFlipped(true)}
        >
          <div
            className="absolute inset-0 w-full h-full bg-white rounded-[32px] shadow-2xl flex flex-col items-center justify-center p-8 md:p-16 text-center border border-gray-100/50"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#2E1065] leading-[1.4] mb-8">
              {card.question}
            </h2>
            <div className="absolute bottom-8 flex flex-col items-center text-slate-400 animate-pulse">
              <span className="text-sm font-bold mb-2">点击卡片翻转查看答案</span>
            </div>
          </div>

          <div
            className="absolute inset-0 w-full h-full bg-white rounded-[32px] shadow-2xl flex flex-col border border-[#E9D5FF] overflow-hidden"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div
              className="p-5 border-b border-gray-100/50 bg-slate-50/50 flex justify-between items-center shrink-0 hover:bg-[#F9F7FC] transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                setIsFlipped(false)
              }}
            >
              <div className="flex items-center gap-2 text-[#6D28D9] font-bold text-sm">
                <Sparkles size={16} /> 答案解析
              </div>
              <div className="flex items-center gap-1 text-slate-400 font-semibold text-sm">
                <ChevronRight className="rotate-180" size={16} /> 翻回题目
              </div>
            </div>

            <div
              className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 cursor-text"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#FFFEF5] border border-[#FDF6D6] rounded-2xl p-6 text-slate-700 whitespace-pre-wrap leading-relaxed text-sm">
                <div className="flex items-center gap-2 mb-3 text-amber-600 font-bold text-sm">
                  <Lightbulb size={16} strokeWidth={2.5} /> 核心框架
                </div>
                {card.framework}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4 text-emerald-600 font-bold text-sm">
                  <CheckCircle2 size={16} strokeWidth={2.5} /> 话术参考
                </div>
                <div className="text-slate-600 whitespace-pre-wrap leading-relaxed text-[15px]">
                  {card.answer}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MockConfigModal({
  qaList,
  activeJob,
  onClose,
  onStart,
}: {
  qaList: Flashcard[]
  activeJob: string
  onClose: () => void
  onStart: (cards: Flashcard[]) => void
}) {
  const [selectedTypes, setSelectedTypes] = useState(['red', 'yellow', 'untested'])
  const [errorMsg, setErrorMsg] = useState('')

  const toggleType = (type: string) => {
    setSelectedTypes(selectedTypes.includes(type) ? selectedTypes.filter((t) => t !== type) : [...selectedTypes, type])
    setErrorMsg('')
  }

  const handleStart = () => {
    const cardsToMock = qaList.filter((q) => selectedTypes.includes(q.mastery))
    if (cardsToMock.length === 0) {
      setErrorMsg('当前选中的类型下没有题目，请重新选择！')
      return
    }
    setErrorMsg('')
    onStart([...cardsToMock].sort(() => 0.5 - Math.random()))
  }

  const TypeOption = ({
    type,
    label,
    colorClass,
  }: {
    type: string
    label: string
    colorClass: string
  }) => {
    const isSelected = selectedTypes.includes(type)
    return (
      <div
        onClick={() => toggleType(type)}
        className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all duration-200 ${
          isSelected ? 'bg-[#F9F7FC] border-[#E9D5FF] shadow-sm' : 'bg-white border-transparent hover:bg-slate-50'
        }`}
      >
        <div
          className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-colors duration-200 shrink-0 ${
            isSelected ? 'bg-[#6D28D9] border-[#6D28D9] text-white' : 'bg-white border-slate-300 text-transparent'
          }`}
        >
          <Check size={12} strokeWidth={3.5} />
        </div>

        <div className={`w-3 h-3 rounded-full shrink-0 ${colorClass} ${!isSelected && 'opacity-40'}`}></div>

        <span className={`font-semibold text-sm ${isSelected ? 'text-[#2E1065]' : 'text-slate-500'}`}>{label}</span>
        <span
          className={`ml-auto text-xs font-bold px-2.5 py-1 rounded-full ${
            isSelected ? 'bg-white text-[#6D28D9] shadow-sm border-[#E9D5FF]/50' : 'bg-slate-100 text-slate-400'
          }`}
        >
          {qaList.filter((q) => q.mastery === type).length}
        </span>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
        <div className="p-6 pb-4 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-[#2E1065] mb-1">模拟面试</h2>
            <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              当前岗位：<span className="px-2 py-0.5 rounded bg-[#F3E8FF] text-[#6D28D9]">{activeJob}</span>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>
        <div className="px-6 space-y-2">
          <TypeOption type="untested" label="未测试" colorClass="bg-slate-300" />
          <TypeOption type="red" label="生疏" colorClass="bg-rose-400" />
          <TypeOption type="yellow" label="模糊" colorClass="bg-amber-400" />
          <TypeOption type="green" label="熟练" colorClass="bg-emerald-400" />
        </div>
        {errorMsg && (
          <div className="px-6 mt-4 text-sm font-medium text-rose-500 bg-rose-50 p-2 rounded-lg mx-6 text-center">
            {errorMsg}
          </div>
        )}
        <div className="p-6 mt-2">
          <button onClick={handleStart} className="w-full py-3.5 rounded-xl font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] hover:-translate-y-0.5 transition-all flex justify-center items-center gap-2">
            <PlaySquare size={18} /> 开始抽查
          </button>
        </div>
      </div>
    </div>
  )
}

function MockSessionModal({
  cards,
  activeJob,
  onClose,
  onUpdateMastery,
}: {
  cards: Flashcard[]
  activeJob: string
  onClose: () => void
  onUpdateMastery: (cardId: number, mastery: string) => Promise<void>
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [revealState, setRevealState] = useState(0)
  const isFinished = currentIndex >= cards.length
  const currentCard = cards[currentIndex]

  const handleNext = async (mastery: string) => {
    await onUpdateMastery(currentCard.id, mastery)
    setRevealState(0)
    setCurrentIndex((prev) => prev + 1)
  }

  if (isFinished)
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
        <div className="bg-white rounded-[24px] shadow-2xl p-10 max-w-sm w-full text-center animate-in zoom-in-95 border border-gray-100">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} strokeWidth={2} />
          </div>
          <h2 className="text-2xl font-bold text-[#2E1065] mb-2">练习完成</h2>
          <p className="text-slate-500 text-sm mb-8">本次成功抽查了 {cards.length} 道题目。</p>
          <button onClick={onClose} className="w-full py-3.5 rounded-xl font-bold text-[#6D28D9] bg-[#F3E8FF] hover:bg-[#E9D5FF] transition-all">
            返回题库
          </button>
        </div>
      </div>
    )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
        <div className="flex justify-between items-center p-5 border-b border-gray-100/50 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold tracking-wider px-2 py-1 bg-[#6D28D9] text-white rounded flex items-center gap-1">
              <Target size={12} /> 模拟面试
            </span>
            <span className="text-[11px] font-bold px-2 py-1 bg-white border border-gray-200 text-slate-600 rounded">{activeJob}</span>
            <span className="text-sm font-semibold text-slate-500 ml-1">
              {currentIndex + 1} / {cards.length}
            </span>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#2E1065] leading-relaxed">{currentCard.question}</h2>
          </div>
          {revealState === 0 && (
            <div className="pt-4 border-t border-gray-100">
              <button
                onClick={() => setRevealState(1)}
                className="inline-flex items-center gap-2 text-slate-400 hover:text-[#6D28D9] text-sm font-semibold transition-colors group"
              >
                <div className="p-1.5 rounded-md bg-slate-100 group-hover:bg-[#F3E8FF] transition-colors">
                  <Lightbulb size={16} strokeWidth={2.5} />
                </div>
                展开提示框架
              </button>
            </div>
          )}
          {revealState >= 1 && (
            <div className="animate-in slide-in-from-bottom-4 fade-in duration-300">
              <div className="flex items-center gap-2 mb-3 text-amber-600 font-bold text-sm">
                <Lightbulb size={16} strokeWidth={2.5} /> 核心框架
              </div>
              <div className="bg-[#FFFEF5] border border-[#FDF6D6] rounded-2xl p-6 text-slate-700 whitespace-pre-wrap leading-relaxed text-sm">
                {currentCard.framework}
              </div>
              {revealState === 1 && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setRevealState(2)}
                    className="inline-flex items-center gap-1 text-slate-400 text-sm font-semibold hover:text-[#6D28D9] transition-colors"
                  >
                    显示完整参考 <ChevronRight size={16} strokeWidth={2.5} />
                  </button>
                </div>
              )}
            </div>
          )}
          {revealState === 2 && (
            <div className="animate-in slide-in-from-bottom-4 fade-in duration-500 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-4 text-emerald-600 font-bold text-sm">
                <CheckCircle2 size={16} strokeWidth={2.5} /> 话术参考
              </div>
              <div className="text-slate-600 whitespace-pre-wrap leading-relaxed text-[15px]">
                {currentCard.answer}
              </div>
            </div>
          )}
        </div>
        <div className="p-4 md:p-6 bg-white border-t border-gray-100 shrink-0 flex justify-center gap-3">
          <FeedbackButton
            icon={XCircle}
            title="生疏"
            color="text-rose-600"
            bgHover="hover:bg-[#FFF9F9]"
            borderHover="hover:border-rose-200"
            onClick={() => handleNext('red')}
          />
          <FeedbackButton
            icon={AlertCircle}
            title="模糊"
            color="text-amber-500"
            bgHover="hover:bg-[#FFFEF5]"
            borderHover="hover:border-amber-200"
            onClick={() => handleNext('yellow')}
          />
          <FeedbackButton
            icon={CheckCircle2}
            title="熟练"
            color="text-emerald-500"
            bgHover="hover:bg-[#F6FDF9]"
            borderHover="hover:border-emerald-200"
            onClick={() => handleNext('green')}
          />
        </div>
      </div>
    </div>
  )
}

function AddModal({
  onClose,
  onSave,
}: {
  onClose: () => void
  onSave: (data: { question: string; framework: string; answer: string; mastery: string }) => Promise<void>
}) {
  const [formData, setFormData] = useState({ question: '', framework: '', answer: '' })
  const [errorMsg, setErrorMsg] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.question || !formData.framework) {
      setErrorMsg('至少需要填写问题和框架！')
      return
    }
    setErrorMsg('')
    setIsSaving(true)
    try {
      await onSave({ ...formData, mastery: 'untested' })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
        <div className="flex justify-between items-center p-6 border-b border-gray-100/50">
          <h2 className="text-xl font-bold text-[#2E1065]">录入题目</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {errorMsg && (
          <div className="bg-rose-50 text-rose-600 px-6 py-3 text-sm font-medium border-b border-rose-100 flex items-center gap-2">
            <AlertCircle size={16} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              面试题目 <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#C084FC] focus:border-transparent outline-none transition-all resize-none font-medium placeholder-slate-400"
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              placeholder="例如：如何处理需求优先级冲突？"
            />
          </div>
          <div className="bg-[#FFFEF5] -mx-6 px-6 py-6 border-y border-[#FDF6D6]">
            <label className="flex items-center gap-2 text-sm font-semibold text-amber-700 mb-3">
              <Lightbulb size={16} strokeWidth={2.5} /> 框架 <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={4}
              className="w-full px-4 py-3.5 rounded-xl border border-[#FDE68A] focus:ring-2 focus:ring-amber-500 outline-none transition-all resize-none bg-white font-medium text-slate-800 placeholder-slate-400"
              value={formData.framework}
              onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
              placeholder="1. 提炼核心思路一...&#10;2. 提炼核心思路二..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">回答</label>
            <textarea
              rows={4}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#C084FC] focus:border-transparent outline-none transition-all resize-none font-medium placeholder-slate-400"
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              placeholder="完整的参考话术内容（可选补充）..."
            />
          </div>
        </form>
        <div className="p-5 border-t border-gray-100 bg-slate-50/50 flex justify-end gap-3 shrink-0">
          <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-xl font-semibold text-slate-500 hover:bg-[#F3E8FF] hover:text-[#6D28D9] transition-colors">
            取消
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isSaving}
            className="px-8 py-2.5 rounded-xl font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? '保存中...' : '保存卡片'}
          </button>
        </div>
      </div>
    </div>
  )
}

function AddJobModal({
  onClose,
  onSave,
}: {
  onClose: () => void
  onSave: (name: string) => Promise<void>
}) {
  const [jobName, setJobName] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (jobName.trim()) {
      setIsSaving(true)
      try {
        await onSave(jobName.trim())
      } finally {
        setIsSaving(false)
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#2E1065]">新建岗位</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            autoFocus
            className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#C084FC] focus:border-transparent outline-none transition-all mb-6 font-medium placeholder-slate-400"
            placeholder="例如：后端开发"
            value={jobName}
            onChange={(e) => setJobName(e.target.value)}
          />
          <button
            type="submit"
            disabled={isSaving}
            className="w-full py-3.5 rounded-xl font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] transition-all disabled:opacity-50"
          >
            {isSaving ? '创建中...' : '创建'}
          </button>
        </form>
      </div>
    </div>
  )
}

function EditJobModal({
  currentName,
  onClose,
  onSave,
}: {
  currentName: string
  onClose: () => void
  onSave: (oldName: string, newName: string) => Promise<string | null>
}) {
  const [jobName, setJobName] = useState(currentName)
  const [errorMsg, setErrorMsg] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = jobName.trim()
    if (!trimmed) {
      setErrorMsg('岗位名称不能为空！')
      return
    }
    setIsSaving(true)
    try {
      const error = await onSave(currentName, trimmed)
      if (error) {
        setErrorMsg(error)
      }
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
        <div className="flex justify-between items-center p-6 pb-4">
          <h2 className="text-xl font-bold text-[#2E1065]">重命名岗位</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mb-4 text-sm font-medium text-rose-500 bg-rose-50 p-2 rounded-lg text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="px-6 pb-6">
          <input
            type="text"
            autoFocus
            className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-gray-200 text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#C084FC] focus:border-transparent outline-none transition-all mb-6 font-medium placeholder-slate-400"
            placeholder="例如：后端开发"
            value={jobName}
            onChange={(e) => {
              setJobName(e.target.value)
              setErrorMsg('')
            }}
          />
          <button
            type="submit"
            disabled={isSaving}
            className="w-full py-3.5 rounded-xl font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] transition-all disabled:opacity-50"
          >
            {isSaving ? '保存中...' : '保存修改'}
          </button>
        </form>
      </div>
    </div>
  )
}

function ConfirmModal({
  title,
  message,
  onConfirm,
  onClose,
}: {
  title: string
  message: string
  onConfirm: () => Promise<void>
  onClose: () => void
}) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleConfirm = async () => {
    setIsDeleting(true)
    try {
      await onConfirm()
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100 p-6 text-center">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={32} strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-[#2E1065] mb-2">{title}</h2>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">{message}</p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
            取消
          </button>
          <button
            onClick={handleConfirm}
            disabled={isDeleting}
            className="flex-1 py-3 rounded-xl font-bold text-white bg-rose-500 hover:bg-rose-600 shadow-[0_4px_14px_rgba(244,63,94,0.25)] hover:-translate-y-0.5 transition-all disabled:opacity-50"
          >
            {isDeleting ? '删除中...' : '确认删除'}
          </button>
        </div>
      </div>
    </div>
  )
}

function FeedbackButton({
  icon: Icon,
  title,
  color,
  bgHover,
  borderHover,
  onClick,
}: {
  icon: any
  title: string
  color: string
  bgHover: string
  borderHover: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 max-w-[140px] flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white text-slate-500 transition-all duration-300 border border-gray-200 ${bgHover} ${borderHover} hover:${color} hover:shadow-sm group`}
    >
      <Icon size={18} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
      <span className="font-semibold text-sm">{title}</span>
    </button>
  )
}

function HelpPage({ onBack, onEnter }: { onBack: () => void; onEnter: () => void }) {
  return (
    <div className="min-h-screen bg-[#FCFBFE] p-6 md:p-12 font-sans text-slate-900 pb-24 relative selection:bg-[#E9D5FF]">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="flex items-center gap-2.5 cursor-pointer" title="返回首页">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#7C3AED] to-[#C084FC] flex items-center justify-center text-white shadow-sm hover:scale-105 transition-all">
              <Layers size={18} strokeWidth={2.5} />
            </div>
            <span className="text-[#5B21B6] font-bold text-xl tracking-tight">Memoria</span>
          </button>
        </header>

        <div className="bg-white rounded-[32px] shadow-sm border border-slate-200/60 p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-[#2E1065]">使用指南</h1>
          </div>

          <div className="space-y-10">
            <section>
              <h3 className="text-xl font-bold text-[#2E1065] mb-4">1. 核心理念</h3>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                Memoria 是一款为高效面试复习打造的「沉浸式闪卡」工具。我们抛弃了冗长枯燥的文档阅读，采用
                <strong>「题目优先 -&gt; 框架回忆 -&gt; 验证答案」</strong>
                的渐进式记忆流，帮助您真正内化知识点，在面试中做到对答如流。
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-[#2E1065] mb-4">2. 功能介绍</h3>
              <div className="grid gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-[#2E1065] mb-1">岗位题库隔离</div>
                  <div className="text-sm text-slate-600 leading-relaxed">
                    通过顶部的岗位 Tab，您可以为不同的面试方向（如产品经理、前端开发）建立彼此独立的题库，互不干扰。悬浮在岗位上可对其进行重命名或删除。
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-[#2E1065] mb-1">3D 沉浸式闪卡</div>
                  <div className="text-sm text-slate-600 leading-relaxed">
                    在题库页点击任意卡片，即可进入 3D 闪卡模式。先看正面题目进行自我思考，点击卡片后丝滑翻转至背面，查看结构化的核心框架与参考话术。
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-[#2E1065] mb-1">记忆状态标记</div>
                  <div className="text-sm text-slate-600 leading-relaxed">
                    每道题目都有对应的熟练度状态（默认未测试）。进入模拟面试后，根据您的回忆表现，将其标记为
                    <span className="font-semibold text-emerald-600"> 熟练 (绿)</span>、
                    <span className="font-semibold text-amber-500"> 模糊 (黄)</span> 或
                    <span className="font-semibold text-rose-500"> 生疏 (红)</span>。
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-[#2E1065] mb-4">3. 如何进行模拟面试？</h3>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                复习的最佳方式是「抽查检测」。点击题库页的
                <strong>「模拟面试」</strong>
                按钮，您可以自由勾选想要检测的题目状态（例如：只抽查「生疏」和「未测试」的题目）。系统会自动打乱顺序为您生成一场真实的面试测验。
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <button onClick={onBack} className="px-6 py-3 rounded-xl font-semibold text-slate-500 hover:bg-slate-50 hover:text-[#6D28D9] transition-colors w-full sm:w-auto">
              返回首页
            </button>
            <button onClick={onEnter} className="px-8 py-3 bg-[#6D28D9] text-white font-bold rounded-xl hover:bg-[#5B21B6] shadow-[0_4px_14px_rgba(109,40,217,0.25)] hover:-translate-y-0.5 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
              进入题库体验 <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
