"use client";

import { useState, useRef, useEffect } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────

function useTheme() {
  const [dark, setDark] = useState(false);
  const t = {
    bg: dark ? "#0F1117" : "#F4F6F9",
    surface: dark ? "#1A1D27" : "#FFFFFF",
    surfaceAlt: dark ? "#22263A" : "#F7F9FC",
    border: dark ? "#2A2F45" : "#E8ECF0",
    borderLight: dark ? "#1E2235" : "#F0F3F7",
    text: dark ? "#E8EAF0" : "#1a1a1a",
    textSub: dark ? "#7A7F9A" : "#888",
    textMuted: dark ? "#4A4F6A" : "#aaa",
    accent: "#185FA5",
    accentBg: dark ? "#0C2240" : "#E6F1FB",
    accentText: dark ? "#5EB0FF" : "#0C447C",
    green: dark ? "#0D3028" : "#E1F5EE",
    greenText: dark ? "#3DD9A0" : "#085041",
    amber: dark ? "#332200" : "#FAEEDA",
    amberText: dark ? "#FFC555" : "#633806",
    red: dark ? "#2D0F0F" : "#FCEBEB",
    redText: dark ? "#FF7070" : "#A32D2D",
    shadow: dark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.08)",
    inputBg: dark ? "#22263A" : "#fff",
    sidebarBg: dark ? "#131620" : "#fff",
  };
  return { dark, t, _setDark: setDark };
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function getInitials(name) {
  const parts = (name || "").trim().split(" ").filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AV_COLORS = [
  ["#0D3028","#3DD9A0"],["#0C2240","#5EB0FF"],["#332200","#FFC555"],
  ["#1E1044","#A090FF"],["#2D1008","#FF9070"],["#1A1030","#C080FF"],
  ["#002820","#00E5A0"],["#200A00","#FF8050"],
];
function avColor(id) { return AV_COLORS[Math.abs(Number(id) || 0) % AV_COLORS.length]; }

function mask(str, keep = 4) {
  if (!str) return "—";
  return "•".repeat(Math.max(0, str.length - keep)) + str.slice(-keep);
}

// ─── BASE UI ─────────────────────────────────────────────────────────────────

function Av({ name, empId, size = 28 }) {
  const [bg, color] = avColor(empId);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.36, fontWeight: 700, flexShrink: 0, fontFamily: "monospace" }}>
      {getInitials(name)}
    </div>
  );
}

function Badge({ label, color = "green", t }) {
  const map = { green:[t.green,t.greenText], amber:[t.amber,t.amberText], red:[t.red,t.redText], blue:[t.accentBg,t.accentText], gray:[t.surfaceAlt,t.textSub] };
  const [bg,clr] = map[color]||map.green;
  return <span style={{ padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:600, whiteSpace:"nowrap", background:bg, color:clr }}>{label}</span>;
}

function Btn({ children, variant="default", onClick, style={}, small, t, disabled }) {
  const [hov,setHov] = useState(false);
  const base = { display:"inline-flex", alignItems:"center", gap:5, padding: small?"4px 9px":"7px 14px", borderRadius:8, fontSize: small?11:12.5, cursor: disabled?"not-allowed":"pointer", border:"1px solid", fontFamily:"inherit", fontWeight:500, transition:"all 0.15s", lineHeight:1, opacity: disabled?0.5:1 };
  const V = { default:{background:hov?t.surfaceAlt:t.surface,borderColor:t.border,color:t.text}, blue:{background:hov?"#0C447C":"#185FA5",borderColor:"#185FA5",color:"#fff"}, green:{background:hov?"#0a4033":t.green,borderColor:t.greenText+"55",color:t.greenText}, red:{background:hov?"#3d1010":t.red,borderColor:t.redText+"55",color:t.redText}, amber:{background:hov?"#44300a":t.amber,borderColor:t.amberText+"55",color:t.amberText} };
  return <button onClick={onClick} disabled={disabled} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{...base,...V[variant],...style}}>{children}</button>;
}

function Inp({ label, value, onChange, placeholder, type="text", t, required, mono }) {
  return (
    <div>
      {label && <div style={{ fontSize:11.5, color:t.textSub, marginBottom:5, fontWeight:600 }}>{label}{required&&<span style={{color:t.redText}}> *</span>}</div>}
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", padding:"8px 11px", border:`1px solid ${t.border}`, borderRadius:8, background:t.inputBg, color:t.text, fontSize:13, fontFamily: mono?"monospace":"inherit", outline:"none", boxSizing:"border-box" }} />
    </div>
  );
}

function Sel({ label, value, onChange, options, t }) {
  return (
    <div>
      {label && <div style={{ fontSize:11.5, color:t.textSub, marginBottom:5, fontWeight:600 }}>{label}</div>}
      <select value={value} onChange={e=>onChange(e.target.value)}
        style={{ width:"100%", padding:"8px 11px", border:`1px solid ${t.border}`, borderRadius:8, background:t.inputBg, color:t.text, fontSize:13, fontFamily:"inherit", outline:"none" }}>
        {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Modal({ title, children, onClose, t, wide }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:t.surface, borderRadius:14, padding:"22px 24px", width:"100%", maxWidth: wide?600:440, boxShadow:"0 8px 40px rgba(0,0,0,0.3)", border:`1px solid ${t.border}` }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
          <span style={{ fontSize:15, fontWeight:700, color:t.text }}>{title}</span>
          <button onClick={onClose} style={{ background:"none", border:"none", color:t.textSub, cursor:"pointer", fontSize:18, lineHeight:1 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Card({ children, style={}, t }) {
  return <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:12, padding:"16px 18px", marginBottom:14, boxShadow:t.shadow, ...style }}>{children}</div>;
}

function CH({ title, right, badge, t }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <span style={{ fontSize:13.5, fontWeight:600, color:t.text }}>{title}</span>
        {badge && <Badge {...badge} t={t} />}
      </div>
      {right}
    </div>
  );
}

function TH({ cols, t }) {
  return (
    <thead><tr>
      {cols.map((c,i)=>(
        <th key={i} style={{ textAlign:"left", padding:"8px 10px", fontWeight:600, fontSize:10.5, color:t.textMuted, borderBottom:`1px solid ${t.border}`, textTransform:"uppercase", letterSpacing:"0.05em", width:c.w }}>{c.label}</th>
      ))}
    </tr></thead>
  );
}

function TR({ cells, t }) {
  const [hov,setHov] = useState(false);
  return (
    <tr onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{ background:hov?t.surfaceAlt:"transparent", transition:"background 0.1s" }}>
      {cells.map((cell,i)=>(
        <td key={i} style={{ padding:"9px 10px", borderBottom:`1px solid ${t.borderLight}`, color:t.text, verticalAlign:"middle", fontSize:12.5 }}>{cell}</td>
      ))}
    </tr>
  );
}

function AN({ name, empId }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <Av name={name} empId={empId} size={26} />
      <span style={{ fontWeight:500 }}>{name}</span>
    </div>
  );
}

