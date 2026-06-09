import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  Sparkles, 
  Trophy, 
  Search, 
  ArrowRight, 
  HelpCircle, 
  Award, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Languages, 
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Flame,
  Check,
  Star,
  BookMarked,
  Info
} from 'lucide-react';

import {
  endingsData,
  regularVerbsData,
  placementExplanations,
  usageScenarios,
  irregularVerbsData,
  comparisonQuerríaData,
  comparisonFuturoData,
  comparisonPerfectoData,
  reflexiveVerbsData,
  gustarVerbsData,
  dialogueData,
  memoryShortcut
} from './grammarData';

import {
  gamesList,
  dialogueGameWords
} from './gamesData';

export default function App() {
  // Navigation: 'theory' or 'games'
  const [activeTab, setActiveTab] = useState<'theory' | 'games'>('theory');
  
  // Search for Theory lessons
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selected theory topic (null means show all or accordion)
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  
  // Interactive Verb Conjugator Playground State
  const [conjugatorVerb, setConjugatorVerb] = useState('hablar');
  const [customVerbType, setCustomVerbType] = useState<'ar' | 'er' | 'ir'>('ar');
  const [conjugatorCustomInput, setConjugatorCustomInput] = useState('');

  // Selected irregular verb for detail conjugation view
  const [selectedIrregular, setSelectedIrregular] = useState<string>('querer');

  // GAME PROGRESS STATE
  const [scores, setScores] = useState<{ [gameId: number]: number }>({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0
  });
  const [completedGames, setCompletedGames] = useState<number[]>([]);
  
  // Active Game Play States
  const [activeGameId, setActiveGameId] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [currentAnswersCorrect, setCurrentAnswersCorrect] = useState(0);
  
  // State specifically for Game 2 (Sentence Matcher)
  const [game2Matches, setGame2Matches] = useState<{ [leftId: string]: string }>({});
  const [game2SelectedLeft, setGame2SelectedLeft] = useState<string | null>(null);
  const [game2CorrectCount, setGame2CorrectCount] = useState(0);
  const [game2Finished, setGame2Finished] = useState(false);

  // State specifically for Game 6 (Dialogue Fill-in)
  const [game6State, setGame6State] = useState<{ [key: number]: string }>({
    0: '', 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: ''
  });
  const [game6Submitted, setGame6Submitted] = useState(false);
  const [game6Score, setGame6Score] = useState(0);

  // Audio simulation / Pronunciation speak
  const [pronunciationText, setPronunciationText] = useState<string | null>(null);
  const speakText = (text: string) => {
    setPronunciationText(text);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => setPronunciationText(null), 1500);
  };

  // Live Conjugation Playground logic
  const conjugatedPlayground = useMemo(() => {
    let base = conjugatorCustomInput.trim() || conjugatorVerb;
    let type: 'ar' | 'er' | 'ir' = 'ar';
    
    if (conjugatorCustomInput) {
      const lowered = conjugatorCustomInput.toLowerCase();
      if (lowered.endsWith('ar')) type = 'ar';
      else if (lowered.endsWith('er')) type = 'er';
      else if (lowered.endsWith('ir')) type = 'ir';
      else type = customVerbType;
    } else {
      if (conjugatorVerb === 'hablar') type = 'ar';
      if (conjugatorVerb === 'comer') type = 'er';
      if (conjugatorVerb === 'vivir') type = 'ir';
    }

    // Clean base for regular stem building
    // In Spanish condicional, regular verbs keep the entire infinitive as base!
    const fullInfinitive = base.toLowerCase();
    
    return endingsData.map(item => {
      const spelling = fullInfinitive + item.ending;
      return {
        pronoun: item.pronoun,
        ending: item.ending,
        spelling: spelling,
      };
    });
  }, [conjugatorVerb, conjugatorCustomInput, customVerbType]);

  // Selected irregular verb details
  const irregularConjugatedList = useMemo(() => {
    const verbItem = irregularVerbsData.find(v => v.infinitive === selectedIrregular);
    if (!verbItem) return [];
    return endingsData.map(item => {
      const stem = verbItem.stem;
      const combined = stem + item.ending;
      return {
        pronoun: item.pronoun,
        spelling: combined
      };
    });
  }, [selectedIrregular]);

  // Filter theory sections based on Search Term
  const lessons = [
    { id: 1, title: '1. Ինչպես է կազմվում Condicional Simple-ը', keywords: 'infinitive ending yo tu el carly' },
    { id: 2, title: '2. Օրինակներ կանոնավոր բայերով', keywords: 'hablar comer vivir armenian examples' },
    { id: 3, title: '3. Որտեղ է դրվում վերջավորությունը (Կարևոր)', keywords: 'comia comeria vivia viviría warning' },
    { id: 4, title: '4. Երբ ենք օգտագործում (6 Դեպք)', keywords: 'hypothetical si-clause polite request advice wish past' },
    { id: 5, title: '5. Անկանոն բայեր', keywords: 'irregular stems querer saber salir tener hacer' },
    { id: 6, title: '6. Ինչու է querría, ոչ թե quería', keywords: 'querria queria difference past imperfecto' },
    { id: 7, title: '7. Condicional Simple և Futuro Simple տարբերությունը', keywords: 'futuro simple futuro' },
    { id: 8, title: '8. Condicional Simple և Condicional Perfecto տարբերությունը', keywords: 'perfecto habria comprado' },
    { id: 9, title: '9. Վերադարձական բայերով Condicional Simple', keywords: 'reflexive levantarse me te se' },
    { id: 10, title: '10. Gustar-ի նման բայերով Condicional', keywords: 'gustar me gustaria me encantaria' },
    { id: 11, title: '11. Փոքրիկ դիալոգ Lucía և Carlos', keywords: 'dialogue lucia carlos travel' },
    { id: 12, title: 'Ամենակարճ հիշելու ձև', keywords: 'cheat sheet tips summary' }
  ];

  const filteredLessons = useMemo(() => {
    if (!searchTerm) return lessons;
    const term = searchTerm.toLowerCase();
    return lessons.filter(l => 
      l.title.toLowerCase().includes(term) || 
      l.keywords.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // GAME LOGIC HANDLERS
  const startGame = (gameId: number) => {
    setActiveGameId(gameId);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setCurrentAnswersCorrect(0);
    
    if (gameId === 2) {
      // Initialize Game 2 matches
      setGame2Matches({});
      setGame2SelectedLeft(null);
      setGame2CorrectCount(0);
      setGame2Finished(false);
    }
    
    if (gameId === 6) {
      // Initialize Game 6 dialogue parts with blank indices
      setGame6State({
        0: '', 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: ''
      });
      setGame6Submitted(false);
      setGame6Score(0);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(option);
  };

  const handleAnswerSubmit = () => {
    if (!selectedOption || isAnswerSubmitted || activeGameId === null) return;
    
    const activeGame = gamesList.find(g => g.id === activeGameId);
    if (!activeGame) return;
    
    const currentQuestion = activeGame.questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setCurrentAnswersCorrect(prev => prev + 1);
    }
    
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    const activeGame = gamesList.find(g => g.id === activeGameId);
    if (!activeGame || activeGameId === null) return;
    
    if (currentQuestionIndex + 1 < activeGame.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      // Game Over
      const finalScore = Math.round((currentAnswersCorrect / activeGame.questions.length) * 100);
      setScores(prev => ({ ...prev, [activeGameId]: Math.max(prev[activeGameId], finalScore) }));
      
      if (!completedGames.includes(activeGameId)) {
        setCompletedGames(prev => [...prev, activeGameId]);
      }
      setActiveGameId(null);
    }
  };

  // Game 2 logic (Si Matcher)
  const leftOptionsGame2 = [
    { id: 'l1', text: 'Si tuviera dinero', translation: 'Եթե փող ունենայի' },
    { id: 'l2', text: 'Si tuviera tiempo', translation: 'Եթե ժամանակ ունենայի' },
    { id: 'l3', text: 'Si viviera cerca del mar', translation: 'Եթե ծովի մոտ ապրեի' },
  ];

  const rightOptionsGame2 = [
    { id: 'r1', text: 'viajaría a España.', translation: 'կճանապարհորդեի Իսպանիա։', matchesWith: 'l1' },
    { id: 'r2', text: 'estudiaría más.', translation: 'ավելի շատ կսովորեի։', matchesWith: 'l2' },
    { id: 'r3', text: 'nadaría todos los días.', translation: 'ամեն օր կլողայի։', matchesWith: 'l3' },
  ];

  const handleGame2LeftSelect = (leftId: string) => {
    if (game2Finished) return;
    // Already matched items can't be chosen
    if (game2Matches[leftId]) return;
    setGame2SelectedLeft(leftId);
  };

  const handleGame2RightSelect = (rightId: string, matchesWith: string) => {
    if (!game2SelectedLeft || game2Finished) return;
    
    if (game2SelectedLeft === matchesWith) {
      // Correct Match!
      setGame2Matches(prev => ({ ...prev, [game2SelectedLeft]: rightId }));
      setGame2CorrectCount(prev => prev + 1);
      setGame2SelectedLeft(null);
      
      // Check if all matched
      if (Object.keys(game2Matches).length + 1 === leftOptionsGame2.length) {
        setGame2Finished(true);
        setScores(prev => ({ ...prev, 2: 100 }));
        if (!completedGames.includes(2)) {
          setCompletedGames(prev => [...prev, 2]);
        }
      }
    } else {
      // Incorrect Match
      alert('Սխալ միացում։ Փորձիր կապել իմաստով և կառուցվածքով համապատասխան տարբերակը։');
      setGame2SelectedLeft(null);
    }
  };

  // Game 6 logic (Dialogue fill-in index)
  const dialogueSlots = [
    { index: 0, question: 'Lucía: "Carlos, ¿qué _____ si tuvieras más tiempo libre?"', correct: 'harías', speaker: 'Lucía' },
    { index: 1, question: 'Carlos: "_____ más. También..."', correct: 'viajaría', speaker: 'Carlos' },
    { index: 2, question: 'Carlos: "...También _____ más libros. ¿Y tú?"', correct: 'leería', speaker: 'Carlos' },
    { index: 3, question: 'Lucía: "Yo _____ más español..."', correct: 'estudiaría', speaker: 'Lucía' },
    { index: 4, question: 'Lucía: "...և _____ Madrid."', correct: 'visitaría', speaker: 'Lucía' },
    { index: 5, question: 'Carlos: "¿_____ en España?"', correct: 'vivirías', speaker: 'Carlos' },
    { index: 6, question: 'Lucía: "Sí, _____ vivir cerca del mar."', correct: 'me encantaría', speaker: 'Lucía' },
    { index: 7, question: 'Carlos: "Yo también. Pero primero _____ mejor el idioma."', correct: 'aprenderíamos', speaker: 'Carlos' },
  ];

  const handleGame6Submit = () => {
    let correct = 0;
    dialogueSlots.forEach(slot => {
      if (game6State[slot.index].toLowerCase().trim() === slot.correct.toLowerCase().trim()) {
        correct++;
      }
    });

    const percent = Math.round((correct / dialogueSlots.length) * 100);
    setGame6Score(percent);
    setGame6Submitted(true);
    setScores(prev => ({ ...prev, 6: Math.max(prev[6], percent) }));
    if (percent === 100 && !completedGames.includes(6)) {
      setCompletedGames(prev => [...prev, 6]);
    }
  };

  // Quick diagnostic total score calculation
  const totalScoreAverage = useMemo(() => {
    const values = Object.values(scores) as number[];
    const total = values.reduce((sum: number, current: number) => sum + current, 0);
    return Math.round(total / 6);
  }, [scores]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans transition-colors duration-200">
      
      {/* 1. SLEEK INTERFACE DESIGN COGNITIVE HEADER */}
      <header className="bg-white border-b border-slate-200 shadow-sm relative overflow-hidden">
        {/* Subtle decorative blurring circles for modern depth */}
        <div className="absolute right-0 -top-12 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute left-12 -bottom-24 w-80 h-80 bg-slate-100 rounded-full blur-3xl opacity-40"></div>

        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-indigo-100 shadow-sm inline-block mb-3">
                Aprender Español 🇪🇸 🇦🇲
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 flex items-center justify-center md:justify-start gap-2">
                Condicional Simple <span className="text-indigo-600 font-normal">իսպաներենում</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-base max-w-2xl font-light leading-relaxed">
                Ուսումնասիրիր իսպաներենի պայմանական կամ հիպոթետիկ ժամանակաձևը, որը նման է հայերենում «կ-եի / կ-եիր / կ-եր» ձևերին։ Յուրացրու տեսությունը և փորձիր ուժերդ 6 ինտերակտիվ խաղերում։
              </p>
            </div>

            {/* 2. CORE STATS PANEL / PROGRESS TRACKER */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 min-w-[280px] shadow-xl relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/15 rounded-full blur-2xl"></div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3 flex items-center justify-between">
                <span>Իմ առաջընթացը</span>
                <Award className="w-4 h-4 text-indigo-400" />
              </h2>
              <div className="grid grid-cols-2 gap-3 text-center mb-3">
                <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/50">
                  <div className="text-xl md:text-2xl font-bold text-indigo-400 flex items-center justify-center gap-1">
                    <Trophy className="w-4.5 h-4.5 text-indigo-400" />
                    <span>{completedGames.length} / 6</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Ավարտված խաղեր</div>
                </div>
                <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/50">
                  <div className="text-xl md:text-2xl font-bold text-indigo-400 flex items-center justify-center gap-1">
                    <Flame className="w-4.5 h-4.5 text-indigo-400" />
                    <span>{totalScoreAverage}%</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Միջին գնահատական</div>
                </div>
              </div>

              {/* Little interactive progress bar */}
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-1.5">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-500 ease-out"
                  style={{ width: `${(completedGames.length / 6) * 100}%` }}
                ></div>
              </div>
              <div className="text-[10px] text-center text-slate-400 italic">
                {completedGames.length === 6 ? '🎉 Շնորհավորո՜ւմ ենք, Դուք վարպետ եք:' : 'Ավարտեք խաղերը 100% ստանալու համար'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation and interactive settings tab */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="flex bg-white p-1.5 rounded-xl shadow-sm border border-slate-200 max-w-md mx-auto md:mx-0">
          <button
            onClick={() => { setActiveTab('theory'); setActiveGameId(null); }}
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider transition-all ${
              activeTab === 'theory'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Տեսություն և Կանոններ</span>
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold text-xs uppercase tracking-wider transition-all ${
              activeTab === 'games'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Ինտերակտիվ Խաղեր</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${
              activeTab === 'games' ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-700'
            }`}>
              6
            </span>
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* TAB 1: THEORY AND RULES SCREEN */}
        {activeTab === 'theory' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Theory Sidebar & Quick Search */}
            <div className="lg:col-span-1 bg-white p-5 rounded-2xl shadow-sm border border-slate-200 h-fit">
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Փնտրել կանոններ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
                />
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              </div>

              <div className="space-y-1">
                <h3 className="text-[10px] uppercase font-bold text-slate-400 px-3 mb-2 tracking-wider">
                  Դասեր
                </h3>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between ${
                    selectedTopic === null 
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>📖 Բոլոր դասերը միասին</span>
                </button>
                
                {filteredLessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedTopic(lesson.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      selectedTopic === lesson.id
                        ? 'bg-indigo-50/70 text-indigo-700 font-semibold border-l-4 border-indigo-600 pl-2'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    {lesson.title}
                  </button>
                ))}
              </div>

              {/* Sidebar Quick Test Prompt */}
              <div className="mt-6 bg-slate-900 text-white p-5 rounded-2xl relative overflow-hidden shadow-md">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                <div className="text-indigo-400 mb-2">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <h4 className="text-xs font-bold mb-1">
                  Պատրա՞ստ ես փորձելու
                </h4>
                <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                  Դասերը կարդալուց հետո անցիր խաղերին՝ գիտելիքներդ ամրապնդելու համար։
                </p>
                <button 
                  onClick={() => setActiveTab('games')}
                  className="w-full py-2.5 px-3 bg-indigo-600 text-white rounded-lg text-xs font-semibold shadow-sm shadow-indigo-500/20 hover:bg-indigo-700 transition-colors"
                >
                  Խաղալ 6 Խաղերը
                </button>
              </div>
            </div>

            {/* Theory Main Reading Area */}
            <div className="lg:col-span-3 space-y-8">
              
              {/* TOPIC 1: INTRODUCTION AND ENDINGS */}
              {(selectedTopic === null || selectedTopic === 1) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 card">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
                    <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                      <BookMarked className="w-6 h-6" />
                    </span>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                        1. Ինչպես է կազմվում Condicional Simple-ը
                      </h2>
                      <p className="text-xs text-slate-400">
                        Վերջավորությունները բոլոր բայախմբերի (-ar, -er, -ir) համար նույնն են։
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-5">
                    Կանոնը շատ հեշտ է։ Վերցնում ենք բայի ամբողջական ձևը՝ <strong className="text-slate-800 font-mono text-indigo-600">infinitivo</strong>, և ավելացնում ենք համապատասխան վերջավորությունները։
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Վերջավորությունների աղյուսակ
                      </h4>
                      <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-[#FAF8F5] text-slate-700 font-bold border-b border-slate-200">
                            <tr>
                              <th className="p-3">Անձ (Pronoun)</th>
                              <th className="p-3">Վերջավորություն</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {endingsData.map((item, idx) => (
                              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="p-3 font-medium text-slate-700">{item.pronoun}</td>
                                <td className="p-3 font-mono text-indigo-600 font-semibold text-base">{item.ending}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-3 italic">
                        * Ուշադրություն դարձրեք, որ բոլոր դեմքերում «ի» տառի վրա կա շեշտ (tilde՝ <strong>í</strong>)։
                      </p>
                    </div>

                    {/* DYNAMIC CONJUGATOR PLAYGROUND */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 shadow-sm">
                      <h4 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>Ինտերակտիվ Խոնարհիչ Playground</span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mb-4">
                        Ընտրիր բայը կամ գրիր քո սեփական կանոնավոր բայը՝ տեսնելու համար, թե ինչպես է այն ակնթարթորեն խոնարհվում Condicional Simple-ում:
                      </p>

                      <div className="space-y-3 mb-4">
                        <div className="flex gap-2">
                          {['hablar', 'comer', 'vivir'].map(v => (
                            <button
                              key={v}
                              onClick={() => { setConjugatorVerb(v); setConjugatorCustomInput(''); }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all ${
                                conjugatorVerb === v && !conjugatorCustomInput
                                  ? 'bg-indigo-600 text-white shadow-sm'
                                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">
                            Մուտքագրիր այլ կանոնավոր բայ՝
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={conjugatorCustomInput}
                              onChange={(e) => setConjugatorCustomInput(e.target.value)}
                              placeholder="Օրինակ՝ cantar, beber..."
                              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 flex-1"
                            />
                            {conjugatorCustomInput && (
                              <select
                                value={customVerbType}
                                onChange={(e) => setCustomVerbType(e.target.value as any)}
                                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs"
                              >
                                <option value="ar">-ar</option>
                                <option value="er">-er</option>
                                <option value="ir">-ir</option>
                              </select>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5 font-mono shadow-sm">
                        <div className="text-center font-bold text-xs text-indigo-600 border-b border-slate-100 pb-1.5 mb-2 uppercase">
                          {conjugatorCustomInput.trim() || conjugatorVerb} (Condicional)
                        </div>
                        {conjugatedPlayground.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs text-slate-700 py-1">
                            <span className="text-slate-400 font-sans">{item.pronoun}:</span>
                            <span className="font-bold flex items-center">
                              {item.spelling.slice(0, -(item.ending.length))}
                              <span className="text-indigo-600 underline decoration-indigo-300 font-semibold">{item.ending}</span>
                              <button 
                                onClick={() => speakText(item.spelling)} 
                                className="ml-1.5 p-0.5 text-slate-400 hover:text-indigo-600 transition-colors"
                                title="Լսել արտասանությունը"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 2: REGULAR VERBS TABLES */}
              {(selectedTopic === null || selectedTopic === 2) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      2. Օրինակներ կանոնավոր բայերով
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ինչպես է խոնարհվում յուրաքանչյուր բայախումբ (խոսել, ուտել, ապրել)
                    </p>
                  </div>

                  <div className="space-y-6">
                    {regularVerbsData.map((vData, vIdx) => (
                      <div key={vIdx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 shadow-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2 mb-3">
                          <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
                            <span className="text-indigo-600 font-mono text-lg">{vData.verb}</span> 
                            <span className="text-xs text-slate-400 font-normal">({vData.translation})</span>
                          </h3>
                          <button 
                            onClick={() => speakText(`Como ejemplo: ${vData.exampleSentence.spanish}`)}
                            className="text-xs text-indigo-600 flex items-center gap-1 font-semibold hover:underline self-start sm:self-auto"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Արտասանել Օրինակը</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="grid grid-cols-1 divide-y divide-slate-100 bg-white p-3 rounded-xl border border-slate-200">
                            {vData.conjugations.map((conj, cIdx) => (
                              <div key={cIdx} className="flex justify-between items-center py-2.5 text-xs">
                                <span className="text-slate-400 font-medium">{conj.pronoun}</span>
                                <span className="font-mono font-bold text-slate-800">
                                  {conj.spanish}
                                  <button onClick={() => speakText(conj.spanish)} className="ml-1 text-slate-300 hover:text-indigo-600">
                                    <Volume2 className="w-3.5 h-3.5 inline" />
                                  </button>
                                </span>
                                <span className="text-slate-600 text-right">{conj.armenian}</span>
                              </div>
                            ))}
                          </div>

                          <div className="bg-indigo-50/50 p-4 rounded-xl border border-dashed border-indigo-200 flex flex-col justify-center">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                              Կիրառման Օրինակ՝
                            </h4>
                            <p className="font-mono text-slate-900 font-bold text-sm mb-1 leading-relaxed">
                              {vData.exampleSentence.spanish}
                            </p>
                            <p className="text-xs text-slate-500 leading-relaxed italic">
                              {vData.exampleSentence.armenian}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}


              {/* TOPIC 3: WHERE TO ADD THE ENDING & WARNINGS */}
              {(selectedTopic === null || selectedTopic === 3) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                      <span>3. Որտեղ է դրվում վերջավորությունը</span>
                      <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-wider border border-indigo-100">
                        ԿԱՐԵՎՈՐ 📝
                      </span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Condicional Simple vs Imperfecto տարբերությունը
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-4 bg-indigo-50/55 p-4 rounded-xl border-l-4 border-indigo-600">
                    {placementExplanations.correctRule}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                    {placementExplanations.examples.map((item, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                        <div className="text-xs font-bold text-slate-400 uppercase mb-2">{item.verb}</div>
                        <div className="flex justify-around items-center">
                          <div>
                            <div className="text-emerald-600 font-bold font-mono text-sm">✓ {item.correct}</div>
                            <div className="text-[10px] text-slate-400">Ճիշտ ձևը</div>
                          </div>
                          <div>
                            <div className="text-red-500 line-through font-mono text-sm font-semibold">✗ {item.incorrect}</div>
                            <div className="text-[10px] text-slate-400">Սխալ ձևը</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 bg-red-50/50 rounded-xl border border-red-200">
                    <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span>Ուշադրություն. Խուսափե՛ք շփոթմունքից</span>
                    </h4>
                    <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed">
                      {placementExplanations.distinctionNote}
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-red-100 font-mono text-xs">
                      <div className="bg-white p-3 rounded-lg border border-red-100/50 shadow-xs">
                        <div className="text-indigo-600 font-bold">comería</div>
                        <div className="text-slate-400 mt-0.5">կուտեի (Condicional)</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-red-100/50 shadow-xs">
                        <div className="text-red-500 font-semibold">comía</div>
                        <div className="text-slate-400 mt-0.5">ուտում էի (Imperfecto)</div>
                      </div>
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 4: WHEN WE USE CONDITIONAL - 6 CASES */}
              {(selectedTopic === null || selectedTopic === 4) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      4. Երբ ենք օգտագործում Condicional Simple
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ամենահաճախ հանդիպող 6 կիրառության դեպքերը՝ օրինակներով
                    </p>
                  </div>

                  <div className="space-y-6">
                    {usageScenarios.map((scenario, sIdx) => (
                      <div key={scenario.id} className="border border-slate-200 rounded-2xl p-5 hover:shadow-xs transition-shadow bg-slate-50">
                        <h3 className="text-sm font-bold text-slate-800 mb-1 border-b border-slate-200 pb-2">
                          {scenario.title}
                        </h3>
                        <p className="text-xs text-indigo-600 font-semibold mb-3">
                          {scenario.description}
                        </p>

                        <div className="space-y-3">
                          {scenario.examples.map((ex, eIdx) => (
                            <div key={eIdx} className="bg-white p-3.5 rounded-xl border border-slate-200 font-mono text-xs shadow-xs">
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-slate-900">{ex.spanish}</span>
                                <button onClick={() => speakText(ex.spanish)} className="text-slate-400 hover:text-indigo-600">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="text-slate-500 font-sans">{ex.armenian}</div>
                              {ex.note && (
                                <div className="text-[10px] text-indigo-700 bg-indigo-50/50 p-2 rounded-lg mt-2 font-sans italic border border-indigo-100/30">
                                  {ex.note}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {scenario.comparison && (
                          <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 flex flex-col gap-1 text-xs shadow-xs">
                            <span className="text-[11px] font-bold text-slate-400">Համեմատություն՝</span>
                            <div className="flex justify-between font-mono text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                              <div>{scenario.comparison.direct}</div>
                              <div className="font-bold text-indigo-600">{scenario.comparison.polite}</div>
                            </div>
                          </div>
                        )}

                        {scenario.note && (
                          <p className="text-[11px] text-indigo-600 bg-indigo-50/40 p-2.5 rounded-xl border border-indigo-100 mt-3 whitespace-pre-line italic">
                            {scenario.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}


              {/* TOPIC 5: IRREGULAR VERBS */}
              {(selectedTopic === null || selectedTopic === 5) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                        5. Անկանոն բայեր Condicional Simple-ում
                      </h2>
                      <p className="text-xs text-slate-400">
                        Նրանք ունեն հատուկ հիմքեր, բայց նույն վերջավորությունները
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-5">
                    Condicional Simple-ի անկանոն բայերը <strong className="text-slate-800 font-semibold">նույն հիմքերն ունեն, ինչ Futuro Simple-ում</strong>։ Վերջավորությունները բացարձակապես նույնն են՝ <code className="font-mono bg-slate-100 px-2 py-1 text-xs text-indigo-600 font-semibold rounded-md border border-slate-200/50">-ía, -ías, -ía, -íamos, -íais, -ían</code>։
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                    {/* The Full List Grid */}
                    <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#FAF8F5] text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="p-3">Մայր բայ (Infinitivo)</th>
                            <th className="p-3">Անկանոն հիմք</th>
                            <th className="p-3">Օրինակ (Yo)</th>
                            <th className="p-3">Հայերեն իմաստը</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {irregularVerbsData.map((item, idx) => (
                            <tr 
                              key={idx} 
                              onClick={() => setSelectedIrregular(item.infinitive)}
                              className={`hover:bg-indigo-50/40 cursor-pointer transition-colors ${
                                selectedIrregular === item.infinitive ? 'bg-indigo-50/75 font-medium' : ''
                              }`}
                            >
                              <td className="p-3 font-semibold text-slate-800">{item.infinitive}</td>
                              <td className="p-3 font-mono text-indigo-600 font-semibold">{item.stem}</td>
                              <td className="p-3 font-mono font-medium flex items-center gap-1 text-slate-700">
                                <span>{item.example}</span>
                                <button onClick={(e) => { e.stopPropagation(); speakText(item.example); }} className="text-slate-400 hover:text-indigo-600">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                              <td className="p-3 text-slate-500">{item.armenian}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* SELECT DETAILED CONJUGATION SHOWCASE */}
                    <div className="bg-indigo-50/30 p-5 rounded-2xl border border-indigo-100/50 shadow-xs">
                      <div className="flex items-center justify-between border-b border-indigo-100/30 pb-2.5 mb-3">
                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                          <Star className="w-4 h-4 text-indigo-600" />
                          <span>Անկանոն բայի ամբողջական խոնարհումը՝ <span className="text-indigo-600 uppercase font-mono">{selectedIrregular}</span></span>
                        </h4>
                        <span className="text-[10px] bg-white text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-full font-bold">
                          Սեղմիր ցանկացած տող վերևի աղյուսակից
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {irregularConjugatedList.map((item, idx) => (
                          <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                            <span className="text-[10px] text-slate-400 uppercase font-semibold">{item.pronoun}</span>
                            <span className="font-mono font-bold text-xs text-indigo-600 flex items-center justify-between mt-1.5">
                              <span>{item.spelling}</span>
                              <button onClick={() => speakText(item.spelling)} className="text-slate-300 hover:text-indigo-600">
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 6: QUERRÍA vs QUERÍA */}
              {(selectedTopic === null || selectedTopic === 6) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      6. Ինչու է querría, ոչ թե quería
                    </h2>
                    <p className="text-xs text-slate-400">
                      Շատ տարածված սխալ, որից պետք է խուսափել
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-5">
                    {comparisonQuerríaData.importantNote} Նրանք լիովին տարբեր երկու ժամանակաձևեր են.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-base font-bold text-slate-800">{comparisonQuerríaData.quería.title}</h4>
                        <span className="bg-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded font-mono">Imperfecto</span>
                      </div>
                      <div className="text-xs text-slate-500 font-semibold mb-3">
                        Նշանակում է՝ <span className="underline">{comparisonQuerríaData.quería.definition}</span> (անցյալ)
                      </div>
                      <div className="bg-white p-3 pb-3.5 rounded-xl border border-slate-200/60 text-xs shadow-xs">
                        <div className="font-mono font-bold text-slate-700 leading-relaxed">
                          {comparisonQuerríaData.quería.exampleSpanish}
                        </div>
                        <div className="text-slate-400 font-sans mt-1">
                          {comparisonQuerríaData.quería.exampleArmenian}
                        </div>
                      </div>
                    </div>

                    <div className="bg-indigo-50/40 p-5 rounded-2xl border border-indigo-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-base font-bold text-indigo-905">{comparisonQuerríaData.querría.title}</h4>
                        <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded font-mono">Condicional</span>
                      </div>
                      <div className="text-xs text-emerald-700 font-semibold mb-3">
                        Նշանակում է՝ <span className="underline">{comparisonQuerríaData.querría.definition}</span>
                      </div>
                      <div className="bg-white p-3 pb-3.5 rounded-xl border border-indigo-100 shadow-sm text-xs">
                        <div className="font-mono font-bold text-indigo-600 leading-relaxed flex justify-between items-center">
                          <span>{comparisonQuerríaData.querría.exampleSpanish}</span>
                          <button onClick={() => speakText(comparisonQuerríaData.querría.exampleSpanish)} className="text-slate-400 hover:text-indigo-600">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-slate-500 font-sans mt-1">
                          {comparisonQuerríaData.querría.exampleArmenian}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-2 shadow-xs">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Կարճ Համեմատություն՝</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {comparisonQuerríaData.comparison.map((item, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-lg border border-slate-100 flex items-center justify-between shadow-sm">
                          <code className="font-mono text-xs font-bold text-slate-800">{item.spanish}</code>
                          <span className="text-xs text-slate-500">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 7: CONDITIONAL VS FUTURO */}
              {(selectedTopic === null || selectedTopic === 7) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      7. Condicional Simple և Futuro Simple տարբերությունը
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ապագայի որոշակիություն vs Պայմանական հավանականություն
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 font-mono text-xs">
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-xs">
                      <div className="text-xs font-bold text-slate-400 uppercase mb-1">
                        {comparisonFuturoData.futuro.title}
                      </div>
                      <p className="text-slate-500 font-sans text-xs mb-3 leading-relaxed">
                        {comparisonFuturoData.futuro.desc}
                      </p>
                      <div className="bg-white p-3 rounded-lg border border-slate-200 flex justify-between items-center shadow-sm">
                        <span className="text-slate-800 font-bold">{comparisonFuturoData.futuro.spanish}</span>
                        <span className="font-sans text-slate-500">{comparisonFuturoData.futuro.armenian}</span>
                      </div>
                    </div>

                    <div className="bg-indigo-50/40 p-5 rounded-xl border border-indigo-100">
                      <div className="text-xs font-bold text-indigo-400 uppercase mb-1">
                        {comparisonFuturoData.condicional.title}
                      </div>
                      <p className="text-slate-600 font-sans text-xs mb-3 leading-relaxed">
                        {comparisonFuturoData.condicional.desc}
                      </p>
                      <div className="bg-white p-3 rounded-lg border border-indigo-200 flex justify-between items-center shadow-sm">
                        <span className="text-indigo-600 font-bold">{comparisonFuturoData.condicional.spanish}</span>
                        <span className="font-sans text-slate-500">{comparisonFuturoData.condicional.armenian}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                      Հավելյալ Օրինակներ՝
                    </span>
                    <div className="space-y-2">
                       {comparisonFuturoData.comparison.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 rounded border border-slate-100 font-mono">
                          <span className="text-indigo-600 font-bold">{item.spanish}</span>
                          <span className="font-sans text-slate-500">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 8: CONDITIONAL SIMPLE VS PERFECTO */}
              {(selectedTopic === null || selectedTopic === 8) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      8. Condicional Simple և Condicional Perfecto տարբերությունը
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ներկա/ապագա պայմաններ vs Անցյալում չիրականացած գործողություններ
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-mono text-xs">
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                      <div className="text-xs font-bold text-slate-400 uppercase mb-1">
                        {comparisonPerfectoData.simple.title}
                      </div>
                      <p className="text-slate-500 font-sans mb-3 text-xs leading-relaxed">
                        {comparisonPerfectoData.simple.desc}
                      </p>
                      <div className="bg-white p-3 rounded-lg border border-slate-200 flex justify-between items-center shadow-sm">
                        <span className="text-slate-800 font-bold">{comparisonPerfectoData.simple.exampleSpanish}</span>
                        <span className="font-sans text-slate-500">{comparisonPerfectoData.simple.exampleArmenian}</span>
                      </div>
                    </div>

                    <div className="bg-indigo-50/40 p-5 rounded-xl border border-indigo-100">
                      <div className="text-xs font-bold text-indigo-400 uppercase mb-1">
                        {comparisonPerfectoData.perfecto.title}
                      </div>
                      <p className="text-slate-600 font-sans mb-3 text-xs leading-relaxed">
                        {comparisonPerfectoData.perfecto.desc}
                      </p>
                      <div className="bg-white p-3 rounded-lg border border-indigo-200 flex justify-between items-center shadow-sm">
                        <span className="text-indigo-600 font-bold">{comparisonPerfectoData.perfecto.exampleSpanish}</span>
                        <span className="font-sans text-slate-500">{comparisonPerfectoData.perfecto.exampleArmenian}</span>
                      </div>
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 9: REFLEXIVE VERBS */}
              {(selectedTopic === null || selectedTopic === 9) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      9. Վերադարձական բայերով Condicional Simple
                    </h2>
                    <p className="text-xs text-slate-400">
                      Դերանվան ճիշտ տեղը բայի խոնարհումներում
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-5">
                    {reflexiveVerbsData.description} Դրանք տեղադրվում են բայից անմիջապես առաջ՝ <strong className="text-slate-800">me, te, se, nos, os, se</strong>:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <div className="md:col-span-3 overflow-hidden border border-slate-200 rounded-xl">
                      <div className="bg-slate-50 p-3 text-xs uppercase font-extrabold tracking-wider text-slate-700 border-b border-slate-200">
                        {reflexiveVerbsData.verb}
                      </div>
                      <table className="w-full text-left text-xs sm:text-sm">
                        <tbody>
                          {reflexiveVerbsData.conjugations.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 border-b border-slate-100 transition-colors">
                              <td className="p-3 font-medium text-slate-400">{item.pronoun}</td>
                              <td className="p-3 font-mono font-bold text-indigo-600">{item.spanish}</td>
                              <td className="p-3 text-slate-600">{item.armenian}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="md:col-span-2 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Օրինակներ նախադասություններով՝</h4>
                      {reflexiveVerbsData.examples.map((item, idx) => (
                        <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 font-mono text-xs">
                          <div className="font-bold text-slate-800">{item.spanish}</div>
                          <div className="font-sans text-slate-500 mt-1">{item.armenian}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}


              {/* TOPIC 10: VERBS LIKE GUSTAR */}
              {(selectedTopic === null || selectedTopic === 10) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-4">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                      10. Gustar-ի նման բայերով Condicional
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ցանկություններ, նախասիրություններ և հետաքրքրություններ
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-5">
                    {gustarVerbsData.description}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {gustarVerbsData.verbs.map((item, idx) => (
                      <div key={idx} className="bg-indigo-50/30 p-3.5 rounded-xl border border-indigo-100 text-center font-mono text-xs shadow-xs">
                        <div className="font-bold text-indigo-600 text-sm">{item.spanish}</div>
                        <div className="font-sans text-slate-500 mt-1 text-[11px]">{item.armenian}</div>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                    Կիրառման Օրինակներ Ցանկությունների Համար՝
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {gustarVerbsData.examples.map((item, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all">
                        <div className="flex justify-between items-center font-mono font-bold text-xs text-indigo-600 mb-1">
                          <span>{item.spanish}</span>
                          <button onClick={() => speakText(item.spanish)} className="text-slate-300 hover:text-indigo-600">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 whitespace-pre-line leading-relaxed">
                          {item.armenian}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}


              {/* TOPIC 11: TEXT DIALOGUE */}
              {(selectedTopic === null || selectedTopic === 11) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="border-b border-slate-100 pb-4 mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                        11. Փոքրիկ դիալոգ Condicional Simple-ով
                      </h2>
                      <p className="text-xs text-slate-400">
                        Իրական խոսակցական կիրառություն Lucía-ի և Carlos-ի միջև
                      </p>
                    </div>
                    <span className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                      <MessageSquare className="w-6 h-6" />
                    </span>
                  </div>

                  {/* Stunning conversational dialogue panels */}
                  <div className="max-w-3xl mx-auto space-y-4">
                    {dialogueData.lines.map((line, idx) => (
                      <div 
                        key={idx} 
                        className={`flex flex-col ${line.speaker === 'Lucía' ? 'items-start pl-2 sm:pl-6' : 'items-end pr-2 sm:pr-6'}`}
                      >
                        <div 
                          className={`max-w-xl rounded-2xl p-4 shadow-sm relative ${
                            line.speaker === 'Lucía' 
                              ? 'bg-indigo-50/55 text-slate-800 border border-indigo-100 rounded-tl-none' 
                              : 'bg-white text-slate-800 border border-slate-200 rounded-tr-none shadow-xs'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 border-b border-black/5 pb-1 mb-2">
                            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                              {line.speaker}
                            </span>
                            <button 
                              onClick={() => speakText(line.spanish)} 
                              className="text-slate-400 hover:text-indigo-600 hover:scale-110 transition-transform"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          <p className="font-mono text-xs sm:text-sm font-bold text-slate-900 leading-relaxed mb-1.5">
                            {line.spanish}
                          </p>
                          <p className="text-xs text-slate-500 font-sans italic leading-relaxed">
                            {line.armenian}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}


              {/* TOPIC 12: MEMORY CHEATSHEET SUMMARY */}
              {(selectedTopic === null || selectedTopic === 12) && (
                <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-indigo-600 bg-indigo-50/5">
                  <div className="border-b border-indigo-100 pb-4 mb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-indigo-700 flex items-center gap-1.5 tracking-tight">
                      <Sparkles className="w-6 h-6 text-indigo-500" />
                      <span>Ամենակարճ հիշելու ձևը</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Ամփոփ քարտեր ձեր գրպանում արագ կրկնելու համար
                    </p>
                  </div>

                  <div className="bg-indigo-600 text-white p-4 rounded-xl text-center font-bold text-sm sm:text-base mb-6 shadow-sm font-mono tracking-wider">
                    {memoryShortcut.pattern}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 block">
                        Հիմնական Բայերը և Իմաստները՝
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {memoryShortcut.shortExamples.map((item, idx) => (
                          <div key={idx} className="bg-white px-3 py-2.5 rounded-lg border border-slate-200 flex flex-col font-mono text-xs shadow-xs">
                            <span className="font-bold text-indigo-600">{item.spanish}</span>
                            <span className="font-sans text-[11px] text-slate-500 mt-0.5">{item.armenian}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 block">
                        Ե՞րբ է օգտագործվում Condicional Simple-ը՝
                      </h4>
                      <ul className="space-y-2">
                        {memoryShortcut.usagesList.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                            <span>{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              )}

            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE GAMES SCREEN */}
        {activeTab === 'games' && (
          <div className="space-y-8">
            
            {/* If no game is actively loaded, display the Games Select List */}
            {activeGameId === null ? (
              <div className="space-y-6">
                
                {/* Visual Encouragement */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <Gamepad2 className="w-8 h-8" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 mt-0.5">
                        Ինտերակտիվ վարժություններ և 6 Խաղեր
                      </h3>
                      <p className="text-xs text-slate-500">
                        Լրացրեք տեսական գիտելիքները գործնականով: Հավաքեք սիմվոլիկ միավորներ յուրաքանչյուր խաղից:
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    Յուրաքանչյուր խաղ առաջարկում է <span className="text-indigo-600 font-bold">Armenian-Spanish</span> բացատրություններ:
                  </div>
                </div>
 
                {/* 6 Games Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gamesList.map((game) => {
                    const progress = scores[game.id] || 0;
                    const isCompleted = completedGames.includes(game.id);
 
                    return (
                      <div 
                        key={game.id} 
                        className={`bg-white rounded-2xl border p-5 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-slate-300 transition-all group ${
                          isCompleted ? 'border-emerald-200' : 'border-slate-200'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md tracking-wider">
                              Խաղ {game.id}
                            </span>
                            {isCompleted ? (
                              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Անցած է ({progress}%)</span>
                              </span>
                            ) : progress > 0 ? (
                              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                                Փորձած ({progress}%)
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400 italic">Չխաղացած</span>
                            )}
                          </div>
 
                          <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors mb-1.5">
                            {game.title}
                          </h3>
                          <p className="text-xs text-slate-500 mb-2 font-medium">
                            {game.description}
                          </p>
                          <p className="text-[11px] text-slate-400 italic leading-relaxed">
                            {game.instructionArmenian}
                          </p>
                        </div>
 
                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <div className="w-1/2 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-300 ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          
                          <button
                            onClick={() => startGame(game.id)}
                            className="bg-slate-800 text-white text-xs font-bold py-1.5 px-3.5 rounded-lg group-hover:bg-indigo-600 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span>Սկսել խաղալ</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
 
                {/* Cheat Sheet Back Link */}
                <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-950 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base font-bold mb-1 flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-indigo-400" />
                      <span>Դեռ դժվարանո՞ւմ եք կառուցել վերջավորությունները</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Անցեք Տեսության էջին և կիրառեք <strong>Ինտերակտիվ Խոնարհիչ Playground-ը</strong>։ Այն կօգնի ձեզ յուրացնել ցանկացած բայ։
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('theory')}
                    className="bg-white/10 hover:bg-white/20 text-white rounded-xl py-2 px-4 text-xs font-bold transition-all border border-white/10 cursor-pointer"
                  >
                    Անցնել Տեսությանը
                  </button>
                </div>
 
              </div>
            ) : (
              
              /* GAME CONSOLE (when a game is active) */
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider block mb-1">
                      ԽԱՂ {activeGameId} / 6
                    </span>
                    <h2 className="text-lg md:text-xl font-bold text-slate-800">
                      {gamesList.find(g => g.id === activeGameId)?.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveGameId(null)}
                    className="text-xs text-slate-500 hover:text-red-500 font-bold bg-slate-50 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                  >
                    Վերադառնալ ցանկին
                  </button>
                </div>
 
                {/* GAME 2 CUSTOM INTERACTIVE BOARD: SENTENCE CONNECTOR */}
                {activeGameId === 2 && (
                  <div className="space-y-6">
                    <p className="text-xs bg-indigo-50/50 border border-indigo-100 p-3 rounded-lg text-indigo-700 font-sans">
                      <strong>Կանոն՝</strong> {gamesList.find(g => g.id === 2)?.instructionArmenian}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      {/* Left Block */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                          Si պայմանական մաս (Կախված)
                        </h4>
                        {leftOptionsGame2.map((left) => {
                          const isMatched = !!game2Matches[left.id];
                          const isSelected = game2SelectedLeft === left.id;

                          return (
                            <button
                              key={left.id}
                              onClick={() => handleGame2LeftSelect(left.id)}
                              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                                isMatched 
                                  ? 'border-emerald-200 bg-emerald-50/50 opacity-70 cursor-not-allowed'
                                  : isSelected
                                  ? 'border-indigo-600 bg-indigo-50/40 scale-102 shadow-xs'
                                  : 'border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50'
                              }`}
                              disabled={isMatched}
                            >
                              <span className="font-mono text-sm font-bold text-slate-800">
                                {left.text}
                              </span>
                              <span className="text-[11px] text-slate-500 font-sans mt-1">
                                ({left.translation})
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Right Block */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-black uppercase tracking-wider text-indigo-600">
                          Condicional Simple պատասխան
                        </h4>
                        {rightOptionsGame2.map((right) => {
                          const matchedLeftId = Object.keys(game2Matches).find(key => game2Matches[key] === right.id);
                          const isMatched = !!matchedLeftId;

                          return (
                            <button
                              key={right.id}
                              onClick={() => handleGame2RightSelect(right.id, right.matchesWith)}
                              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex flex-col justify-between ${
                                isMatched
                                  ? 'border-emerald-200 bg-emerald-50 text-slate-800 cursor-not-allowed'
                                  : game2SelectedLeft
                                  ? 'border-indigo-100 bg-white hover:border-indigo-600 hover:bg-indigo-50/25'
                                  : 'border-slate-100 bg-slate-50/50 opacity-50 cursor-not-allowed'
                              }`}
                              disabled={isMatched || !game2SelectedLeft}
                            >
                              <span className="font-mono text-sm font-black text-indigo-600">
                                ... {right.text}
                              </span>
                              <span className="text-[11px] text-slate-600 font-sans mt-0.5">
                                ({right.translation})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {game2Finished && (
                      <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-xl text-center space-y-3">
                        <div className="text-emerald-500 font-bold flex justify-center text-4xl leading-none">✓</div>
                        <h3 className="text-sm font-bold text-emerald-800">Գերազանց է: Դուք ճիշտ միացրեցիք բոլոր տարբերակները:</h3>
                        <p className="text-xs text-slate-600 max-w-md mx-auto">
                          Si + Imperfecto de Subjuntivo (tuviera / viviera) միշտ պահանջում է Condicional Simple (viajaría / estudiaría / nadaría) գլխավոր նախադասության մեջ։
                        </p>
                        <button
                          onClick={() => setActiveGameId(null)}
                          className="px-5 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-900 transition-colors"
                        >
                          Խաղերի ցուցակ
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* GAME 6 CUSTOM INTERACTIVE DIALOGUE FILL-IN */}
                {activeGameId === 6 && (
                  <div className="space-y-6">
                    <p className="text-xs bg-indigo-50/50 border border-indigo-100 p-3.5 rounded-xl text-indigo-700 font-sans shadow-xs">
                      <strong>Ինստրուկցիա՝</strong> {gamesList.find(g => g.id === 6)?.instructionArmenian}
                    </p>

                    <div className="space-y-4">
                      {dialogueSlots.map((slot) => {
                        return (
                          <div key={slot.index} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black text-slate-400 uppercase">
                                Bubble {slot.index + 1} ({slot.speaker})
                              </span>
                              <span className="text-[10px] text-slate-500 italic">
                                ({dialogueData.lines[slot.index]?.armenian})
                              </span>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs sm:text-sm">
                              <div className="text-slate-800 leading-relaxed font-semibold">
                                {slot.question.split('_____')[0]}
                                <select
                                  value={game6State[slot.index]}
                                  onChange={(e) => setGame6State(prev => ({ ...prev, [slot.index]: e.target.value }))}
                                  disabled={game6Submitted}
                                  className={`mx-1.5 px-3 py-1.5 border rounded-lg text-xs font-extrabold focus:outline-none ${
                                    game6Submitted
                                      ? game6State[slot.index].toLowerCase() === slot.correct.toLowerCase()
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-700 animate-pulse'
                                        : 'bg-red-50 border-red-400 text-red-700 font-mono line-through'
                                      : 'bg-white border-indigo-600 text-indigo-700'
                                  }`}
                                >
                                  <option value="">-- Ընտրիր բայը --</option>
                                  {dialogueGameWords.map(dv => (
                                    <option key={dv.word} value={dv.word}>{dv.word}</option>
                                  ))}
                                </select>
                                {slot.question.split('_____')[1]}
                              </div>
                              
                              {game6Submitted && (
                                <div className="text-xs font-bold flex items-center gap-1 shrink-0 bg-white px-2.5 py-1 rounded-md border border-slate-100 shadow-xs animate-fade-in">
                                  {game6State[slot.index].toLowerCase() === slot.correct.toLowerCase() ? (
                                    <span className="text-emerald-600 flex items-center gap-1">✓ Ճիշտ է</span>
                                  ) : (
                                    <span className="text-red-500">✗ {slot.correct} (կլիներ)</span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {!game6Submitted ? (
                      <div className="pt-4 text-center">
                        <button
                          onClick={handleGame6Submit}
                          className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                          Ստուգել պատասխանները
                        </button>
                      </div>
                    ) : (
                      <div className="bg-indigo-50/55 p-5 rounded-2xl border border-indigo-100 text-center space-y-3 mt-4">
                        <div className="font-bold text-indigo-600 text-xl">
                          Արդյունքը՝ {game6Score}% ճիշտ
                        </div>
                        <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                          Դուք վերականգնեցիք իսպաներեն հիպոթետիկ երկխոսությունը։ Կարող եք կրկին փորձել կամ վերադառնալ այլ խաղերի։
                        </p>
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => { setGame6Submitted(false); setGame6State({ 0: '', 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '' }); }}
                            className="bg-white border border-slate-300 text-slate-700 font-semibold px-4 py-2.5 rounded-lg text-xs hover:bg-slate-50 cursor-pointer"
                          >
                            Կրկնել խաղը
                          </button>
                          <button
                            onClick={() => setActiveGameId(null)}
                            className="bg-indigo-600 text-white font-bold px-4 py-2.5 rounded-lg text-xs hover:bg-indigo-700 cursor-pointer"
                          >
                            Խաղերի ցուցակ
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* GENERAL MULTIPLE CHOICE CHANNELS (GAMES 1, 3, 4, 5) */}
                {activeGameId !== 2 && activeGameId !== 6 && (
                  <div className="space-y-6">
                    {(() => {
                      const activeGame = gamesList.find(g => g.id === activeGameId);
                      if (!activeGame) return null;
                      
                      const currentQuestion = activeGame.questions[currentQuestionIndex];
                      if (!currentQuestion) return null;

                      return (
                        <div className="space-y-6">
                          
                          {/* Progress indicators inside the specific game */}
                          <div className="flex justify-between items-center text-xs text-slate-400">
                            <span>Հարց {currentQuestionIndex + 1} / {activeGame.questions.length}</span>
                            <span>Ճիշտ են՝ {currentAnswersCorrect} </span>
                          </div>

                          {/* Progress slide indicator */}
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-full transition-all duration-300"
                              style={{ width: `${((currentQuestionIndex + 1) / activeGame.questions.length) * 100}%` }}
                            ></div>
                          </div>

                          {/* Prompt Section */}
                          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                            {currentQuestion.contextSentence && (
                              <div className="text-xs text-indigo-600 font-sans font-bold uppercase tracking-wider mb-2">
                                Իրավիճակ՝ {currentQuestion.contextSentence}
                              </div>
                            )}
                            <div className="font-bold text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-wrap">
                              {currentQuestion.questionTextArmenian}
                            </div>
                          </div>

                          {/* Interactive Choices Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            {currentQuestion.options.map((option, oIdx) => {
                              const isSelected = selectedOption === option;
                              const isCorrect = option === currentQuestion.correctAnswer;
                              
                              let btnClass = 'border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-slate-800';
                              
                              if (isAnswerSubmitted) {
                                  if (isCorrect) {
                                    btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                                  } else if (isSelected) {
                                    btnClass = 'border-red-400 bg-red-50 text-red-800 line-through';
                                  } else {
                                    btnClass = 'border-slate-100 bg-white opacity-60';
                                  }
                              } else if (isSelected) {
                                btnClass = 'border-indigo-600 bg-indigo-50/30 text-indigo-700 font-bold scale-101';
                              }

                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => handleOptionSelect(option)}
                                  className={`p-4 rounded-xl border-2 text-left text-xs sm:text-sm cursor-pointer transition-all font-mono ${btnClass}`}
                                  disabled={isAnswerSubmitted}
                                >
                                  <div className="flex items-center justify-between">
                                    <span>{option}</span>
                                    {isAnswerSubmitted && isCorrect && (
                                      <span className="text-emerald-600 font-sans text-xs font-semibold">✓ Ճիշտ է</span>
                                    )}
                                    {isAnswerSubmitted && isSelected && !isCorrect && (
                                      <span className="text-red-600 font-sans text-xs">✗ Սխալ</span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          {/* Submit / Next navigation row */}
                          <div className="flex justify-end pt-4 border-t border-slate-100">
                            {!isAnswerSubmitted ? (
                              <button
                                onClick={handleAnswerSubmit}
                                className={`px-6 py-2.5 text-xs font-bold rounded-lg transition-all ${
                                  selectedOption
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm cursor-pointer'
                                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                  }`}
                                  disabled={!selectedOption}
                                >
                                  Ստուգել պատասխանը
                                </button>
                              ) : (
                                <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4">
                                  {/* Interactive feedback and translation explanations */}
                                  <div className="text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200/50 text-slate-600 leading-relaxed font-sans flex-1">
                                    <strong>Բացատրություն՝</strong> {currentQuestion.explanation}
                                  </div>
                                  <button
                                    onClick={handleNextQuestion}
                                    className="px-6 py-2.5 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-950 shrink-0 self-end transition-all flex items-center gap-1 cursor-pointer"
                                  >
                                    <span>
                                      {currentQuestionIndex + 1 === activeGame.questions.length ? 'Ավարտել խաղը' : 'Հաջորդ հարցը'}
                                    </span>
                                    <ArrowRight className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>

                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-[#94A3B8] border-t border-slate-800 py-10 mt-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <div className="flex justify-center items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F8FAFC]">
              Condicional Simple իսպաներենում
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
            Այս հավելվածը մշակված է հատուկ հայախոսների համար՝ իսպաներենի քերականությունը մատչելի, պարզ և 6 ինտերակտիվ խաղերի միջոցով սովորելու համար։
          </p>
          <div className="text-[11px] text-slate-500 pt-3 border-t border-slate-800">
            © 2026 Spanish & Armenian Interactive Study App. Բոլոր իրավունքները պաշտպանված են:
          </div>
        </div>
      </footer>

    </div>
  );
}
