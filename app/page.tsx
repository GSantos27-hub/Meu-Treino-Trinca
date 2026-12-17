 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, BarChart3, CalendarDays, Check, ChevronRight, CircleUserRound,
  ClipboardList, Dumbbell, Flame, Home, Menu, Plus, Search, Settings,
  ShieldCheck, Sparkles, Target, Trash2, X
} from "lucide-react";
import { getSupabase } from "@/lib/supabase";

type Exercise = {
  id: string; name: string; muscle: string; equipment: string;
  sets: number; reps: string; load: string; rest: string; notes: string;
};
type Day = { id: string; name: string; exercises: Exercise[] };
type Plan = { id: string; name: string; days: Day[] };

const starter: Plan = {
  id: "demo-plan", name: "Meu primeiro programa",
  days: [
    { id: "d1", name: "Segunda • Peito e tríceps", exercises: [
      { id: "e1", name: "Supino reto", muscle: "Peitoral", equipment: "Barra", sets: 3, reps: "10–12", load: "", rest: "90 s", notes: "" },
      { id: "e2", name: "Tríceps pulley", muscle: "Tríceps", equipment: "Polia", sets: 3, reps: "12", load: "", rest: "60 s", notes: "" }
    ]},
    { id: "d2", name: "Terça • Pernas", exercises: [
      { id: "e3", name: "Agachamento", muscle: "Quadríceps", equipment: "Barra", sets: 3, reps: "10", load: "", rest: "90 s", notes: "" }
    ]},
    { id: "d3", name: "Quarta • Costas e bíceps", exercises: [] },
    { id: "d4", name: "Quinta • Ombros e core", exercises: [] }
  ]
};

const makeId = () => Math.random().toString(36).slice(2, 10);