function Empty({ icon, text, t }) {
  return <div style={{ textAlign:"center", padding:"40px 20px", color:t.textSub }}><div style={{ fontSize:36, marginBottom:10 }}>{icon}</div><div style={{ fontSize:13 }}>{text}</div></div>;
}

function StatCard({ label, value, sub, valueColor, t }) {
  return (
    <div style={{ background:t.surfaceAlt, borderRadius:10, padding:"13px 15px", border:`1px solid ${t.border}` }}>
      <div style={{ fontSize:10.5, color:t.textMuted, marginBottom:5, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.06em" }}>{label}</div>
      <div style={{ fontSize:22, fontWeight:700, color:valueColor||t.text, letterSpacing:"-0.02em" }}>{value}</div>
      <div style={{ fontSize:11, color:t.textSub, marginTop:3 }}>{sub}</div>
    </div>
  );
}

// ─── AI ASSISTANT ─────────────────────────────────────────────────────────────

function AIAssistant({ t, employees, shifts, timesheets }) {
  const [open,setOpen] = useState(false);
  const [msgs,setMsgs] = useState([{ role:"assistant", content:"Hei! 👋 Jeg er din AI-assistent for WorkHub. Spør meg om ansatte, vakter, timelister, lønn eller hva som helst!" }]);
  const [input,setInput] = useState("");
  const [loading,setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(()=>{ if(open){ bottomRef.current?.scrollIntoView({behavior:"smooth"}); setTimeout(()=>inputRef.current?.focus(),100); } },[open,msgs]);

  const sys = `Du er AI-assistent for WorkHub. Svar på norsk, vær konkret.
ANSATTE: ${employees.length===0?"Ingen ennå.":employees.map(e=>`${e.name} (${e.role||"?"}, ${e.pct}%, ${e.status})`).join(", ")}
VAKTER: ${shifts.length===0?"Ingen ennå.":shifts.map(s=>`${s.empName} ${s.date} ${s.from}-${s.to}`).join(", ")}
TIMELISTER: ${timesheets.length===0?"Ingen ennå.":timesheets.map(ts=>`${ts.empName} ${ts.date} ${ts.hoursWorked}t (${ts.status})`).join(", ")}`;

  const send = async(text)=>{
    if(!text.trim()||loading) return;
    const updated=[...msgs,{role:"user",content:text}];
    setMsgs(updated); setInput(""); setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{ method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, system:sys, messages:updated.map(m=>({role:m.role,content:m.content})) }) });
      const data = await res.json();
      const reply = data.content?.find(b=>b.type==="text")?.text||"Beklager, noe gikk galt.";
      setMsgs(p=>[...p,{role:"assistant",content:reply}]);
    } catch { setMsgs(p=>[...p,{role:"assistant",content:"Kunne ikke koble til AI akkurat nå."}]); }
    setLoading(false);
  };

  const quick=["Hvem har flest timer?","Analyser lønn","Foreslå vaktplan","Hvilke timelister venter?"];

  return (
    <>
      <button onClick={()=>setOpen(o=>!o)} style={{ position:"fixed", bottom:28, right:28, zIndex:1000, width:54, height:54, borderRadius:"50%", background:"linear-gradient(135deg,#185FA5,#1D9E75)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 20px rgba(24,95,165,0.45)", fontSize:22, transition:"transform 0.2s", transform:open?"rotate(15deg) scale(1.05)":"scale(1)" }}>
        {open?"✕":"✦"}
      </button>

      {open && (
        <div style={{ position:"fixed", bottom:92, right:28, zIndex:999, width:370, maxHeight:560, background:t.surface, border:`1px solid ${t.border}`, borderRadius:16, display:"flex", flexDirection:"column", boxShadow:"0 8px 40px rgba(0,0,0,0.25)", overflow:"hidden" }}>
          <div style={{ padding:"14px 16px", background:"linear-gradient(135deg,#185FA5,#1D9E75)", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>✦</div>
            <div><div style={{ fontSize:13.5, fontWeight:700, color:"#fff" }}>WorkHub AI</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Din smarte assistent</div></div>
            <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:5 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#4DF5A0" }}/>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>Online</span>
            </div>
          </div>

          <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 8px" }}>
            {msgs.map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:10 }}>
                {m.role==="assistant"&&<div style={{ width:26, height:26, borderRadius:"50%", flexShrink:0, background:"linear-gradient(135deg,#185FA5,#1D9E75)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, marginRight:7, marginTop:2 }}>✦</div>}
                <div style={{ maxWidth:"78%", padding:"9px 12px", borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px", background:m.role==="user"?"linear-gradient(135deg,#185FA5,#1563A0)":t.surfaceAlt, color:m.role==="user"?"#fff":t.text, fontSize:12.5, lineHeight:1.55, border:m.role==="user"?"none":`1px solid ${t.border}`, whiteSpace:"pre-wrap" }}>{m.content}</div>
              </div>
            ))}
            {loading&&(
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,#185FA5,#1D9E75)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12 }}>✦</div>
                <div style={{ padding:"9px 14px", borderRadius:"14px 14px 14px 4px", background:t.surfaceAlt, border:`1px solid ${t.border}`, display:"flex", gap:4, alignItems:"center" }}>
                  {[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:t.textMuted, animation:`bounce 1.2s ease infinite ${i*0.2}s` }}/>)}
                </div>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {msgs.length===1&&(
            <div style={{ padding:"0 14px 10px", display:"flex", flexWrap:"wrap", gap:5 }}>
              {quick.map(q=><button key={q} onClick={()=>send(q)} style={{ padding:"5px 10px", borderRadius:20, fontSize:11.5, background:t.accentBg, color:t.accentText, border:`1px solid ${t.accent}33`, cursor:"pointer", fontFamily:"inherit", fontWeight:500 }}>{q}</button>)}
            </div>
          )}

          <div style={{ padding:"10px 12px", borderTop:`1px solid ${t.border}`, display:"flex", gap:7, alignItems:"flex-end" }}>
            <textarea ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send(input);} }} placeholder="Skriv en melding..." rows={1}
              style={{ flex:1, padding:"9px 12px", borderRadius:10, border:`1px solid ${t.border}`, background:t.inputBg, color:t.text, fontSize:13, fontFamily:"inherit", resize:"none", outline:"none", lineHeight:1.5 }}/>
            <button onClick={()=>send(input)} disabled={loading||!input.trim()} style={{ width:36, height:36, borderRadius:10, border:"none", background:loading||!input.trim()?t.border:"linear-gradient(135deg,#185FA5,#1D9E75)", color:"#fff", cursor:loading||!input.trim()?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>↑</button>
          </div>
        </div>
      )}
      <style>{`@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}`}</style>
    </>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

function Dashboard({ t, employees, shifts, timesheets, shiftRequests, setActive }) {
  const today = new Date().toISOString().slice(0,10);
  const todayShifts = shifts.filter(s=>s.date===today);
  const pendingTs = timesheets.filter(ts=>ts.status==="pending");
  const pendingReq = shiftRequests.filter(r=>r.status==="pending");

  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Aktive ansatte" value={employees.filter(e=>e.status==="active").length} sub="registrert i systemet" t={t}/>
        <StatCard label="Vakter i dag" value={todayShifts.length} sub={todayShifts.length===0?"ingen registrert":"planlagte vakter"} valueColor={todayShifts.length>0?t.greenText:t.textSub} t={t}/>
        <StatCard label="Timelister venter" value={pendingTs.length} sub="godkjenning" valueColor={pendingTs.length>0?t.amberText:t.textSub} t={t}/>
        <StatCard label="Vaktbytter" value={pendingReq.length} sub="ubehandlet" valueColor={pendingReq.length>0?t.redText:t.textSub} t={t}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <Card t={t}>
          <CH title="Vakter i dag" t={t}/>
          {todayShifts.length===0
            ? <Empty icon="📅" text="Ingen vakter for i dag" t={t}/>
            : todayShifts.map(s=>(
              <div key={s.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:`1px solid ${t.borderLight}` }}>
                <Av name={s.empName} empId={s.empId} size={30}/>
                <div><div style={{ fontSize:13, fontWeight:600, color:t.text }}>{s.empName}</div><div style={{ fontSize:11, color:t.textSub }}>{s.from} – {s.to}</div></div>
                <div style={{ marginLeft:"auto" }}><Badge label="Planlagt" color="blue" t={t}/></div>
              </div>
            ))
          }
        </Card>
        <Card t={t}>
          <CH title="Ansatte" t={t} right={<Btn small t={t} onClick={()=>setActive("ansatte")}>Se alle →</Btn>}/>
          {employees.length===0
            ? <Empty icon="👥" text="Ingen ansatte enda. Gå til Ansatte for å legge til." t={t}/>
            : employees.slice(-5).reverse().map(e=>(
              <div key={e.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:`1px solid ${t.borderLight}` }}>
                <Av name={e.name} empId={e.id} size={30}/>
                <div><div style={{ fontSize:13, fontWeight:600, color:t.text }}>{e.name}</div><div style={{ fontSize:11, color:t.textSub }}>{e.role||"Ingen stilling"} · {e.pct}%</div></div>
                <div style={{ marginLeft:"auto" }}><Badge label={e.status==="active"?"Aktiv":e.status==="leave"?"Permisjon":"Inaktiv"} color={e.status==="active"?"green":e.status==="leave"?"amber":"gray"} t={t}/></div>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}

// ─── ANSATTE ──────────────────────────────────────────────────────────────────

const BLANK = { name:"", role:"", pct:"100", status:"active", phone:"", address:"", email:"", ssn:"", bank:"" };

function EmpDetail({ emp, t, onClose, onEdit }) {
  const rows = [
    { label:"Stilling", val: emp.role||"—" },
    { label:"Stillingsprosent", val: emp.pct ? emp.pct+"%" : "—" },
    { label:"E-postadresse", val: emp.email||"—" },
    { label:"Telefonnummer", val: emp.phone||"—" },
    { label:"Adresse", val: emp.address||"—" },
    { label:"Personnummer", val: emp.ssn ? mask(emp.ssn, 5) : "—", sensitive:true },
    { label:"Bankkontonummer", val: emp.bank ? mask(emp.bank, 4) : "—", sensitive:true },
  ];
  return (
    <Modal title="Ansattdetaljer" onClose={onClose} t={t}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:18, paddingBottom:16, borderBottom:`1px solid ${t.border}` }}>
        <Av name={emp.name} empId={emp.id} size={54}/>
        <div>
          <div style={{ fontSize:17, fontWeight:700, color:t.text }}>{emp.name}</div>
          <div style={{ fontSize:12.5, color:t.textSub, marginTop:3 }}>{emp.role||"Ingen stilling"}</div>
          <div style={{ marginTop:7 }}>
            <Badge label={emp.status==="active"?"Aktiv":emp.status==="leave"?"Permisjon":"Inaktiv"} color={emp.status==="active"?"green":emp.status==="leave"?"amber":"gray"} t={t}/>
          </div>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        {rows.map(r=>(
          <div key={r.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 12px", background:t.surfaceAlt, borderRadius:8 }}>
            <span style={{ fontSize:12, color:t.textSub, fontWeight:500 }}>{r.label}</span>
            <span style={{ fontSize:12.5, color: r.sensitive ? t.amberText : t.text, fontWeight:500, fontFamily: r.sensitive?"monospace":"inherit" }}>{r.val}</span>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:18 }}>
        <Btn t={t} onClick={onClose}>Lukk</Btn>
        <Btn variant="blue" t={t} onClick={onEdit}>✏ Rediger</Btn>
      </div>
    </Modal>
  );
}

function Ansatte({ t, employees, setEmployees }) {
  const [showForm, setShowForm] = useState(false);
  const [detail, setDetail] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(BLANK);
  const f = k => v => setForm(p=>({...p,[k]:v}));

  const openAdd = () => { setForm(BLANK); setEditing(null); setShowForm(true); };
  const openEdit = emp => { setForm({ name:emp.name||"", role:emp.role||"", pct:emp.pct||"100", status:emp.status||"active", phone:emp.phone||"", address:emp.address||"", email:emp.email||"", ssn:emp.ssn||"", bank:emp.bank||"" }); setEditing(emp); setDetail(null); setShowForm(true); };

  const save = () => {
    if (!form.name.trim()) return;
    if (editing) setEmployees(prev=>prev.map(e=>e.id===editing.id?{...e,...form}:e));
    else setEmployees(prev=>[...prev,{id:Date.now(),...form}]);
    setShowForm(false);
  };

  const remove = id => { if(confirm("Fjerne ansatt? Dette kan ikke angres.")) setEmployees(prev=>prev.filter(e=>e.id!==id)); };

  return (
    <>
      <Card t={t}>
        <CH title="Alle ansatte" badge={{label:`${employees.length} totalt`,color:"blue"}} t={t} right={<Btn variant="blue" t={t} onClick={openAdd}>+ Legg til ansatt</Btn>}/>
        {employees.length===0
          ? <Empty icon="👥" text="Ingen ansatte lagt til ennå. Trykk «+ Legg til ansatt» for å starte." t={t}/>
          : (
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <TH t={t} cols={[{label:"Navn"},{label:"Stilling",w:120},{label:"E-post",w:170},{label:"Tlf",w:110},{label:"%",w:50},{label:"Status",w:90},{label:"Handling",w:110}]}/>
                <tbody>
                  {employees.map(e=>(
                    <TR key={e.id} t={t} cells={[
                      <AN name={e.name} empId={e.id}/>,
                      e.role||"—",
                      <span style={{fontSize:12,color:t.textSub}}>{e.email||"—"}</span>,
                      <span style={{fontSize:12,color:t.textSub}}>{e.phone||"—"}</span>,
                      e.pct+"%",
                      <Badge label={e.status==="active"?"Aktiv":e.status==="leave"?"Permisjon":"Inaktiv"} color={e.status==="active"?"green":e.status==="leave"?"amber":"gray"} t={t}/>,
                      <div style={{display:"flex",gap:4}}>
                        <Btn small t={t} onClick={()=>setDetail(e)}>👁</Btn>
                        <Btn small t={t} onClick={()=>openEdit(e)}>✏</Btn>
                        <Btn small variant="red" t={t} onClick={()=>remove(e.id)}>🗑</Btn>
                      </div>
                    ]}/>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </Card>

      {detail && <EmpDetail emp={detail} t={t} onClose={()=>setDetail(null)} onEdit={()=>openEdit(detail)}/>}

      {showForm && (
        <Modal title={editing?"Rediger ansatt":"Legg til ansatt"} onClose={()=>setShowForm(false)} t={t}>
          <div style={{ maxHeight:"72vh", overflowY:"auto", paddingRight:2 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>

              <div style={{ fontSize:10.5, color:t.textMuted, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", marginTop:2 }}>Personinfo</div>
              <Inp label="Fullt navn" value={form.name} onChange={f("name")} placeholder="Fornavn Etternavn" required t={t}/>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <Inp label="E-postadresse" value={form.email} onChange={f("email")} placeholder="kari@example.no" type="email" t={t}/>
                <Inp label="Telefonnummer" value={form.phone} onChange={f("phone")} placeholder="901 23 456" type="tel" t={t}/>
              </div>
              <Inp label="Adresse" value={form.address} onChange={f("address")} placeholder="Gateveien 1, 0123 Oslo" t={t}/>

              <div style={{ fontSize:10.5, color:t.textMuted, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", marginTop:6 }}>Ansettelse</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <Inp label="Stilling" value={form.role} onChange={f("role")} placeholder="f.eks. Servering" t={t}/>
                <Inp label="Stillingsprosent" value={form.pct} onChange={f("pct")} placeholder="100" type="number" t={t}/>
              </div>
              <Sel label="Status" value={form.status} onChange={f("status")} t={t}
                options={[{value:"active",label:"Aktiv"},{value:"inactive",label:"Inaktiv"},{value:"leave",label:"Permisjon"}]}/>

              <div style={{ fontSize:10.5, color:t.textMuted, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", marginTop:6 }}>Sensitiv info</div>
              <div style={{ background:t.amber, border:`1px solid ${t.amberText}44`, borderRadius:8, padding:"8px 12px", fontSize:12, color:t.amberText }}>
                🔒 Personnummer og kontonummer vises maskert i systemet og brukes kun på lønnslipp.
              </div>
              <Inp label="Personnummer (11 siffer)" value={form.ssn} onChange={f("ssn")} placeholder="ddmmåå12345" mono t={t}/>
              <Inp label="Bankkontonummer" value={form.bank} onChange={f("bank")} placeholder="1234.56.78901" mono t={t}/>

              <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:10 }}>
                <Btn t={t} onClick={()=>setShowForm(false)}>Avbryt</Btn>
                <Btn variant="blue" t={t} onClick={save} disabled={!form.name.trim()}>{editing?"Lagre endringer":"Legg til ansatt"}</Btn>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

// ─── VAKTLISTE ────────────────────────────────────────────────────────────────

function Vaktliste({ t, shifts, setShifts, employees }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ empId:"", date:"", from:"08:00", to:"16:00" });

  const openAdd = () => { setForm({ empId: employees[0]?.id||"", date: new Date().toISOString().slice(0,10), from:"08:00", to:"16:00" }); setShowModal(true); };
  const save = () => {
    if(!form.empId||!form.date) return;
    const emp = employees.find(e=>e.id==form.empId);
    setShifts(prev=>[...prev,{ id:Date.now(), empId:emp.id, empName:emp.name, date:form.date, from:form.from, to:form.to }]);
    setShowModal(false);
  };

  const sorted = [...shifts].sort((a,b)=>a.date.localeCompare(b.date)||a.from.localeCompare(b.from));

  return (
    <>
      <Card t={t}>
        <CH title="Vaktliste" badge={{label:`${shifts.length} vakter`,color:"blue"}} t={t} right={<Btn variant="blue" t={t} onClick={openAdd} disabled={employees.length===0}>+ Ny vakt</Btn>}/>
        {employees.length===0 && <div style={{ fontSize:12.5, color:t.amberText, background:t.amber, padding:"9px 12px", borderRadius:8, marginBottom:10 }}>⚠ Legg til ansatte under «Ansatte» først.</div>}
        {shifts.length===0 ? <Empty icon="📅" text="Ingen vakter registrert ennå." t={t}/> : (
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <TH t={t} cols={[{label:"Ansatt"},{label:"Dato",w:110},{label:"Fra",w:70},{label:"Til",w:70},{label:"Timer",w:70},{label:"Handling",w:70}]}/>
              <tbody>
                {sorted.map(s=>{
                  const mins = ((parseInt(s.to)*60+parseInt(s.to.slice(3)))-(parseInt(s.from)*60+parseInt(s.from.slice(3))));
                  return (
                    <TR key={s.id} t={t} cells={[
                      <AN name={s.empName} empId={s.empId}/>,
                      s.date, s.from, s.to,
                      <span style={{color:t.text}}>{mins>0?(mins/60).toFixed(1)+"t":"—"}</span>,
                      <Btn small variant="red" t={t} onClick={()=>setShifts(p=>p.filter(x=>x.id!==s.id))}>🗑</Btn>
                    ]}/>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {showModal && (
        <Modal title="Ny vakt" onClose={()=>setShowModal(false)} t={t}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Sel label="Ansatt" value={form.empId} onChange={v=>setForm(f=>({...f,empId:v}))} t={t} options={employees.map(e=>({value:e.id,label:e.name}))}/>
            <Inp label="Dato" value={form.date} onChange={v=>setForm(f=>({...f,date:v}))} type="date" t={t}/>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <Inp label="Fra" value={form.from} onChange={v=>setForm(f=>({...f,from:v}))} type="time" t={t}/>
              <Inp label="Til" value={form.to} onChange={v=>setForm(f=>({...f,to:v}))} type="time" t={t}/>
            </div>
            <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
              <Btn t={t} onClick={()=>setShowModal(false)}>Avbryt</Btn>
              <Btn variant="blue" t={t} onClick={save}>Lagre vakt</Btn>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

// ─── TIMELISTER ───────────────────────────────────────────────────────────────

function Timelister({ t, timesheets, setTimesheets, employees }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ empId:"", date:"", inn:"08:00", ut:"16:00", pause:"30" });

  const openAdd = () => { setForm({ empId:employees[0]?.id||"", date:new Date().toISOString().slice(0,10), inn:"08:00", ut:"16:00", pause:"30" }); setShowModal(true); };
  const save = () => {
    if(!form.empId||!form.date) return;
    const emp = employees.find(e=>e.id==form.empId);
    const mins = ((parseInt(form.ut)*60+parseInt(form.ut.slice(3)))-(parseInt(form.inn)*60+parseInt(form.inn.slice(3))))-parseInt(form.pause||0);
    setTimesheets(prev=>[...prev,{ id:Date.now(), empId:emp.id, empName:emp.name, date:form.date, inn:form.inn, ut:form.ut, pause:form.pause+" min", hoursWorked:(mins/60).toFixed(1), status:"pending" }]);
    setShowModal(false);
  };

  const upd = (id,status) => setTimesheets(p=>p.map(x=>x.id===id?{...x,status}:x));
  const pending = timesheets.filter(ts=>ts.status==="pending").length;

  return (
    <>
      <Card t={t}>
        <CH title="Timelister" badge={pending>0?{label:`${pending} venter`,color:"amber"}:{label:"Alle behandlet",color:"green"}} t={t}
          right={
            <div style={{display:"flex",gap:6}}>
              {pending>0&&<Btn variant="green" t={t} onClick={()=>setTimesheets(p=>p.map(x=>({...x,status:"approved"})))}>✓ Godkjenn alle</Btn>}
              <Btn variant="blue" t={t} onClick={openAdd} disabled={employees.length===0}>+ Registrer timer</Btn>
            </div>
          }/>
        {timesheets.length===0 ? <Empty icon="⏱" text="Ingen timelister ennå." t={t}/> : (
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <TH t={t} cols={[{label:"Ansatt"},{label:"Dato",w:100},{label:"Inn",w:65},{label:"Ut",w:65},{label:"Pause",w:70},{label:"Timer",w:65},{label:"Status",w:90},{label:"Handling"}]}/>
              <tbody>
                {[...timesheets].reverse().map(r=>(
                  <TR key={r.id} t={t} cells={[
                    <AN name={r.empName} empId={r.empId}/>,
                    r.date, r.inn, r.ut, r.pause, r.hoursWorked+"t",
                    <Badge label={r.status==="approved"?"Godkjent":r.status==="rejected"?"Avvist":"Venter"} color={r.status==="approved"?"green":r.status==="rejected"?"red":"amber"} t={t}/>,
                    r.status==="pending"?(
                      <div style={{display:"flex",gap:4}}>
                        <Btn small variant="green" t={t} onClick={()=>upd(r.id,"approved")}>✓</Btn>
                        <Btn small variant="red" t={t} onClick={()=>upd(r.id,"rejected")}>✕</Btn>
                      </div>
                    ):<span style={{fontSize:11,color:t.textSub}}>—</span>
                  ]}/>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {showModal && (
        <Modal title="Registrer timer" onClose={()=>setShowModal(false)} t={t}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Sel label="Ansatt" value={form.empId} onChange={v=>setForm(f=>({...f,empId:v}))} t={t} options={employees.map(e=>({value:e.id,label:e.name}))}/>
            <Inp label="Dato" value={form.date} onChange={v=>setForm(f=>({...f,date:v}))} type="date" t={t}/>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
              <Inp label="Møtte inn" value={form.inn} onChange={v=>setForm(f=>({...f,inn:v}))} type="time" t={t}/>
              <Inp label="Gikk ut" value={form.ut} onChange={v=>setForm(f=>({...f,ut:v}))} type="time" t={t}/>
              <Inp label="Pause (min)" value={form.pause} onChange={v=>setForm(f=>({...f,pause:v}))} type="number" t={t}/>
            </div>
            <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
              <Btn t={t} onClick={()=>setShowModal(false)}>Avbryt</Btn>
              <Btn variant="blue" t={t} onClick={save}>Lagre</Btn>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

// ─── VAKTBYTTE ───────────────────────────────────────────────────────────────

function Vaktbytte({ t, shiftRequests, setShiftRequests, employees, shifts }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ fromEmpId:"", toEmpId:"", fromShiftId:"", toShiftId:"", reason:"" });

  const pending = shiftRequests.filter(r=>r.status==="pending").length;
  const upd = (id,status) => setShiftRequests(p=>p.map(x=>x.id===id?{...x,status}:x));

  const save = () => {
    const fromEmp = employees.find(e=>e.id==form.fromEmpId);
    const toEmp = employees.find(e=>e.id==form.toEmpId);
    if(!fromEmp||!toEmp) return;
    const fS = shifts.find(s=>s.id==form.fromShiftId);
    const tS = shifts.find(s=>s.id==form.toShiftId);
    setShiftRequests(prev=>[...prev,{ id:Date.now(), fromEmpName:fromEmp.name, fromEmpId:fromEmp.id, toEmpName:toEmp.name, toEmpId:toEmp.id, fromShift:fS?`${fS.date} ${fS.from}–${fS.to}`:"—", toShift:tS?`${tS.date} ${tS.from}–${tS.to}`:"—", reason:form.reason, status:"pending" }]);
    setShowModal(false);
  };

  const fromShifts = shifts.filter(s=>s.empId==form.fromEmpId);
  const toShifts = shifts.filter(s=>s.empId==form.toEmpId);

  return (
    <>
      <Card t={t}>
        <CH title="Vaktbytte-søknader" badge={pending>0?{label:`${pending} venter`,color:"amber"}:{label:"Alle behandlet",color:"green"}} t={t}
          right={<Btn variant="blue" t={t} onClick={()=>{setForm({fromEmpId:employees[0]?.id||"",toEmpId:employees[1]?.id||"",fromShiftId:"",toShiftId:"",reason:""});setShowModal(true);}} disabled={employees.length<2}>+ Nytt bytteønske</Btn>}/>
        {shiftRequests.length===0 ? <Empty icon="⇄" text="Ingen vaktbytte-søknader." t={t}/> : (
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <TH t={t} cols={[{label:"Søker"},{label:"Bytter med"},{label:"Vakt fra"},{label:"Vakt til"},{label:"Status",w:90},{label:"Handling"}]}/>
              <tbody>
                {[...shiftRequests].reverse().map(r=>(
                  <TR key={r.id} t={t} cells={[
                    <AN name={r.fromEmpName} empId={r.fromEmpId}/>,
                    <AN name={r.toEmpName} empId={r.toEmpId}/>,
                    <span style={{fontSize:12}}>{r.fromShift}</span>,
                    <span style={{fontSize:12}}>{r.toShift}</span>,
                    <Badge label={r.status==="approved"?"Godtatt":r.status==="rejected"?"Avslått":"Venter"} color={r.status==="approved"?"green":r.status==="rejected"?"red":"amber"} t={t}/>,
                    r.status==="pending"?(
                      <div style={{display:"flex",gap:4}}>
                        <Btn small variant="green" t={t} onClick={()=>upd(r.id,"approved")}>✓ Godta</Btn>
                        <Btn small variant="red" t={t} onClick={()=>upd(r.id,"rejected")}>✕ Avslå</Btn>
                      </div>
                    ):<span style={{fontSize:11,color:t.textSub}}>—</span>
                  ]}/>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {showModal && (
        <Modal title="Registrer vaktbytteønske" onClose={()=>setShowModal(false)} t={t}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <Sel label="Ansatt 1 (søker)" value={form.fromEmpId} onChange={v=>setForm(f=>({...f,fromEmpId:v,fromShiftId:""}))} t={t} options={employees.map(e=>({value:e.id,label:e.name}))}/>
              <Sel label="Ansatt 2 (bytter med)" value={form.toEmpId} onChange={v=>setForm(f=>({...f,toEmpId:v,toShiftId:""}))} t={t} options={employees.map(e=>({value:e.id,label:e.name}))}/>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <Sel label="Vakt som gis bort" value={form.fromShiftId} onChange={v=>setForm(f=>({...f,fromShiftId:v}))} t={t} options={[{value:"",label:"Velg vakt..."},...fromShifts.map(s=>({value:s.id,label:`${s.date} ${s.from}–${s.to}`}))]}/>
              <Sel label="Vakt som mottas" value={form.toShiftId} onChange={v=>setForm(f=>({...f,toShiftId:v}))} t={t} options={[{value:"",label:"Velg vakt..."},...toShifts.map(s=>({value:s.id,label:`${s.date} ${s.from}–${s.to}`}))]}/>
            </div>
            <Inp label="Årsak (valgfritt)" value={form.reason} onChange={v=>setForm(f=>({...f,reason:v}))} placeholder="f.eks. Lege-time" t={t}/>
            <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
              <Btn t={t} onClick={()=>setShowModal(false)}>Avbryt</Btn>
              <Btn variant="blue" t={t} onClick={save}>Registrer</Btn>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

// ─── LØNN ─────────────────────────────────────────────────────────────────────

function PayslipModal({ emp, data, period, t, onClose }) {
  const now = new Date();
  return (
    <Modal title="Lønnslipp" onClose={onClose} t={t} wide>
      <div style={{ background:t.surfaceAlt, borderRadius:10, padding:"20px 22px", border:`1px solid ${t.border}` }}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, paddingBottom:16, borderBottom:`2px solid ${t.border}` }}>
          <div>
            <div style={{ fontSize:18, fontWeight:800, color:t.text, letterSpacing:"-0.02em" }}>WorkHub AS</div>
            <div style={{ fontSize:12, color:t.textSub, marginTop:2 }}>Lønnslipp — {period}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:12, color:t.textSub }}>Utbetalingsdato</div>
            <div style={{ fontSize:14, fontWeight:700, color:t.text }}>{now.toLocaleDateString("nb-NO",{day:"2-digit",month:"long",year:"numeric"})}</div>
          </div>
        </div>

        {/* Employee info */}
        <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20, padding:"14px 16px", background:t.surface, borderRadius:8, border:`1px solid ${t.border}` }}>
          <Av name={emp.name} empId={emp.id} size={46}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:16, fontWeight:700, color:t.text }}>{emp.name}</div>
            <div style={{ fontSize:12.5, color:t.textSub, marginTop:2 }}>{emp.role||"—"} · {emp.pct||100}% stilling</div>
          </div>
          <div style={{ textAlign:"right" }}>
            {emp.bank && <div style={{ fontSize:12, color:t.textSub }}>Konto: <span style={{ fontFamily:"monospace", color:t.text, fontWeight:600 }}>{mask(emp.bank, 4)}</span></div>}
            {emp.email && <div style={{ fontSize:12, color:t.textSub, marginTop:3 }}>{emp.email}</div>}
          </div>
        </div>

        {/* Pay breakdown */}
        <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:16 }}>
          {[
            { label:"Antall timer", val: data.hours.toFixed(1)+"t", normal:true },
            { label:"Timelønn", val: data.rate.toLocaleString("nb-NO")+" kr/t", normal:true },
            { label:"Brutto lønn", val: Math.round(data.brutto).toLocaleString("nb-NO")+" kr", bold:true },
            { label:`Skattetrekk (${data.taxPct}%)`, val: "− "+Math.round(data.skatt).toLocaleString("nb-NO")+" kr", red:true },
          ].map(row=>(
            <div key={row.label} style={{ display:"flex", justifyContent:"space-between", padding:"9px 12px", background:t.surface, borderRadius:7, border:`1px solid ${t.border}` }}>
              <span style={{ fontSize:13, color:t.textSub }}>{row.label}</span>
              <span style={{ fontSize:13, fontWeight: row.bold?700:500, color: row.red?t.redText:t.text }}>{row.val}</span>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", padding:"13px 16px", background:"linear-gradient(135deg,#185FA5,#1D9E75)", borderRadius:9, marginTop:4 }}>
            <span style={{ fontSize:14, fontWeight:700, color:"rgba(255,255,255,0.9)" }}>Netto utbetalt</span>
            <span style={{ fontSize:18, fontWeight:800, color:"#fff" }}>{Math.round(data.netto).toLocaleString("nb-NO")} kr</span>
          </div>
        </div>

        {/* Personal details */}
        {(emp.ssn||emp.address) && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {emp.ssn && <div style={{ padding:"8px 12px", background:t.surface, borderRadius:7, border:`1px solid ${t.border}` }}>
              <div style={{ fontSize:11, color:t.textMuted, fontWeight:600 }}>Personnummer</div>
              <div style={{ fontSize:13, fontFamily:"monospace", color:t.text, marginTop:3 }}>{mask(emp.ssn,5)}</div>
            </div>}
            {emp.address && <div style={{ padding:"8px 12px", background:t.surface, borderRadius:7, border:`1px solid ${t.border}` }}>
              <div style={{ fontSize:11, color:t.textMuted, fontWeight:600 }}>Adresse</div>
              <div style={{ fontSize:13, color:t.text, marginTop:3 }}>{emp.address}</div>
            </div>}
          </div>
        )}
      </div>
      <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
        <Btn t={t} onClick={onClose}>Lukk</Btn>
        <Btn variant="blue" t={t} onClick={()=>window.print()}>🖨 Skriv ut / PDF</Btn>
      </div>
    </Modal>
  );
}

function Lonn({ t, employees, timesheets }) {
  const [timeRate, setTimeRate] = useState("220");
  const [taxPct, setTaxPct] = useState("28");
  const [search, setSearch] = useState("");
  const [payslip, setPayslip] = useState(null); // {emp, data}

  const approvedTs = timesheets.filter(ts=>ts.status==="approved");
  const byEmp = employees
    .filter(e=>e.status==="active")
    .map(e=>{
      const ts = approvedTs.filter(x=>x.empId===e.id);
      const hours = ts.reduce((s,x)=>s+parseFloat(x.hoursWorked||0),0);
      const rate = parseFloat(timeRate||0);
      const brutto = hours*rate;
      const skatt = brutto*parseFloat(taxPct||0)/100;
      return { ...e, hours, brutto, skatt, netto:brutto-skatt };
    });

  const filtered = search.trim()
    ? byEmp.filter(e=>e.name.toLowerCase().includes(search.toLowerCase()))
    : byEmp;

  const totalBrutto = byEmp.reduce((s,e)=>s+e.brutto,0);

  const openPayslip = (e) => setPayslip({ emp: e, data:{ hours:e.hours, rate:parseFloat(timeRate), taxPct:parseFloat(taxPct), brutto:e.brutto, skatt:e.skatt, netto:e.netto } });

  const now = new Date();
  const period = now.toLocaleDateString("nb-NO",{month:"long",year:"numeric"});

  return (
    <>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
        <StatCard label="Total lønnskostnad" value={Math.round(totalBrutto).toLocaleString("nb-NO")+" kr"} sub="brutto alle ansatte" t={t}/>
        <StatCard label="Ansatte med timer" value={byEmp.filter(e=>e.hours>0).length} sub="godkjente timer" valueColor={t.greenText} t={t}/>
        <StatCard label="Godkjente timer" value={approvedTs.reduce((s,x)=>s+parseFloat(x.hoursWorked||0),0).toFixed(1)+"t"} sub="totalt" t={t}/>
      </div>

      <Card t={t}>
        <CH title="Lønnsinnstillinger" t={t}/>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Inp label="Timelønn (kr)" value={timeRate} onChange={setTimeRate} type="number" placeholder="220" t={t}/>
          <Inp label="Skattetrekk (%)" value={taxPct} onChange={setTaxPct} type="number" placeholder="28" t={t}/>
        </div>
      </Card>

      <Card t={t}>
        <CH title={`Lønnsoversikt — ${period}`} t={t}
          right={
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ position:"relative" }}>
                <span style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)", color:t.textMuted, fontSize:13 }}>🔍</span>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Søk etter ansatt..." style={{ padding:"6px 10px 6px 28px", border:`1px solid ${t.border}`, borderRadius:8, background:t.inputBg, color:t.text, fontSize:12.5, fontFamily:"inherit", outline:"none", width:190 }}/>
              </div>
            </div>
          }/>

        {byEmp.length===0
          ? <Empty icon="💰" text="Ingen aktive ansatte med godkjente timelister ennå." t={t}/>
          : filtered.length===0
          ? <Empty icon="🔍" text={`Ingen ansatte funnet for «${search}»`} t={t}/>
          : (
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <TH t={t} cols={[{label:"Ansatt"},{label:"Timer",w:70},{label:"Brutto",w:120},{label:"Skattetrekk",w:120},{label:"Netto",w:120},{label:"Lønnslipp",w:110}]}/>
                <tbody>
                  {filtered.map(e=>(
                    <TR key={e.id} t={t} cells={[
                      <AN name={e.name} empId={e.id}/>,
                      e.hours.toFixed(1)+"t",
                      Math.round(e.brutto).toLocaleString("nb-NO")+" kr",
                      Math.round(e.skatt).toLocaleString("nb-NO")+" kr",
                      <span style={{fontWeight:600,color:t.greenText}}>{Math.round(e.netto).toLocaleString("nb-NO")} kr</span>,
                      <Btn small variant="blue" t={t} onClick={()=>openPayslip(e)}>📄 Vis slip</Btn>
                    ]}/>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </Card>

      {payslip && <PayslipModal emp={payslip.emp} data={payslip.data} period={period} t={t} onClose={()=>setPayslip(null)}/>}
    </>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id:"dashboard", label:"Dashboard", icon:"⊞", group:"Oversikt" },
  { id:"vaktliste", label:"Vaktliste", icon:"📅", group:"Vakter" },
  { id:"bytte", label:"Vaktbytte", icon:"⇄" },
  { id:"ansatte", label:"Ansatte", icon:"👥", group:"Ansatte" },
  { id:"timeliste", label:"Timelister", icon:"⏱" },
  { id:"lonn", label:"Lønn", icon:"💰" },
];

const TITLES = {
  dashboard: ["Dashboard","Oversikt over dagens drift"],
  vaktliste: ["Vaktliste","Registrer og administrer vakter"],
  bytte: ["Vaktbytte","Behandle vaktbytteønsker"],
  ansatte: ["Ansatte","Legg til og administrer ansatte"],
  timeliste: ["Timelister","Registrer og godkjenn timer"],
  lonn: ["Lønn","Lønnsoversikt og lønnslipp per ansatt"],
};

export default function AdminPanel() {
  const { dark, t, _setDark } = useTheme();
  const [active, setActive] = useState("dashboard");
  const [employees, setEmployees] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [timesheets, setTimesheets] = useState([]);
  const [shiftRequests, setShiftRequests] = useState([]);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    // Koble til ekte logout-logikk her, f.eks. router.push("/login")
    setShowLogoutConfirm(false);
    alert("Du er nå logget ut.");
  };

  const [title, subtitle] = TITLES[active];
  const pendingTs = timesheets.filter(ts=>ts.status==="pending").length;
  const pendingReq = shiftRequests.filter(r=>r.status==="pending").length;

  const secs = SECTIONS.map(s=>({
    ...s,
    badge: s.id==="timeliste"?pendingTs:s.id==="bytte"?pendingReq:0,
    badgeRed: s.id==="bytte",
  }));

  const renderSection = () => {
    switch(active) {
      case "dashboard": return <Dashboard t={t} employees={employees} shifts={shifts} timesheets={timesheets} shiftRequests={shiftRequests} setActive={setActive}/>;
      case "vaktliste": return <Vaktliste t={t} shifts={shifts} setShifts={setShifts} employees={employees}/>;
      case "bytte": return <Vaktbytte t={t} shiftRequests={shiftRequests} setShiftRequests={setShiftRequests} employees={employees} shifts={shifts}/>;
      case "ansatte": return <Ansatte t={t} employees={employees} setEmployees={setEmployees}/>;
      case "timeliste": return <Timelister t={t} timesheets={timesheets} setTimesheets={setTimesheets} employees={employees}/>;
      case "lonn": return <Lonn t={t} employees={employees} timesheets={timesheets}/>;
      default: return null;
    }
  };

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:t.bg, fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif", transition:"background 0.2s" }}>

      {/* Sidebar */}
      <div style={{ width:215, background:t.sidebarBg, borderRight:`1px solid ${t.border}`, display:"flex", flexDirection:"column", flexShrink:0, position:"sticky", top:0, height:"100vh", overflowY:"auto", transition:"background 0.2s" }}>
        <div style={{ padding:"17px 14px 13px", borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#185FA5,#1D9E75)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 8px rgba(24,95,165,0.3)" }}>
            <span style={{ color:"#fff", fontSize:15 }}>🛡</span>
          </div>
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:t.text }}>WorkHub</div>
            <div style={{ fontSize:11, color:"#185FA5", fontWeight:600 }}>Admin</div>
          </div>
        </div>

        <nav style={{ flex:1, padding:"10px 7px", display:"flex", flexDirection:"column", gap:2 }}>
          {secs.map(s=>(
            <div key={s.id}>
              {s.group && <div style={{ fontSize:10, color:t.textMuted, padding:"10px 9px 4px", textTransform:"uppercase", letterSpacing:"0.07em", fontWeight:600 }}>{s.group}</div>}
              <button onClick={()=>setActive(s.id)} style={{ display:"flex", alignItems:"center", gap:9, padding:"8px 10px", borderRadius:8, cursor:"pointer", fontSize:13, width:"100%", textAlign:"left", border:"none", fontFamily:"inherit", fontWeight:500, background:active===s.id?t.accentBg:"transparent", color:active===s.id?t.accentText:t.textSub, transition:"all 0.12s" }}>
                <span style={{ fontSize:15, width:18, textAlign:"center" }}>{s.icon}</span>
                <span style={{ flex:1 }}>{s.label}</span>
                {s.badge>0 && <span style={{ background:s.badgeRed?"#E24B4A":t.amberText, color:"#fff", fontSize:10, padding:"1px 6px", borderRadius:8, fontWeight:700 }}>{s.badge}</span>}
              </button>
            </div>
          ))}
        </nav>

        <div style={{ padding:"10px 10px 14px", borderTop:`1px solid ${t.border}` }}>
          <button onClick={()=>_setDark(d=>!d)} style={{ width:"100%", padding:"8px 10px", borderRadius:8, border:`1px solid ${t.border}`, background:t.surfaceAlt, color:t.textSub, cursor:"pointer", display:"flex", alignItems:"center", gap:8, fontSize:12.5, fontFamily:"inherit", fontWeight:500, marginBottom:10 }}>
            <span style={{ fontSize:16 }}>{dark?"☀️":"🌙"}</span>
            {dark?"Lys modus":"Mørk modus"}
          </button>
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#185FA5,#1D9E75)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:13, fontWeight:700 }}>A</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12.5, fontWeight:600, color:t.text }}>Administrator</div>
              <div style={{ fontSize:11, color:"#185FA5", fontWeight:500 }}>Admin</div>
            </div>
            <button onClick={()=>setShowLogoutConfirm(true)} title="Logg ut" style={{ background:"none", border:"none", cursor:"pointer", color:t.textSub, fontSize:16, padding:4, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", transition:"color 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.color=t.redText}
              onMouseLeave={e=>e.currentTarget.style.color=t.textSub}>
              ⏻
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        <div style={{ padding:"13px 22px", background:t.surface, borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:10, transition:"background 0.2s" }}>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:t.text, letterSpacing:"-0.01em" }}>{title}</div>
            <div style={{ fontSize:11.5, color:t.textSub, marginTop:2 }}>{subtitle}</div>
          </div>
          <div style={{ display:"flex", gap:7 }}>
            <Btn t={t} onClick={()=>setActive("ansatte")}>👥 Ansatte ({employees.length})</Btn>
            <Btn variant="blue" t={t} onClick={()=>setActive("lonn")}>💰 Lønn</Btn>
          </div>
        </div>

        {employees.length===0 && active==="dashboard" && (
          <div style={{ margin:"16px 20px 0", padding:"13px 16px", background:t.accentBg, border:`1px solid ${t.accent}44`, borderRadius:10, display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize:20 }}>👋</span>
            <div>
              <div style={{ fontSize:13, fontWeight:600, color:t.accentText }}>Velkommen til WorkHub!</div>
              <div style={{ fontSize:12, color:t.textSub, marginTop:2 }}>Start med å legge til ansatte under <button onClick={()=>setActive("ansatte")} style={{ background:"none", border:"none", color:t.accentText, cursor:"pointer", fontWeight:600, padding:0, fontFamily:"inherit", fontSize:12 }}>Ansatte →</button></div>
            </div>
          </div>
        )}

        <div style={{ flex:1, overflowY:"auto", padding:20 }}>
          {renderSection()}
        </div>
      </div>

      <AIAssistant t={t} employees={employees} shifts={shifts} timesheets={timesheets}/>

      {showLogoutConfirm && (
        <Modal title="Logg ut" onClose={()=>setShowLogoutConfirm(false)} t={t}>
          <div style={{ textAlign:"center", padding:"10px 0 20px" }}>
            <div style={{ fontSize:40, marginBottom:12 }}>⏻</div>
            <div style={{ fontSize:14, color:t.text, fontWeight:600, marginBottom:8 }}>Er du sikker på at du vil logge ut?</div>
            <div style={{ fontSize:12.5, color:t.textSub, marginBottom:22 }}>Du vil bli sendt tilbake til innloggingssiden.</div>
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <Btn t={t} onClick={()=>setShowLogoutConfirm(false)}>Avbryt</Btn>
              <Btn variant="red" t={t} onClick={handleLogout}>Logg ut</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}