export default function HomePage() {
  const [tab, setTab] = useState("Visão geral");
  const [plan, setPlan] = useState<Plan>(starter);
  const [selectedDay, setSelectedDay] = useState("d1");
  const [query, setQuery] = useState("");
  const [muscle, setMuscle] = useState("Todos");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newMuscle, setNewMuscle] = useState("Peitoral");
  const [newEquipment, setNewEquipment] = useState("Halteres");
  const [newSets, setNewSets] = useState("3");
  const [newReps, setNewReps] = useState("10–12");
  const [newLoad, setNewLoad] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchBusy, setSearchBusy] = useState(false);
  const [apiMessage, setApiMessage] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [backendMode, setBackendMode] = useState<"demo" | "supabase">("demo");

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const saved = localStorage.getItem("meu-treino-plan");
    if (saved) { try { setPlan(JSON.parse(saved)); } catch {} }
    const done = localStorage.getItem("meu-treino-done");
    if (done) { try { setCompleted(JSON.parse(done)); } catch {} }
    const sb = getSupabase();
    if (sb) {
      setBackendMode("supabase");
      sb.auth.getSession().then(({ data }) => {
        if (data.session) { setSignedIn(true); setAccountEmail(data.session.user.email || ""); }
      });
      const { data: listener } = sb.auth.onAuthStateChange((_event, session) => {
        setSignedIn(!!session); setAccountEmail(session?.user.email || "");
      });
      return () => listener.subscription.unsubscribe();
    }
  }, []);

  useEffect(() => { localStorage.setItem("meu-treino-plan", JSON.stringify(plan)); }, [plan]);
  useEffect(() => { localStorage.setItem("meu-treino-done", JSON.stringify(completed)); }, [completed]);

  const allExercises = useMemo(() => plan.days.flatMap(d => d.exercises), [plan]);
  const day = plan.days.find(d => d.id === selectedDay) || plan.days[0];
  const count = allExercises.length;
  const progress = count ? Math.round((completed.filter(id => allExercises.some(e => e.id === id)).length / count) * 100) : 0;
  const visibleExercises = day?.exercises.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase()) &&
    (muscle === "Todos" || e.muscle === muscle)
  ) || [];

  async function searchMuscleWiki() {
    setSearchBusy(true); setApiMessage(""); setSearchResults([]);
    try {
      const response = await fetch(`/api/exercises?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível consultar a biblioteca.");
      setSearchResults(data.results || []);
      if (!(data.results || []).length) setApiMessage("Nenhum exercício encontrado. Tente outro termo.");
    } catch (e: any) {
      setApiMessage(e.message || "Falha na pesquisa.");
    } finally { setSearchBusy(false); }
  }

  useEffect(() => {
    if (tab === "Biblioteca") searchMuscleWiki();
  }, [tab]);

  useEffect(() => {
    if (!showAdd) return;
    setQuery("");
    setSearchBusy(true);
    fetch("/api/exercises?q=")
      .then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.error || "Falha ao carregar a biblioteca."); setSearchResults(data.results || []); })
      .catch(error => setApiMessage(error.message || "Falha ao carregar a biblioteca."))
      .finally(() => setSearchBusy(false));
  }, [showAdd]);

  function addExercise(name?: string) {
    const exerciseName = (name || newName).trim();
    if (!exerciseName || !day) return;
    const item: Exercise = {
      id: makeId(), name: exerciseName, muscle: newMuscle, equipment: newEquipment,
      sets: Math.max(1, Number(newSets) || 3), reps: newReps || "10–12",
      load: newLoad, rest: "60 s", notes: ""
    };
    setPlan(p => ({ ...p, days: p.days.map(d => d.id === selectedDay ? { ...d, exercises: [...d.exercises, item] } : d) }));
    setNewName(""); setShowAdd(false);
    setSearchResults([]);
  }

  function removeExercise(id: string) {
    setPlan(p => ({ ...p, days: p.days.map(d => ({ ...d, exercises: d.exercises.filter(e => e.id !== id) })) }));
    setCompleted(c => c.filter(x => x !== id));
  }

  async function auth(action: "signup" | "login") {
    const sb = getSupabase();
    if (!sb) { setAuthMessage("Modo demonstração: configure o Supabase para ativar contas multiusuário."); return; }
    const password = (document.getElementById("auth-password") as HTMLInputElement)?.value || "";
    if (!accountEmail || !password) { setAuthMessage("Informe e-mail e senha."); return; }
    const result = action === "signup"
      ? await sb.auth.signUp({ email: accountEmail, password })
      : await sb.auth.signInWithPassword({ email: accountEmail, password });
    setAuthMessage(result.error?.message || (action === "signup" ? "Cadastro enviado. Verifique seu e-mail." : "Login realizado."));
  }

  async function logout() {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
    setSignedIn(false); setAccountEmail("");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Dumbbell size={23}/></div><div><strong>MEU TREINO</strong><small>SUA EVOLUÇÃO</small></div></div>
        <div className="nav-label">MENU PRINCIPAL</div>
        {[
          ["Visão geral", Home], ["Meus treinos", ClipboardList],
          ["Biblioteca", Search], ["Evolução", BarChart3]
        ].map(([label, Icon]: any) => (
          <button key={label} className={`nav-item ${tab === label ? "active" : ""}`} onClick={() => setTab(label)}>
            <Icon size={18}/><span>{label}</span>
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="premium-card"><Sparkles size={18}/><strong>Meu Treino Premium</strong><p>Mais recursos para acompanhar sua evolução.</p><span>Em breve</span></div>
          <button className="nav-item" onClick={() => setTab("Configurações")}><Settings size={18}/>Configurações</button>
          <div className="user-chip"><div className="avatar"><CircleUserRound size={20}/></div><div><b>{signedIn ? accountEmail : "Visitante"}</b><small>{backendMode === "demo" ? "Modo demonstração" : signedIn ? "Conta conectada" : "Entre ou crie uma conta"}</small></div></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><Dumbbell size={20}/> MEU TREINO</div>
          <div className="breadcrumb">Meu espaço <ChevronRight size={14}/> {tab}</div>
          <div className="top-actions"><span className="mode-pill">{backendMode === "demo" ? "DEMO" : "CONECTADO"}</span><button className="icon-btn" onClick={() => setTab("Configurações")} aria-label="Configurações"><Settings size={18}/></button></div>
        </header>

        {tab === "Visão geral" && <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">SEU ESPAÇO DE TREINAMENTO</div><h1>Vamos evoluir?</h1><p>Organize seus exercícios e acompanhe cada conquista.</p></div><div className="welcome-icon"><Activity size={34}/></div></div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-icon mint"><CalendarDays/></div><div><small>DIAS PROGRAMADOS</small><strong>{plan.days.filter(d => d.exercises.length).length}</strong><span>com exercícios</span></div></div>
            <div className="stat-card"><div className="stat-icon blue"><Dumbbell/></div><div><small>EXERCÍCIOS</small><strong>{count}</strong><span>no seu programa</span></div></div>
            <div className="stat-card"><div className="stat-icon orange"><Flame/></div><div><small>PROGRESSO</small><strong>{progress}%</strong><span>concluído no total</span></div></div>
          </div>
          <div className="section-heading"><div><h2>Seu programa</h2><p>Selecione um dia para consultar e organizar os exercícios.</p></div><button className="primary-btn" onClick={() => setTab("Meus treinos")}><Plus size={17}/> Organizar treino</button></div>
          <div className="workout-layout">
            <div className="panel days-panel"><div className="panel-title">DIAS DO PROGRAMA</div>{plan.days.map(d => <button key={d.id} onClick={() => {setSelectedDay(d.id);setTab("Meus treinos");}} className="day-row"><div className="day-dot"/><div><b>{d.name}</b><small>{d.exercises.length} exercício(s)</small></div><ChevronRight size={17}/></button>)}</div>
            <div className="panel focus-panel"><div className="focus-top"><div><span className="eyebrow">DESTAQUE</span><h3>{plan.days[0]?.name || "Seu treino"}</h3></div><Target size={25}/></div><p>Seu programa é pessoal. Siga as orientações recebidas do seu profissional.</p><div className="progress-track"><i style={{width: `${progress}%`}}/></div><div className="progress-label"><span>Progresso registrado</span><b>{progress}%</b></div><button className="text-btn" onClick={() => setTab("Meus treinos")}>Ver meus exercícios <ChevronRight size={16}/></button></div>
          </div>
          <div className="notice"><ShieldCheck size={19}/><p><b>Treino sob sua orientação profissional.</b> O Meu Treino organiza e registra as atividades que você cadastrar. Ele não prescreve exercícios nem substitui avaliação profissional.</p></div>
        </div>}

        {tab === "Meus treinos" && <div className="content">
          <div className="page-title"><div><div className="eyebrow">PLANEJAMENTO</div><h1>Meus treinos</h1><p>Monte sua rotina com os exercícios indicados para você.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Adicionar exercício</button></div>
          <div className="day-tabs">{plan.days.map(d => <button key={d.id} className={selectedDay === d.id ? "selected" : ""} onClick={() => setSelectedDay(d.id)}>{d.name.split(" • ")[0]}</button>)}</div>
          <div className="selected-day-title"><div><h2>{day?.name}</h2><p>{day?.exercises.length || 0} exercício(s) programado(s)</p></div><button className="outline-btn" onClick={() => setShowAdd(true)}><Plus size={16}/> Adicionar</button></div>
          <div className="exercise-list">
            {visibleExercises.map((e, i) => <div className="exercise-row" key={e.id}><div className="exercise-number">{String(i+1).padStart(2,"0")}</div><div className="exercise-info"><b>{e.name}</b><small>{e.muscle} · {e.equipment}</small><div className="exercise-meta"><span>{e.sets} séries</span><span>{e.reps} reps</span><span>{e.load || "Carga a definir"}</span><span>Descanso {e.rest}</span></div></div><button className={`check-btn ${completed.includes(e.id) ? "done" : ""}`} onClick={() => setCompleted(c => c.includes(e.id) ? c.filter(x => x !== e.id) : [...c,e.id])} title="Marcar como concluído">{completed.includes(e.id) ? <Check/> : "✓"}</button><button className="delete-btn" onClick={() => removeExercise(e.id)} title="Excluir"><Trash2 size={16}/></button></div>)}
            {!visibleExercises.length && <div className="empty-state"><Dumbbell size={30}/><b>Nenhum exercício neste dia</b><span>Adicione um exercício indicado pelo seu profissional.</span><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={16}/> Adicionar exercício</button></div>}
          </div>
          <div className="notice"><ShieldCheck size={19}/><p>As cargas e repetições são registros do seu programa. Faça alterações na prescrição somente com orientação do profissional responsável.</p></div>
        </div>}

        {tab === "Biblioteca" && <div className="content">
          <div className="page-title"><div><div className="eyebrow">PESQUISA DE MOVIMENTOS</div><h1>Biblioteca de exercícios</h1><p>Pesquise na biblioteca gratuita do Meu Treino ou cadastre um exercício manualmente.</p></div></div>
          <div className="search-box"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && searchMuscleWiki()} placeholder="Ex.: supino, agachamento, rosca direta..."/><button onClick={searchMuscleWiki} disabled={searchBusy}>{searchBusy ? "Buscando..." : "Pesquisar"}</button></div>
          <div className="api-note"><Sparkles size={17}/><span>Biblioteca própria do Meu Treino: pesquisa gratuita, sem chave de API ou assinatura.</span></div>
          {apiMessage && <div className="inline-message">{apiMessage}</div>}
          {searchResults.length > 0 && <div className="result-list">{searchResults.map((r:any) => <div className="result-row" key={r.id}><div><b>{r.name || r.title || "Exercício"}</b><small>{r.muscle || 'Grupo muscular não informado'} · {r.equipment || 'Equipamento variável'}</small>{r.instructions && <small>{r.instructions}</small>}</div><button className="outline-btn" onClick={() => {setNewName(r.name || r.title || "");setShowAdd(true);}}>Adicionar</button></div>)}</div>}
          <div className="section-heading"><div><h2>Como usar a biblioteca</h2><p>Pesquise por nome, grupo muscular ou equipamento e adicione movimentos ao seu programa.</p></div></div>
          <div className="library-help"><div><Search/><b>Pesquise</b><span>Por nome, grupo muscular ou equipamento.</span></div><div><ClipboardList/><b>Confira</b><span>Veja os detalhes e a demonstração fornecida pela biblioteca.</span></div><div><Plus/><b>Adicione</b><span>Inclua o movimento no dia do seu programa.</span></div></div>
        </div>}

        {tab === "Evolução" && <div className="content"><div className="page-title"><div><div className="eyebrow">ACOMPANHAMENTO</div><h1>Minha evolução</h1><p>Consistência construída treino após treino.</p></div></div><div className="panel evolution-panel"><BarChart3 size={35}/><h2>Seu histórico começa aqui</h2><p>Marque os exercícios concluídos na área “Meus treinos”. Nas próximas versões, vamos incluir histórico de cargas, gráficos por exercício e relatórios.</p><div className="big-progress">{progress}%<small>dos exercícios do programa marcados</small></div></div></div>}

        {tab === "Configurações" && <div className="content"><div className="page-title"><div><div className="eyebrow">CONTA E PREFERÊNCIAS</div><h1>Configurações</h1><p>Gerencie seu acesso à plataforma.</p></div></div><div className="panel settings-panel"><h2>Conta do usuário</h2><p>{backendMode === "demo" ? "Você está utilizando a demonstração local. Configure o Supabase para habilitar contas individuais e sincronização na nuvem." : signedIn ? `Conectado como ${accountEmail}` : "Entre ou crie sua conta para sincronizar seus dados."}</p><label>E-mail<input className="field" type="email" value={accountEmail} onChange={e => setAccountEmail(e.target.value)} placeholder="seuemail@exemplo.com"/></label><label>Senha<input id="auth-password" className="field" type="password" placeholder="Mínimo de 6 caracteres"/></label><div className="button-row"><button className="primary-btn" onClick={() => auth("signup")}>Criar conta</button><button className="outline-btn" onClick={() => auth("login")}>Entrar</button>{signedIn && <button className="outline-btn" onClick={logout}>Sair</button>}</div>{authMessage && <div className="inline-message">{authMessage}</div>}<div className="notice"><ShieldCheck size={18}/><p>Não use este protótipo para armazenar informações médicas ou sensíveis. A versão de produção exigirá configuração de segurança, privacidade e políticas de dados.</p></div></div></div>}

      </section>

      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">SEU PROGRAMA</div><h2>Adicionar exercício</h2></div><button className="icon-btn" onClick={() => setShowAdd(false)}><X/></button></div><label>Pesquisar na biblioteca<input className="field" value={query} onChange={e => setQuery(e.target.value)} placeholder="Digite o nome, grupo muscular ou equipamento"/></label><div className="result-list" style={{maxHeight: "220px", overflowY: "auto", marginBottom: "16px"}}>{searchBusy ? <p>Carregando exercícios...</p> : searchResults.filter((r:any) => !query.trim() || [r.name, r.muscle, r.equipment].some((v:any) => (v || "").toLowerCase().includes(query.toLowerCase()))).map((r:any) => <div className="result-row" key={r.id}><div><b>{r.name}</b><small>{r.muscle} · {r.equipment}</small></div><button className="outline-btn" onClick={() => {setNewName(r.name);setNewMuscle(r.muscle);setNewEquipment(r.equipment);}}>Selecionar</button></div>)}</div><label>Exercício selecionado<input className="field" value={newName} readOnly placeholder="Selecione um exercício da lista acima"/></label><div className="form-grid"><label>Grupo muscular<select className="field" value={newMuscle} onChange={e => setNewMuscle(e.target.value)}>{["Peitoral","Costas","Ombros","Bíceps","Tríceps","Quadríceps","Posterior de coxa","Glúteos","Panturrilhas","Abdômen","Corpo inteiro"].map(x => <option key={x} value={x}>{x}</option>)}</select></label><label>Equipamento<select className="field" value={newEquipment} onChange={e => setNewEquipment(e.target.value)}>{["Peso corporal","Halteres","Barra","Máquina","Polia","Elástico","Kettlebell","Outro"].map(x => <option key={x} value={x}>{x}</option>)}</select></label><label>Séries<input className="field" type="number" min="1" value={newSets} onChange={e => setNewSets(e.target.value)}/></label><label>Repetições<input className="field" value={newReps} onChange={e => setNewReps(e.target.value)}/></label><label>Carga inicial<input className="field" value={newLoad} onChange={e => setNewLoad(e.target.value)} placeholder="Ex.: 20 kg"/></label></div><div className="modal-actions"><button className="outline-btn" onClick={() => setShowAdd(false)}>Cancelar</button><button className="primary-btn" onClick={() => addExercise()} disabled={!newName}>Adicionar ao treino</button></div></div></div>}

      <nav className="mobile-nav">{[["Visão geral",Home],["Meus treinos",ClipboardList],["Biblioteca",Search],["Evolução",BarChart3]].map(([label,Icon]:any)=><button key={label} className={tab===label?"active":""} onClick={()=>setTab(label)}><Icon size={19}/><span>{label}</span></button>)}</nav>
    </main>
  );
}
