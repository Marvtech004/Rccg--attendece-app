import { useState, useRef } from "react";

/* ─────────────── CONSTANTS ─────────────── */
const NAVY = "#0d1f6e", RED = "#cc0000", GOLD = "#ffd54f", GREEN = "#1b5e20";
const DEPARTMENTS = ["General","Choir","Ushers","Children Ministry","Youth","Media","Welfare","Prayer Team","Drama","Protocol"];
const SERVICES    = ["Sunday Service","Wednesday Bible Study","Friday Prayer Night","Holy Ghost Service","Youth Service","Special Program"];
const CELL_ZONES  = ["Zone A","Zone B","Zone C","Zone D","Zone E"];
const EVENT_TYPES = ["Outreach","Conference","Seminar","Concert","Anniversary","Crusade","Wedding","Burial"];
const OFFERING_TYPES = ["Tithe","Thanksgiving","Seed Faith","Building Fund","Missions","Special Offering","Regular Offering"];
const today = new Date().toISOString().slice(0,10);
function fmtDate(d){ return d ? new Date(d+"T00:00:00").toLocaleDateString("en-NG",{day:"2-digit",month:"short",year:"numeric"}) : "—" }
function fmtTime(iso){ return iso ? new Date(iso).toLocaleTimeString("en-NG",{hour:"2-digit",minute:"2-digit"}) : "—" }
function fmtMoney(n){ return "₦"+Number(n||0).toLocaleString("en-NG") }
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6) }

/* ─────────────── SEED DATA ─────────────── */
const SEED_MEMBERS = [
  {id:"m1",memberId:"RCCG-001",firstName:"Adewale",lastName:"Okafor",phone:"08012345678",email:"adewale@mail.com",gender:"Male",dob:"1975-03-10",address:"12 Aso Rock Rd, Abuja",department:"General",role:"Pastor",status:"Active",joinDate:"2010-01-01",photo:""},
  {id:"m2",memberId:"RCCG-002",firstName:"Grace",lastName:"Nwosu",phone:"08023456789",email:"grace@mail.com",gender:"Female",dob:"1985-07-22",address:"45 Marina St, Lagos",department:"Choir",role:"Member",status:"Active",joinDate:"2012-06-15",photo:""},
  {id:"m3",memberId:"RCCG-003",firstName:"Emmanuel",lastName:"Adeleke",phone:"08034567890",email:"emma@mail.com",gender:"Male",dob:"1990-11-03",address:"8 Wuse Zone 3, Abuja",department:"Ushers",role:"Deacon",status:"Active",joinDate:"2015-03-20",photo:""},
  {id:"m4",memberId:"RCCG-004",firstName:"Blessing",lastName:"Fashola",phone:"08045678901",email:"bless@mail.com",gender:"Female",dob:"1980-05-18",address:"22 Allen Ave, Ikeja",department:"Welfare",role:"Deaconess",status:"Active",joinDate:"2011-09-01",photo:""},
  {id:"m5",memberId:"RCCG-005",firstName:"Samuel",lastName:"Eze",phone:"08056789012",email:"sam@mail.com",gender:"Male",dob:"1978-01-25",address:"77 Trans Amadi, PH",department:"Prayer Team",role:"Elder",status:"Active",joinDate:"2008-04-12",photo:""},
  {id:"m6",memberId:"RCCG-006",firstName:"Mercy",lastName:"Adesanya",phone:"08067890123",email:"mercy@mail.com",gender:"Female",dob:"1995-09-14",address:"5 Bodija Rd, Ibadan",department:"Media",role:"Member",status:"Active",joinDate:"2019-02-28",photo:""},
  {id:"m7",memberId:"RCCG-007",firstName:"Joshua",lastName:"Okonkwo",phone:"08078901234",email:"josh@mail.com",gender:"Male",dob:"2000-12-31",address:"34 Ring Rd, Benin",department:"Youth",role:"Member",status:"Active",joinDate:"2020-08-10",photo:""},
  {id:"m8",memberId:"RCCG-008",firstName:"Faith",lastName:"Babatunde",phone:"08089012345",email:"faith@mail.com",gender:"Female",dob:"1988-06-07",address:"9 Ahmadu Bello Way, Kano",department:"Children Ministry",role:"Worker",status:"Active",joinDate:"2016-11-22",photo:""},
];
const SEED_CELLS = [
  {id:"c1",name:"Gideon's Army",leader:"m3",zone:"Zone A",meetingDay:"Tuesday",meetingTime:"18:00",address:"12 Aso Rock Rd",members:["m1","m2","m3"],phone:"08034567890"},
  {id:"c2",name:"Lions of Judah",leader:"m5",zone:"Zone B",meetingDay:"Thursday",meetingTime:"18:30",address:"45 Marina St",members:["m4","m5","m6"],phone:"08056789012"},
  {id:"c3",name:"Eagles Wings",leader:"m4",zone:"Zone C",meetingDay:"Wednesday",meetingTime:"17:00",address:"8 Wuse Zone 3",members:["m7","m8"],phone:"08045678901"},
];
const SEED_EVENTS = [
  {id:"e1",title:"Annual Thanksgiving Service",type:"Conference",date:"2025-12-25",endDate:"2025-12-26",time:"09:00",venue:"Main Auditorium",description:"Year-end thanksgiving and celebration",status:"Upcoming",budget:500000,spent:120000,registrations:[]},
  {id:"e2",title:"Youth Empowerment Summit",type:"Seminar",date:"2025-11-15",endDate:"2025-11-15",time:"10:00",venue:"Youth Hall",description:"Leadership and career development for the youth",status:"Upcoming",budget:200000,spent:45000,registrations:[]},
  {id:"e3",title:"Harvest Crusade",type:"Crusade",date:"2025-10-05",endDate:"2025-10-07",time:"18:00",venue:"Church Grounds",description:"Three-day evangelism crusade",status:"Completed",budget:750000,spent:680000,registrations:[]},
];
const SEED_FINANCE = [
  {id:"f1",type:"Tithe",amount:150000,memberId:"m1",date:"2025-05-05",note:"May tithe",service:"Sunday Service"},
  {id:"f2",type:"Thanksgiving",amount:50000,memberId:"m2",date:"2025-05-05",note:"Grateful for healing",service:"Sunday Service"},
  {id:"f3",type:"Building Fund",amount:100000,memberId:"m5",date:"2025-05-07",note:"Monthly contribution",service:"Wednesday Bible Study"},
  {id:"f4",type:"Regular Offering",amount:25000,memberId:"m3",date:"2025-05-11",note:"",service:"Sunday Service"},
  {id:"f5",type:"Tithe",amount:80000,memberId:"m4",date:"2025-05-12",note:"April catch-up",service:"Sunday Service"},
  {id:"f6",type:"Seed Faith",amount:200000,memberId:"m8",date:"2025-05-14",note:"Business breakthrough seed",service:"Friday Prayer Night"},
];
const SEED_ATTENDANCE_SESSIONS = [
  {id:"s1",service:"Sunday Service",date:today,records:[
    {memberId:"m1",timeIn:new Date().toISOString(),timeOut:null},
    {memberId:"m2",timeIn:new Date().toISOString(),timeOut:null},
    {memberId:"m3",timeIn:new Date().toISOString(),timeOut:null},
  ]},
];
const SEED_EXPENSES = [
  {id:"x1",category:"Utilities",amount:35000,date:"2025-05-01",description:"Electricity bill",approvedBy:"m1"},
  {id:"x2",category:"Welfare",amount:20000,date:"2025-05-03",description:"Support for sick member",approvedBy:"m1"},
  {id:"x3",category:"Media",amount:15000,date:"2025-05-08",description:"Sound equipment maintenance",approvedBy:"m5"},
];

/* ─────────────── RCCG LOGO SVG ─────────────── */
function RCCGLogo({size=52}){
  return(
    <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="98" fill="#fff" stroke="#cc0000" strokeWidth="5"/>
      <circle cx="100" cy="100" r="80" fill="#1a237e"/>
      <ellipse cx="100" cy="93" rx="22" ry="14" fill="white" transform="rotate(-10,100,93)"/>
      <ellipse cx="88" cy="88" rx="14" ry="8" fill="white" transform="rotate(20,88,88)"/>
      <ellipse cx="115" cy="98" rx="10" ry="6" fill="white" transform="rotate(-20,115,98)"/>
      <circle cx="93" cy="84" r="4" fill="white"/>
      <ellipse cx="100" cy="108" rx="6" ry="14" fill="white" transform="rotate(10,100,108)"/>
      {[0,60,120,180,240,300].map((a,i)=>{const r=62,rad=(a-90)*Math.PI/180;return<text key={i} x={100+r*Math.cos(rad)} y={100+r*Math.sin(rad)} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="white">✦</text>})}
      <circle cx="100" cy="100" r="88" fill="none" stroke="#cc0000" strokeWidth="14"/>
      <circle cx="100" cy="100" r="95" fill="none" stroke="#cc0000" strokeWidth="1.5"/>
      <circle cx="100" cy="100" r="81" fill="none" stroke="#cc0000" strokeWidth="1.5"/>
      <path id="tA" d="M 14,100 A 86,86 0 0,1 186,100" fill="none"/>
      <path id="bA" d="M 14,100 A 86,86 0 0,0 186,100" fill="none"/>
      <text fontSize="11" fontWeight="bold" fill="white" letterSpacing="2.5"><textPath href="#tA" startOffset="8%">THE REDEEMED CHRISTIAN</textPath></text>
      <text fontSize="11" fontWeight="bold" fill="white" letterSpacing="2.5"><textPath href="#bA" startOffset="15%">CHURCH OF GOD</textPath></text>
    </svg>
  );
}

/* ─────────────── SHARED UI ─────────────── */
function Card({children,style={}}){return<div style={{background:"var(--color-background-primary)",border:"0.5px solid var(--color-border-tertiary)",borderRadius:12,padding:"16px 18px",...style}}>{children}</div>}
function Badge({label,color="#1a237e",bg}){return<span style={{fontSize:9,padding:"2px 8px",borderRadius:10,fontWeight:700,background:bg||(color+"22"),color,border:`1px solid ${color}44`}}>{label}</span>}
function SectionHeader({title,sub,action}){return<div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16,flexWrap:"wrap",gap:8}}><div><div style={{fontSize:18,fontWeight:700,color:"var(--color-text-primary)"}}>{title}</div>{sub&&<div style={{fontSize:12,color:"var(--color-text-secondary)",marginTop:2}}>{sub}</div>}</div>{action}</div>}
function Btn({children,onClick,color=NAVY,light,sm,style={}}){return<button onClick={onClick} style={{padding:sm?"6px 12px":"9px 16px",background:light?"transparent":color,border:light?`1px solid ${color}`:"none",color:light?color:"white",borderRadius:8,cursor:"pointer",fontSize:sm?11:13,fontFamily:"inherit",fontWeight:600,...style}}>{children}</button>}
function Inp({label,value,onChange,type="text",placeholder,style={}}){return<div style={{marginBottom:12}}>{label&&<label style={{fontSize:11,color:"var(--color-text-secondary)",display:"block",marginBottom:4,fontWeight:600}}>{label}</label>}<input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:"100%",padding:"9px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit",boxSizing:"border-box",...style}}/></div>}
function Sel({label,value,onChange,options,style={}}){return<div style={{marginBottom:12}}>{label&&<label style={{fontSize:11,color:"var(--color-text-secondary)",display:"block",marginBottom:4,fontWeight:600}}>{label}</label>}<select value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",padding:"9px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit",boxSizing:"border-box",...style}}>{options.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}</select></div>}
function Modal({title,onClose,children,wide}){return<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}><div style={{background:"var(--color-background-primary)",borderRadius:16,padding:24,width:"100%",maxWidth:wide?700:440,maxHeight:"90vh",overflowY:"auto"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><div style={{fontSize:16,fontWeight:700,color:"var(--color-text-primary)"}}>{title}</div><button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:"var(--color-text-secondary)"}}>✕</button></div>{children}</div></div>}
function StatCard({label,val,icon,color=NAVY,sub}){return<div style={{background:"var(--color-background-primary)",border:"0.5px solid var(--color-border-tertiary)",borderTop:`3px solid ${color}`,borderRadius:10,padding:"14px 16px"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><div><div style={{fontSize:11,color:"var(--color-text-secondary)",marginBottom:4}}>{label}</div><div style={{fontSize:26,fontWeight:700,color}}>{val}</div>{sub&&<div style={{fontSize:11,color:"var(--color-text-secondary)",marginTop:2}}>{sub}</div>}</div><i className={`ti ${icon}`} style={{fontSize:28,color:color+"44"}} aria-hidden="true"></i></div></div>}
function Toast({msg}){return<div style={{position:"fixed",top:18,right:18,zIndex:9999,background:NAVY,color:"white",padding:"10px 18px",borderRadius:8,fontSize:13,borderLeft:`4px solid ${GOLD}`}}>{msg}</div>}
function Avatar({name,size=36,color=NAVY}){return<div style={{width:size,height:size,borderRadius:"50%",background:color,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.4,fontWeight:700,flexShrink:0}}>{name?.charAt(0)||"?"}</div>}

/* ─────────────── MODULES ─────────────── */

// ── DASHBOARD ──
function Dashboard({members,sessions,finance,cells,events,expenses,setTab}){
  const totalIncome = finance.reduce((a,f)=>a+Number(f.amount),0);
  const totalExpenses = expenses.reduce((a,x)=>a+Number(x.amount),0);
  const thisSession = sessions[sessions.length-1];
  const presentToday = thisSession?.records?.length||0;
  const upcoming = events.filter(e=>e.status==="Upcoming");
  const recentFinance = [...finance].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);

  return(
    <div>
      {/* Welcome banner */}
      <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1a237e 60%, #0d47a1 100%)`,borderRadius:14,padding:"22px 24px",color:"white",marginBottom:20,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-20,top:-20,opacity:0.07,transform:"scale(2.5)"}}><RCCGLogo size={100}/></div>
        <div style={{fontSize:11,letterSpacing:3,color:GOLD,marginBottom:4}}>THE REDEEMED CHRISTIAN CHURCH OF GOD</div>
        <div style={{fontSize:22,fontWeight:700,marginBottom:4}}>Parish Management Dashboard</div>
        <div style={{fontSize:12,opacity:0.7}}>Redemption Camp: KM 46, Lagos-Ibadan Expressway, Ogun State</div>
        <div style={{marginTop:14,display:"flex",gap:20,flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,opacity:0.6}}>Today</div><div style={{fontSize:14,fontWeight:600}}>{new Date().toLocaleDateString("en-NG",{weekday:"long",day:"2-digit",month:"long",year:"numeric"})}</div></div>
          <div><div style={{fontSize:11,opacity:0.6}}>Active Session</div><div style={{fontSize:14,fontWeight:600,color:GOLD}}>{thisSession?.service||"No active session"}</div></div>
        </div>
      </div>

      {/* KPI Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:20}}>
        <StatCard label="Total Members" val={members.length} icon="ti-users" color={NAVY}/>
        <StatCard label="Present Today" val={presentToday} icon="ti-checkbox" color="#2e7d32" sub={`of ${members.length} expected`}/>
        <StatCard label="Cell Groups" val={cells.length} icon="ti-home-heart" color="#6a1b9a"/>
        <StatCard label="Total Income" val={fmtMoney(totalIncome)} icon="ti-currency-naira" color="#1b5e20"/>
        <StatCard label="Total Expenses" val={fmtMoney(totalExpenses)} icon="ti-trending-down" color={RED}/>
        <StatCard label="Upcoming Events" val={upcoming.length} icon="ti-calendar-event" color="#e65100"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        {/* Recent Finance */}
        <Card>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            Recent Offerings <Btn onClick={()=>setTab("finance")} light sm color={NAVY}>View All</Btn>
          </div>
          {recentFinance.map(f=>{
            const m=members.find(x=>x.id===f.memberId);
            return<div key={f.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"0.5px solid var(--color-border-tertiary)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <Avatar name={m?.firstName} size={30} color={NAVY}/>
                <div><div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{m?.firstName} {m?.lastName}</div>
                  <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{f.type} · {fmtDate(f.date)}</div></div>
              </div>
              <div style={{fontSize:13,fontWeight:700,color:GREEN}}>{fmtMoney(f.amount)}</div>
            </div>;
          })}
        </Card>

        {/* Upcoming Events */}
        <Card>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            Upcoming Events <Btn onClick={()=>setTab("events")} light sm color={NAVY}>View All</Btn>
          </div>
          {upcoming.length===0&&<div style={{fontSize:12,color:"var(--color-text-secondary)",padding:"12px 0"}}>No upcoming events</div>}
          {upcoming.map(e=>(
            <div key={e.id} style={{padding:"8px 0",borderBottom:"0.5px solid var(--color-border-tertiary)"}}>
              <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{e.title}</div>
              <div style={{display:"flex",gap:8,marginTop:3}}>
                <span style={{fontSize:10,color:"var(--color-text-secondary)"}}><i className="ti ti-calendar" style={{fontSize:10}} aria-hidden="true"></i> {fmtDate(e.date)}</span>
                <span style={{fontSize:10,color:"var(--color-text-secondary)"}}><i className="ti ti-map-pin" style={{fontSize:10}} aria-hidden="true"></i> {e.venue}</span>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Cell Groups Overview */}
      <Card>
        <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          Cell Groups Overview <Btn onClick={()=>setTab("cells")} light sm color={NAVY}>Manage</Btn>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
          {cells.map(c=>{
            const leader=members.find(m=>m.id===c.leader);
            return<div key={c.id} style={{background:"var(--color-background-secondary)",borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${NAVY}`}}>
              <div style={{fontSize:13,fontWeight:700,color:"var(--color-text-primary)"}}>{c.name}</div>
              <div style={{fontSize:11,color:"var(--color-text-secondary)",marginTop:3}}>Leader: {leader?.firstName} {leader?.lastName}</div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
                <span style={{fontSize:11,color:"var(--color-text-secondary)"}}>{c.zone}</span>
                <span style={{fontSize:11,fontWeight:700,color:NAVY}}>{c.members.length} members</span>
              </div>
            </div>;
          })}
        </div>
      </Card>
    </div>
  );
}

// ── MEMBERS ──
function Members({members,setMembers,cells,showToast}){
  const [search,setSearch]=useState("");
  const [filterDept,setFilterDept]=useState("All");
  const [filterStatus,setFilterStatus]=useState("All");
  const [showForm,setShowForm]=useState(false);
  const [selected,setSelected]=useState(null);
  const [viewMember,setViewMember]=useState(null);
  const blank={firstName:"",lastName:"",phone:"",email:"",gender:"Male",dob:"",address:"",department:"General",role:"Member",status:"Active",joinDate:today};
  const [form,setForm]=useState(blank);
  const F=k=>v=>setForm(p=>({...p,[k]:v}));

  const filtered=members.filter(m=>{
    const q=search.toLowerCase();
    return (m.firstName+" "+m.lastName+" "+m.phone+" "+m.memberId).toLowerCase().includes(q)&&
      (filterDept==="All"||m.department===filterDept)&&
      (filterStatus==="All"||m.status===filterStatus);
  });

  function openAdd(){setSelected(null);setForm(blank);setShowForm(true);}
  function openEdit(m){setSelected(m);setForm({...m});setShowForm(true);}

  function save(){
    if(!form.firstName.trim()||!form.lastName.trim())return;
    if(selected){
      setMembers(prev=>prev.map(m=>m.id===selected.id?{...form,id:m.id,memberId:m.memberId}:m));
      showToast("Member updated ✓");
    } else {
      const nextNum=String(members.length+1).padStart(3,"0");
      setMembers(prev=>[...prev,{...form,id:uid(),memberId:`RCCG-${nextNum}`}]);
      showToast("New member added ✓");
    }
    setShowForm(false);
  }

  function deactivate(id){
    setMembers(prev=>prev.map(m=>m.id===id?{...m,status:m.status==="Active"?"Inactive":"Active"}:m));
  }

  const statusColor=s=>s==="Active"?"#2e7d32":"#c62828";
  const memberCells=m=>cells.filter(c=>c.members.includes(m.id));

  return(
    <div>
      <SectionHeader title={`Members Registry`} sub={`${members.filter(m=>m.status==="Active").length} active · ${members.length} total`}
        action={<Btn onClick={openAdd} color={NAVY}><i className="ti ti-plus" aria-hidden="true"></i> Add Member</Btn>}/>

      {/* Filters */}
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <input placeholder="Search name, phone, ID…" value={search} onChange={e=>setSearch(e.target.value)}
          style={{flex:1,minWidth:200,padding:"8px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit"}}/>
        <select value={filterDept} onChange={e=>setFilterDept(e.target.value)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit"}}>
          <option>All</option>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
        </select>
        <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit"}}>
          <option>All</option><option>Active</option><option>Inactive</option>
        </select>
      </div>

      {/* Table */}
      <Card style={{padding:0,overflow:"hidden"}}>
        <div style={{display:"grid",gridTemplateColumns:"40px 1fr 110px 110px 90px 100px",background:NAVY,padding:"10px 16px",fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:700,letterSpacing:0.8}}>
          <span>#</span><span>MEMBER</span><span>DEPARTMENT</span><span>PHONE</span><span>ROLE</span><span>ACTIONS</span>
        </div>
        {filtered.length===0&&<div style={{padding:32,textAlign:"center",color:"var(--color-text-secondary)",fontSize:13}}>No members found</div>}
        {filtered.map((m,i)=>(
          <div key={m.id} style={{display:"grid",gridTemplateColumns:"40px 1fr 110px 110px 90px 100px",alignItems:"center",padding:"10px 16px",borderBottom:"0.5px solid var(--color-border-tertiary)",background:i%2===0?"transparent":"var(--color-background-secondary)"}}>
            <div style={{fontSize:11,color:"var(--color-text-secondary)"}}>{i+1}</div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <Avatar name={m.firstName} size={34} color={m.status==="Active"?NAVY:"#9e9e9e"}/>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{m.firstName} {m.lastName}</div>
                <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{m.memberId} · <span style={{color:statusColor(m.status),fontWeight:700}}>{m.status}</span></div>
              </div>
            </div>
            <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{m.department}</span>
            <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{m.phone}</span>
            <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{m.role}</span>
            <div style={{display:"flex",gap:4}}>
              <Btn onClick={()=>setViewMember(m)} sm light color={NAVY}>View</Btn>
              <Btn onClick={()=>openEdit(m)} sm light color="#2e7d32">Edit</Btn>
            </div>
          </div>
        ))}
      </Card>

      {/* Add/Edit Modal */}
      {showForm&&(
        <Modal title={selected?"Edit Member":"Add New Member"} onClose={()=>setShowForm(false)} wide>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <Inp label="First Name *" value={form.firstName} onChange={F("firstName")} placeholder="First name"/>
            <Inp label="Last Name *" value={form.lastName} onChange={F("lastName")} placeholder="Last name"/>
            <Inp label="Phone" value={form.phone} onChange={F("phone")} placeholder="08012345678"/>
            <Inp label="Email" value={form.email} onChange={F("email")} type="email" placeholder="email@example.com"/>
            <Sel label="Gender" value={form.gender} onChange={F("gender")} options={["Male","Female"]}/>
            <Inp label="Date of Birth" value={form.dob} onChange={F("dob")} type="date"/>
            <Sel label="Department" value={form.department} onChange={F("department")} options={DEPARTMENTS}/>
            <Sel label="Role" value={form.role} onChange={F("role")} options={["Member","Worker","Deacon","Deaconess","Elder","Pastor"]}/>
            <Sel label="Status" value={form.status} onChange={F("status")} options={["Active","Inactive"]}/>
            <Inp label="Join Date" value={form.joinDate} onChange={F("joinDate")} type="date"/>
          </div>
          <Inp label="Address" value={form.address} onChange={F("address")} placeholder="Full address"/>
          <div style={{display:"flex",gap:10,marginTop:8}}>
            <Btn onClick={()=>setShowForm(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={save} color={NAVY} style={{flex:1}}>{selected?"Save Changes":"Add Member"}</Btn>
          </div>
        </Modal>
      )}

      {/* View Member Modal */}
      {viewMember&&(
        <Modal title="Member Profile" onClose={()=>setViewMember(null)} wide>
          <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20,paddingBottom:16,borderBottom:"0.5px solid var(--color-border-tertiary)"}}>
            <Avatar name={viewMember.firstName} size={60} color={NAVY}/>
            <div>
              <div style={{fontSize:20,fontWeight:700,color:"var(--color-text-primary)"}}>{viewMember.firstName} {viewMember.lastName}</div>
              <div style={{fontSize:13,color:"var(--color-text-secondary)"}}>{viewMember.memberId} · {viewMember.role}</div>
              <Badge label={viewMember.status} color={statusColor(viewMember.status)}/>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[["Department",viewMember.department],["Phone",viewMember.phone],["Email",viewMember.email||"—"],["Gender",viewMember.gender],["Date of Birth",fmtDate(viewMember.dob)],["Join Date",fmtDate(viewMember.joinDate)],["Address",viewMember.address||"—"]].map(([k,v])=>(
              <div key={k} style={{background:"var(--color-background-secondary)",borderRadius:8,padding:"10px 12px"}}>
                <div style={{fontSize:10,color:"var(--color-text-secondary)",marginBottom:2}}>{k}</div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:14}}>
            <div style={{fontSize:12,fontWeight:700,color:"var(--color-text-secondary)",marginBottom:8}}>CELL GROUPS</div>
            {memberCells(viewMember).length===0?<div style={{fontSize:12,color:"var(--color-text-secondary)"}}>Not in any cell group</div>:
              memberCells(viewMember).map(c=><div key={c.id} style={{fontSize:12,padding:"4px 0",color:"var(--color-text-primary)"}}><i className="ti ti-home-heart" style={{fontSize:12}} aria-hidden="true"></i> {c.name} ({c.zone})</div>)}
          </div>
          <div style={{display:"flex",gap:10,marginTop:16}}>
            <Btn onClick={()=>{openEdit(viewMember);setViewMember(null);}} light color={NAVY} style={{flex:1}}>Edit Profile</Btn>
            <Btn onClick={()=>{deactivate(viewMember.id);setViewMember(null);showToast("Status updated");}} color={viewMember.status==="Active"?RED:GREEN} style={{flex:1}}>{viewMember.status==="Active"?"Deactivate":"Reactivate"}</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── ATTENDANCE ──
function Attendance({members,sessions,setSessions,showToast}){
  const [activeSession,setActiveSession]=useState(sessions[0]?.id);
  const [search,setSearch]=useState("");
  const [filterDept,setFilterDept]=useState("All");
  const [showNewSession,setShowNewSession]=useState(false);
  const [showFT,setShowFT]=useState(false);
  const [newSess,setNewSess]=useState({service:"Sunday Service",date:today});
  const [ft,setFt]=useState({name:"",phone:"",address:"",howHeard:""});

  const session=sessions.find(s=>s.id===activeSession)||sessions[0];
  const presentIds=new Set(session?.records?.map(r=>r.memberId)||[]);

  function clockIn(memberId){
    setSessions(prev=>prev.map(s=>{
      if(s.id!==activeSession)return s;
      if(s.records.find(r=>r.memberId===memberId))return s;
      return{...s,records:[...s.records,{memberId,timeIn:new Date().toISOString(),timeOut:null}]};
    }));
    showToast("Checked in ✓");
  }
  function clockOut(memberId){
    setSessions(prev=>prev.map(s=>{
      if(s.id!==activeSession)return s;
      return{...s,records:s.records.map(r=>r.memberId===memberId?{...r,timeOut:new Date().toISOString()}:r)};
    }));
    showToast("Checked out");
  }
  function createSession(){
    const id=uid();
    setSessions(prev=>[{id,service:newSess.service,date:newSess.date,records:[]},...prev]);
    setActiveSession(id);
    setShowNewSession(false);
    showToast("New session started");
  }
  function regFirstTimer(){
    if(!ft.name.trim())return;
    const id="ft_"+uid();
    setSessions(prev=>prev.map(s=>{
      if(s.id!==activeSession)return s;
      return{...s,records:[...s.records,{memberId:id,firstName:ft.name,phone:ft.phone,isFirstTimer:true,timeIn:new Date().toISOString(),timeOut:null}]};
    }));
    setFt({name:"",phone:"",address:"",howHeard:""});
    setShowFT(false);
    showToast("First-timer registered ✓");
  }

  const filtered=members.filter(m=>{
    const q=search.toLowerCase();
    return (m.firstName+" "+m.lastName+" "+m.phone).toLowerCase().includes(q)&&
      (filterDept==="All"||m.department===filterDept);
  });

  const deptStats=DEPARTMENTS.map(dept=>{
    const dm=members.filter(m=>m.department===dept);
    return{dept,total:dm.length,present:dm.filter(m=>presentIds.has(m.id)).length};
  }).filter(d=>d.total>0);

  const firstTimers=session?.records?.filter(r=>r.isFirstTimer)||[];

  function handlePrint(){
    const win=window.open("","_blank");
    const rows=members.map((m,i)=>{
      const rec=session?.records?.find(r=>r.memberId===m.id);
      return`<tr><td>${i+1}</td><td><b>${m.firstName} ${m.lastName}</b></td><td>${m.phone}</td><td>${m.department}</td><td>${fmtTime(rec?.timeIn)}</td><td>${fmtTime(rec?.timeOut)}</td><td><span class="${rec?"p":"a"}">${rec?"PRESENT":"ABSENT"}</span></td></tr>`;
    }).join("");
    win.document.write(`<!DOCTYPE html><html><head><title>Attendance</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Georgia,serif;padding:30px}h1{font-size:18px;color:#0d1f6e}.meta{font-size:12px;color:#666;margin:4px 0 16px}table{width:100%;border-collapse:collapse;font-size:12px}th{background:#0d1f6e;color:white;padding:7px 10px;text-align:left}td{padding:6px 10px;border-bottom:1px solid #eee}tr:nth-child(even)td{background:#f8f8f8}.p{background:#e8f5e9;color:#1b5e20;padding:1px 7px;border-radius:8px;font-size:10px;font-weight:700}.a{background:#fce4ec;color:#880e4f;padding:1px 7px;border-radius:8px;font-size:10px;font-weight:700}</style></head><body><h1>RCCG — ${session?.service||""} Attendance Register</h1><div class="meta">${fmtDate(session?.date)} · Present: ${presentIds.size} · Absent: ${members.length-presentIds.size}</div><table><thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Dept</th><th>Time In</th><th>Time Out</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table><div style="margin-top:32px;display:flex;gap:60px"><div style="border-top:1px solid #333;width:160px;padding-top:4px;font-size:11px">Pastor / HOD</div><div style="border-top:1px solid #333;width:160px;padding-top:4px;font-size:11px">Secretary</div></div></body></html>`);
    win.document.close();win.print();
  }

  return(
    <div>
      <SectionHeader title="Attendance Tracking" sub={`Session: ${session?.service||"—"} · ${fmtDate(session?.date)}`}
        action={<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <Btn onClick={()=>setShowFT(true)} color={GOLD} style={{color:NAVY}}>⭐ First Timer</Btn>
          <Btn onClick={()=>setShowNewSession(true)} color={NAVY}>+ New Session</Btn>
          <Btn onClick={handlePrint} light color={NAVY}><i className="ti ti-printer" aria-hidden="true"></i> Print</Btn>
        </div>}/>

      {/* Session picker */}
      {sessions.length>1&&(
        <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto",paddingBottom:4}}>
          {sessions.map(s=>(
            <button key={s.id} onClick={()=>setActiveSession(s.id)} style={{padding:"6px 14px",borderRadius:20,border:`1.5px solid ${s.id===activeSession?NAVY:"var(--color-border-secondary)"}`,background:s.id===activeSession?NAVY:"transparent",color:s.id===activeSession?"white":"var(--color-text-secondary)",fontSize:12,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"}}>
              {s.service} · {fmtDate(s.date)}
            </button>
          ))}
        </div>
      )}

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:16}}>
        <StatCard label="Total Members" val={members.length} icon="ti-users" color={NAVY}/>
        <StatCard label="Present" val={presentIds.size} icon="ti-check" color="#2e7d32"/>
        <StatCard label="Absent" val={members.length-presentIds.size} icon="ti-x" color={RED}/>
        <StatCard label="First Timers" val={firstTimers.length} icon="ti-star" color="#e65100"/>
        <StatCard label="Checked Out" val={session?.records?.filter(r=>r.timeOut).length||0} icon="ti-logout" color="#6a1b9a"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 280px",gap:16}}>
        {/* Main list */}
        <div>
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            <input placeholder="Search member…" value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,padding:"8px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit"}}/>
            <select value={filterDept} onChange={e=>setFilterDept(e.target.value)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit"}}>
              <option>All</option>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
          <Card style={{padding:0,overflow:"hidden"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 90px 80px 80px 88px",background:NAVY,padding:"9px 14px",fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:700,letterSpacing:0.8}}>
              <span>MEMBER</span><span>DEPT</span><span>TIME IN</span><span>TIME OUT</span><span style={{textAlign:"center"}}>ACTION</span>
            </div>
            {filtered.map((m,i)=>{
              const rec=session?.records?.find(r=>r.memberId===m.id);
              const present=!!rec;
              return(
                <div key={m.id} style={{display:"grid",gridTemplateColumns:"1fr 90px 80px 80px 88px",alignItems:"center",padding:"9px 14px",borderBottom:"0.5px solid var(--color-border-tertiary)",background:present?"rgba(46,125,50,0.04)":"transparent"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <Avatar name={m.firstName} size={30} color={present?"#2e7d32":"#bbb"}/>
                    <div>
                      <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{m.firstName} {m.lastName}</div>
                      <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{m.phone}</div>
                    </div>
                  </div>
                  <span style={{fontSize:11,color:"var(--color-text-secondary)"}}>{m.department}</span>
                  <span style={{fontSize:11,color:present?"#2e7d32":"var(--color-text-secondary)",fontWeight:present?600:400}}>{fmtTime(rec?.timeIn)}</span>
                  <span style={{fontSize:11,color:rec?.timeOut?"#c62828":"var(--color-text-secondary)"}}>{fmtTime(rec?.timeOut)}</span>
                  <div style={{display:"flex",justifyContent:"center"}}>
                    {!present?<Btn onClick={()=>clockIn(m.id)} sm color={NAVY}>Check In</Btn>
                      :!rec?.timeOut?<Btn onClick={()=>clockOut(m.id)} sm color={RED}>Check Out</Btn>
                      :<span style={{fontSize:11,color:"#aaa"}}>✓ Done</span>}
                  </div>
                </div>
              );
            })}
          </Card>

          {/* First timers in session */}
          {firstTimers.length>0&&(
            <Card style={{marginTop:14}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:10,color:"var(--color-text-primary)"}}>⭐ First Timers This Session</div>
              {firstTimers.map((r,i)=>(
                <div key={r.memberId} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary)"}}>
                  <span style={{fontSize:13,color:"var(--color-text-primary)"}}>{i+1}. {r.firstName||"Visitor"}</span>
                  <span style={{fontSize:11,color:"var(--color-text-secondary)"}}>{r.phone} · {fmtTime(r.timeIn)}</span>
                </div>
              ))}
            </Card>
          )}
        </div>

        {/* Dept breakdown */}
        <div>
          <Card>
            <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:"var(--color-text-primary)"}}>By Department</div>
            {deptStats.map(d=>{
              const pct=d.total?Math.round(d.present/d.total*100):0;
              const col=pct>=75?"#2e7d32":pct>=50?"#e65100":RED;
              return(
                <div key={d.dept} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                    <span style={{color:"var(--color-text-primary)",fontWeight:600}}>{d.dept}</span>
                    <span style={{color:"var(--color-text-secondary)"}}>{d.present}/{d.total}</span>
                  </div>
                  <div style={{height:6,background:"var(--color-background-secondary)",borderRadius:3,overflow:"hidden"}}>
                    <div style={{height:"100%",width:pct+"%",background:col,borderRadius:3}}/>
                  </div>
                  <div style={{fontSize:10,color:col,fontWeight:700,marginTop:2}}>{pct}%</div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>

      {showNewSession&&(
        <Modal title="Start New Session" onClose={()=>setShowNewSession(false)}>
          <Sel label="Service Type" value={newSess.service} onChange={v=>setNewSess(p=>({...p,service:v}))} options={SERVICES}/>
          <Inp label="Date" value={newSess.date} onChange={v=>setNewSess(p=>({...p,date:v}))} type="date"/>
          <div style={{display:"flex",gap:10,marginTop:8}}>
            <Btn onClick={()=>setShowNewSession(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={createSession} color={NAVY} style={{flex:1}}>Start Session</Btn>
          </div>
        </Modal>
      )}

      {showFT&&(
        <Modal title="Register First Timer" onClose={()=>setShowFT(false)}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,padding:"10px 12px",background:`${GOLD}22`,borderRadius:8}}>
            <RCCGLogo size={36}/><div style={{fontSize:12,color:"var(--color-text-secondary)"}}>Welcome them to God's family! They'll be auto checked-in.</div>
          </div>
          <Inp label="Full Name *" value={ft.name} onChange={v=>setFt(p=>({...p,name:v}))} placeholder="Visitor's full name"/>
          <Inp label="Phone" value={ft.phone} onChange={v=>setFt(p=>({...p,phone:v}))} placeholder="08012345678"/>
          <Inp label="Home Address" value={ft.address} onChange={v=>setFt(p=>({...p,address:v}))} placeholder="Street, area..."/>
          <Inp label="How did they hear about us?" value={ft.howHeard} onChange={v=>setFt(p=>({...p,howHeard:v}))} placeholder="Friend, social media, flyer..."/>
          <div style={{display:"flex",gap:10,marginTop:8}}>
            <Btn onClick={()=>setShowFT(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={regFirstTimer} color={GOLD} style={{flex:1,color:NAVY}}>Register & Check In</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── FINANCE ──
function Finance({members,finance,setFinance,expenses,setExpenses,showToast}){
  const [activeTab,setActiveTab]=useState("income");
  const [showIncome,setShowIncome]=useState(false);
  const [showExpense,setShowExpense]=useState(false);
  const [incForm,setIncForm]=useState({type:"Tithe",amount:"",memberId:"",date:today,note:"",service:"Sunday Service"});
  const [expForm,setExpForm]=useState({category:"Utilities",amount:"",date:today,description:"",approvedBy:""});

  const totalIncome=finance.reduce((a,f)=>a+Number(f.amount),0);
  const totalExpenses=expenses.reduce((a,x)=>a+Number(x.amount),0);
  const balance=totalIncome-totalExpenses;

  const byType=OFFERING_TYPES.map(t=>({type:t,total:finance.filter(f=>f.type===t).reduce((a,f)=>a+Number(f.amount),0)})).filter(t=>t.total>0);

  function saveIncome(){
    if(!incForm.amount||!incForm.memberId)return;
    setFinance(prev=>[{...incForm,id:uid()},...prev]);
    setShowIncome(false);
    setIncForm({type:"Tithe",amount:"",memberId:"",date:today,note:"",service:"Sunday Service"});
    showToast("Income recorded ✓");
  }
  function saveExpense(){
    if(!expForm.amount||!expForm.description)return;
    setExpenses(prev=>[{...expForm,id:uid()},...prev]);
    setShowExpense(false);
    setExpForm({category:"Utilities",amount:"",date:today,description:"",approvedBy:""});
    showToast("Expense recorded ✓");
  }

  return(
    <div>
      <SectionHeader title="Finance & Offerings" sub="Tithes, offerings, and expense management"
        action={<div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>setShowIncome(true)} color={GREEN}>+ Record Income</Btn>
          <Btn onClick={()=>setShowExpense(true)} color={RED}>+ Record Expense</Btn>
        </div>}/>

      {/* Summary cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:20}}>
        <StatCard label="Total Income" val={fmtMoney(totalIncome)} icon="ti-trending-up" color={GREEN}/>
        <StatCard label="Total Expenses" val={fmtMoney(totalExpenses)} icon="ti-trending-down" color={RED}/>
        <StatCard label="Balance" val={fmtMoney(balance)} icon="ti-currency-naira" color={balance>=0?GREEN:RED}/>
        <StatCard label="Total Transactions" val={finance.length+expenses.length} icon="ti-receipt" color={NAVY}/>
      </div>

      {/* Income by type */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:16}}>
        <Card>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:12}}>Income Breakdown</div>
          {byType.map(t=>{
            const pct=totalIncome?Math.round(t.total/totalIncome*100):0;
            return(
              <div key={t.type} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                  <span style={{color:"var(--color-text-primary)",fontWeight:600}}>{t.type}</span>
                  <span style={{fontWeight:700,color:GREEN}}>{fmtMoney(t.total)} <span style={{color:"var(--color-text-secondary)",fontWeight:400}}>({pct}%)</span></span>
                </div>
                <div style={{height:6,background:"var(--color-background-secondary)",borderRadius:3}}><div style={{height:"100%",width:pct+"%",background:GREEN,borderRadius:3}}/></div>
              </div>
            );
          })}
        </Card>
        <Card>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:12}}>Expense Categories</div>
          {[...new Set(expenses.map(e=>e.category))].map(cat=>{
            const total=expenses.filter(e=>e.category===cat).reduce((a,e)=>a+Number(e.amount),0);
            const pct=totalExpenses?Math.round(total/totalExpenses*100):0;
            return(
              <div key={cat} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                  <span style={{color:"var(--color-text-primary)",fontWeight:600}}>{cat}</span>
                  <span style={{fontWeight:700,color:RED}}>{fmtMoney(total)}</span>
                </div>
                <div style={{height:6,background:"var(--color-background-secondary)",borderRadius:3}}><div style={{height:"100%",width:pct+"%",background:RED,borderRadius:3}}/></div>
              </div>
            );
          })}
        </Card>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:0,borderBottom:"0.5px solid var(--color-border-tertiary)",marginBottom:14}}>
        {[["income","Income Ledger"],["expenses","Expense Ledger"]].map(([k,l])=>(
          <button key={k} onClick={()=>setActiveTab(k)} style={{padding:"9px 18px",background:"transparent",border:"none",borderBottom:activeTab===k?`2px solid ${NAVY}`:"2px solid transparent",color:activeTab===k?NAVY:"var(--color-text-secondary)",fontWeight:activeTab===k?700:400,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>{l}</button>
        ))}
      </div>

      {activeTab==="income"&&(
        <Card style={{padding:0,overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 120px 100px",background:NAVY,padding:"10px 14px",fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:700,letterSpacing:0.7}}>
            <span>MEMBER</span><span>TYPE</span><span>DATE</span><span>SERVICE</span><span style={{textAlign:"right"}}>AMOUNT</span>
          </div>
          {[...finance].sort((a,b)=>b.date.localeCompare(a.date)).map((f,i)=>{
            const m=members.find(x=>x.id===f.memberId);
            return(
              <div key={f.id} style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 120px 100px",alignItems:"center",padding:"9px 14px",borderBottom:"0.5px solid var(--color-border-tertiary)",background:i%2?"var(--color-background-secondary)":"transparent"}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <Avatar name={m?.firstName||"?"} size={28} color={NAVY}/>
                  <div>
                    <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{m?`${m.firstName} ${m.lastName}`:"Anonymous"}</div>
                    {f.note&&<div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{f.note}</div>}
                  </div>
                </div>
                <Badge label={f.type} color={GREEN}/>
                <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{fmtDate(f.date)}</span>
                <span style={{fontSize:11,color:"var(--color-text-secondary)"}}>{f.service}</span>
                <span style={{fontSize:13,fontWeight:700,color:GREEN,textAlign:"right"}}>{fmtMoney(f.amount)}</span>
              </div>
            );
          })}
          <div style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 120px 100px",padding:"10px 14px",background:`${NAVY}11`}}>
            <span style={{fontSize:13,fontWeight:700,color:"var(--color-text-primary)"}}>TOTAL</span>
            <span/><span/><span/>
            <span style={{fontSize:14,fontWeight:700,color:GREEN,textAlign:"right"}}>{fmtMoney(totalIncome)}</span>
          </div>
        </Card>
      )}

      {activeTab==="expenses"&&(
        <Card style={{padding:0,overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 1fr 100px",background:RED,padding:"10px 14px",fontSize:11,color:"rgba(255,255,255,0.9)",fontWeight:700,letterSpacing:0.7}}>
            <span>DESCRIPTION</span><span>CATEGORY</span><span>DATE</span><span>APPROVED BY</span><span style={{textAlign:"right"}}>AMOUNT</span>
          </div>
          {[...expenses].sort((a,b)=>b.date.localeCompare(a.date)).map((x,i)=>{
            const approver=members.find(m=>m.id===x.approvedBy);
            return(
              <div key={x.id} style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 1fr 100px",alignItems:"center",padding:"9px 14px",borderBottom:"0.5px solid var(--color-border-tertiary)",background:i%2?"var(--color-background-secondary)":"transparent"}}>
                <span style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{x.description}</span>
                <Badge label={x.category} color={RED}/>
                <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{fmtDate(x.date)}</span>
                <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{approver?`${approver.firstName} ${approver.lastName}`:"—"}</span>
                <span style={{fontSize:13,fontWeight:700,color:RED,textAlign:"right"}}>{fmtMoney(x.amount)}</span>
              </div>
            );
          })}
          <div style={{display:"grid",gridTemplateColumns:"1fr 120px 100px 1fr 100px",padding:"10px 14px",background:`${RED}11`}}>
            <span style={{fontSize:13,fontWeight:700,color:"var(--color-text-primary)"}}>TOTAL</span>
            <span/><span/><span/>
            <span style={{fontSize:14,fontWeight:700,color:RED,textAlign:"right"}}>{fmtMoney(totalExpenses)}</span>
          </div>
        </Card>
      )}

      {showIncome&&(
        <Modal title="Record Income" onClose={()=>setShowIncome(false)}>
          <Sel label="Offering Type" value={incForm.type} onChange={v=>setIncForm(p=>({...p,type:v}))} options={OFFERING_TYPES}/>
          <Sel label="Member" value={incForm.memberId} onChange={v=>setIncForm(p=>({...p,memberId:v}))} options={[{value:"",label:"Select member…"},...members.map(m=>({value:m.id,label:`${m.firstName} ${m.lastName}`}))]}/>
          <Inp label="Amount (₦) *" value={incForm.amount} onChange={v=>setIncForm(p=>({...p,amount:v}))} type="number" placeholder="e.g. 50000"/>
          <Sel label="Service" value={incForm.service} onChange={v=>setIncForm(p=>({...p,service:v}))} options={SERVICES}/>
          <Inp label="Date" value={incForm.date} onChange={v=>setIncForm(p=>({...p,date:v}))} type="date"/>
          <Inp label="Note" value={incForm.note} onChange={v=>setIncForm(p=>({...p,note:v}))} placeholder="Optional note"/>
          <div style={{display:"flex",gap:10,marginTop:8}}>
            <Btn onClick={()=>setShowIncome(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={saveIncome} color={GREEN} style={{flex:1}}>Save Income</Btn>
          </div>
        </Modal>
      )}

      {showExpense&&(
        <Modal title="Record Expense" onClose={()=>setShowExpense(false)}>
          <Sel label="Category" value={expForm.category} onChange={v=>setExpForm(p=>({...p,category:v}))} options={["Utilities","Welfare","Media","Maintenance","Transport","Stationery","Events","Miscellaneous"]}/>
          <Inp label="Description *" value={expForm.description} onChange={v=>setExpForm(p=>({...p,description:v}))} placeholder="What was this expense for?"/>
          <Inp label="Amount (₦) *" value={expForm.amount} onChange={v=>setExpForm(p=>({...p,amount:v}))} type="number" placeholder="e.g. 25000"/>
          <Inp label="Date" value={expForm.date} onChange={v=>setExpForm(p=>({...p,date:v}))} type="date"/>
          <Sel label="Approved By" value={expForm.approvedBy} onChange={v=>setExpForm(p=>({...p,approvedBy:v}))} options={[{value:"",label:"Select approver…"},...members.filter(m=>["Pastor","Elder","Deacon"].includes(m.role)).map(m=>({value:m.id,label:`${m.firstName} ${m.lastName}`}))]}/>
          <div style={{display:"flex",gap:10,marginTop:8}}>
            <Btn onClick={()=>setShowExpense(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={saveExpense} color={RED} style={{flex:1}}>Save Expense</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── CELL GROUPS ──
function Cells({members,cells,setCells,showToast}){
  const [showForm,setShowForm]=useState(false);
  const [selected,setSelected]=useState(null);
  const [viewCell,setViewCell]=useState(null);
  const blank={name:"",leader:"",zone:"Zone A",meetingDay:"Tuesday",meetingTime:"18:00",address:"",members:[],phone:""};
  const [form,setForm]=useState(blank);
  const F=k=>v=>setForm(p=>({...p,[k]:v}));

  function openAdd(){setSelected(null);setForm(blank);setShowForm(true);}
  function openEdit(c){setSelected(c);setForm({...c});setShowForm(true);}
  function save(){
    if(!form.name.trim())return;
    if(selected){setCells(prev=>prev.map(c=>c.id===selected.id?{...form,id:c.id}:c));showToast("Cell group updated ✓");}
    else{setCells(prev=>[...prev,{...form,id:uid()}]);showToast("Cell group created ✓");}
    setShowForm(false);
  }
  function toggleMember(mid){
    setForm(p=>({...p,members:p.members.includes(mid)?p.members.filter(x=>x!==mid):[...p.members,mid]}));
  }

  return(
    <div>
      <SectionHeader title="Cell Groups" sub={`${cells.length} groups · ${cells.reduce((a,c)=>a+c.members.length,0)} total members`}
        action={<Btn onClick={openAdd} color={NAVY}>+ New Cell Group</Btn>}/>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:14}}>
        {cells.map(c=>{
          const leader=members.find(m=>m.id===c.leader);
          const cellMembers=members.filter(m=>c.members.includes(m.id));
          return(
            <Card key={c.id} style={{borderTop:`3px solid ${NAVY}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div>
                  <div style={{fontSize:16,fontWeight:700,color:"var(--color-text-primary)"}}>{c.name}</div>
                  <Badge label={c.zone} color={NAVY}/>
                </div>
                <div style={{display:"flex",gap:6}}>
                  <Btn onClick={()=>setViewCell(c)} sm light color={NAVY}>View</Btn>
                  <Btn onClick={()=>openEdit(c)} sm light color="#2e7d32">Edit</Btn>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                {[["Leader",leader?`${leader.firstName} ${leader.lastName}`:"Not assigned"],
                  ["Members",`${c.members.length} members`],
                  ["Meeting",`${c.meetingDay}s ${c.meetingTime}`],
                  ["Phone",c.phone||"—"]].map(([k,v])=>(
                  <div key={k} style={{background:"var(--color-background-secondary)",borderRadius:6,padding:"6px 8px"}}>
                    <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{k}</div>
                    <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:-4}}>
                {cellMembers.slice(0,6).map(m=><div key={m.id} style={{width:26,height:26,borderRadius:"50%",background:NAVY,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,marginLeft:i=>i===0?0:-8,border:"2px solid var(--color-background-primary)"}}>{m.firstName.charAt(0)}</div>)}
                {cellMembers.length>6&&<div style={{width:26,height:26,borderRadius:"50%",background:"#ccc",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,border:"2px solid var(--color-background-primary)"}}>+{cellMembers.length-6}</div>}
              </div>
            </Card>
          );
        })}
      </div>

      {showForm&&(
        <Modal title={selected?"Edit Cell Group":"Create Cell Group"} onClose={()=>setShowForm(false)} wide>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <Inp label="Cell Group Name *" value={form.name} onChange={F("name")} placeholder="e.g. Gideon's Army"/>
            <Sel label="Zone" value={form.zone} onChange={F("zone")} options={CELL_ZONES}/>
            <Sel label="Cell Leader" value={form.leader} onChange={F("leader")} options={[{value:"",label:"Select leader…"},...members.map(m=>({value:m.id,label:`${m.firstName} ${m.lastName}`}))]}/>
            <Inp label="Contact Phone" value={form.phone} onChange={F("phone")} placeholder="08012345678"/>
            <Sel label="Meeting Day" value={form.meetingDay} onChange={F("meetingDay")} options={["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]}/>
            <Inp label="Meeting Time" value={form.meetingTime} onChange={F("meetingTime")} type="time"/>
          </div>
          <Inp label="Meeting Address" value={form.address} onChange={F("address")} placeholder="Venue address"/>
          <div style={{marginBottom:12}}>
            <label style={{fontSize:11,color:"var(--color-text-secondary)",display:"block",marginBottom:8,fontWeight:600}}>MEMBERS ({form.members.length} selected)</label>
            <div style={{maxHeight:180,overflowY:"auto",border:"1px solid var(--color-border-secondary)",borderRadius:8,padding:8}}>
              {members.map(m=>(
                <div key={m.id} onClick={()=>toggleMember(m.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"5px 8px",borderRadius:6,cursor:"pointer",background:form.members.includes(m.id)?`${NAVY}11`:"transparent",marginBottom:2}}>
                  <div style={{width:16,height:16,borderRadius:3,border:`1.5px solid ${form.members.includes(m.id)?NAVY:"var(--color-border-secondary)"}`,background:form.members.includes(m.id)?NAVY:"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    {form.members.includes(m.id)&&<span style={{color:"white",fontSize:10}}>✓</span>}
                  </div>
                  <Avatar name={m.firstName} size={22} color={NAVY}/>
                  <span style={{fontSize:12,color:"var(--color-text-primary)"}}>{m.firstName} {m.lastName}</span>
                  <span style={{fontSize:11,color:"var(--color-text-secondary)",marginLeft:"auto"}}>{m.department}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <Btn onClick={()=>setShowForm(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={save} color={NAVY} style={{flex:1}}>{selected?"Save Changes":"Create Cell Group"}</Btn>
          </div>
        </Modal>
      )}

      {viewCell&&(()=>{
        const leader=members.find(m=>m.id===viewCell.leader);
        const cellMembers=members.filter(m=>viewCell.members.includes(m.id));
        return(
          <Modal title={viewCell.name} onClose={()=>setViewCell(null)} wide>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
              {[["Zone",viewCell.zone],["Leader",leader?`${leader.firstName} ${leader.lastName}`:"—"],["Meeting",`${viewCell.meetingDay}s at ${viewCell.meetingTime}`],["Venue",viewCell.address||"—"],["Phone",viewCell.phone||"—"],["Total Members",viewCell.members.length]].map(([k,v])=>(
                <div key={k} style={{background:"var(--color-background-secondary)",borderRadius:8,padding:"10px 12px"}}>
                  <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{k}</div>
                  <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{fontWeight:700,fontSize:13,color:"var(--color-text-primary)",marginBottom:8}}>Members</div>
            <div style={{display:"grid",gap:6}}>
              {cellMembers.map(m=>(
                <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"6px 10px",background:"var(--color-background-secondary)",borderRadius:8}}>
                  <Avatar name={m.firstName} size={28} color={NAVY}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{m.firstName} {m.lastName}</div>
                    <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{m.phone} · {m.department}</div>
                  </div>
                  {m.id===viewCell.leader&&<Badge label="Leader" color={NAVY}/>}
                </div>
              ))}
            </div>
          </Modal>
        );
      })()}
    </div>
  );
}

// ── EVENTS ──
function Events({members,events,setEvents,showToast}){
  const [showForm,setShowForm]=useState(false);
  const [selected,setSelected]=useState(null);
  const [viewEvent,setViewEvent]=useState(null);
  const blank={title:"",type:"Conference",date:today,endDate:today,time:"09:00",venue:"",description:"",status:"Upcoming",budget:"",spent:"",registrations:[]};
  const [form,setForm]=useState(blank);
  const F=k=>v=>setForm(p=>({...p,[k]:v}));

  function openAdd(){setSelected(null);setForm(blank);setShowForm(true);}
  function openEdit(e){setSelected(e);setForm({...e});setShowForm(true);}
  function save(){
    if(!form.title.trim())return;
    if(selected){setEvents(prev=>prev.map(e=>e.id===selected.id?{...form,id:e.id}:e));showToast("Event updated ✓");}
    else{setEvents(prev=>[{...form,id:uid()},...prev]);showToast("Event created ✓");}
    setShowForm(false);
  }
  function register(eventId,memberId){
    setEvents(prev=>prev.map(e=>{
      if(e.id!==eventId)return e;
      if(e.registrations.includes(memberId))return{...e,registrations:e.registrations.filter(r=>r!==memberId)};
      return{...e,registrations:[...e.registrations,memberId]};
    }));
  }

  const statusColor=s=>s==="Upcoming"?"#1565c0":s==="Completed"?GREEN:RED;
  const upcoming=events.filter(e=>e.status==="Upcoming");
  const past=events.filter(e=>e.status!=="Upcoming");

  return(
    <div>
      <SectionHeader title="Events Management" sub={`${upcoming.length} upcoming · ${past.length} past events`}
        action={<Btn onClick={openAdd} color={NAVY}>+ Create Event</Btn>}/>

      {upcoming.length>0&&(
        <>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:10}}>Upcoming Events</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14,marginBottom:20}}>
            {upcoming.map(e=>{
              const budget=Number(e.budget||0), spent=Number(e.spent||0);
              const pct=budget?Math.round(spent/budget*100):0;
              return(
                <Card key={e.id} style={{borderTop:`3px solid #1565c0`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div>
                      <div style={{fontSize:15,fontWeight:700,color:"var(--color-text-primary)",marginBottom:3}}>{e.title}</div>
                      <div style={{display:"flex",gap:6}}>
                        <Badge label={e.type} color="#1565c0"/>
                        <Badge label={e.status} color={statusColor(e.status)}/>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:4}}>
                      <Btn onClick={()=>setViewEvent(e)} sm light color={NAVY}>Details</Btn>
                      <Btn onClick={()=>openEdit(e)} sm light color="#2e7d32">Edit</Btn>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                    <div style={{background:"var(--color-background-secondary)",borderRadius:6,padding:"6px 8px"}}>
                      <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>Date</div>
                      <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{fmtDate(e.date)}</div>
                    </div>
                    <div style={{background:"var(--color-background-secondary)",borderRadius:6,padding:"6px 8px"}}>
                      <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>Venue</div>
                      <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{e.venue||"TBD"}</div>
                    </div>
                    <div style={{background:"var(--color-background-secondary)",borderRadius:6,padding:"6px 8px"}}>
                      <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>Registrations</div>
                      <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{e.registrations.length} signed up</div>
                    </div>
                    <div style={{background:"var(--color-background-secondary)",borderRadius:6,padding:"6px 8px"}}>
                      <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>Budget</div>
                      <div style={{fontSize:12,fontWeight:600,color:"var(--color-text-primary)"}}>{budget?fmtMoney(budget):"—"}</div>
                    </div>
                  </div>
                  {budget>0&&(
                    <div>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:3}}>
                        <span style={{color:"var(--color-text-secondary)"}}>Budget used</span>
                        <span style={{fontWeight:700,color:pct>80?RED:GREEN}}>{pct}%</span>
                      </div>
                      <div style={{height:6,background:"var(--color-background-secondary)",borderRadius:3}}><div style={{height:"100%",width:Math.min(pct,100)+"%",background:pct>80?RED:GREEN,borderRadius:3}}/></div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </>
      )}

      {past.length>0&&(
        <>
          <div style={{fontWeight:700,fontSize:14,color:"var(--color-text-primary)",marginBottom:10}}>Past Events</div>
          <Card style={{padding:0,overflow:"hidden"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 100px 100px 100px 80px 80px",background:"#555",padding:"10px 14px",fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:700,letterSpacing:0.7}}>
              <span>EVENT</span><span>TYPE</span><span>DATE</span><span>VENUE</span><span>REG.</span><span>STATUS</span>
            </div>
            {past.map((e,i)=>(
              <div key={e.id} onClick={()=>setViewEvent(e)} style={{display:"grid",gridTemplateColumns:"1fr 100px 100px 100px 80px 80px",alignItems:"center",padding:"10px 14px",borderBottom:"0.5px solid var(--color-border-tertiary)",cursor:"pointer",background:i%2?"var(--color-background-secondary)":"transparent"}}>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{e.title}</div>
                  <div style={{fontSize:11,color:"var(--color-text-secondary)"}}>{e.description?.slice(0,40)}…</div>
                </div>
                <Badge label={e.type} color="#555"/>
                <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{fmtDate(e.date)}</span>
                <span style={{fontSize:12,color:"var(--color-text-secondary)"}}>{e.venue||"—"}</span>
                <span style={{fontSize:12,fontWeight:700,color:NAVY}}>{e.registrations.length}</span>
                <Badge label={e.status} color={statusColor(e.status)}/>
              </div>
            ))}
          </Card>
        </>
      )}

      {showForm&&(
        <Modal title={selected?"Edit Event":"Create New Event"} onClose={()=>setShowForm(false)} wide>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
            <Inp label="Event Title *" value={form.title} onChange={F("title")} placeholder="Event name"/>
            <Sel label="Type" value={form.type} onChange={F("type")} options={EVENT_TYPES}/>
            <Inp label="Start Date" value={form.date} onChange={F("date")} type="date"/>
            <Inp label="End Date" value={form.endDate} onChange={F("endDate")} type="date"/>
            <Inp label="Time" value={form.time} onChange={F("time")} type="time"/>
            <Inp label="Venue" value={form.venue} onChange={F("venue")} placeholder="Location / hall"/>
            <Inp label="Budget (₦)" value={form.budget} onChange={F("budget")} type="number" placeholder="e.g. 500000"/>
            <Inp label="Amount Spent (₦)" value={form.spent} onChange={F("spent")} type="number" placeholder="e.g. 120000"/>
          </div>
          <Sel label="Status" value={form.status} onChange={F("status")} options={["Upcoming","Ongoing","Completed","Cancelled"]}/>
          <div style={{marginBottom:12}}>
            <label style={{fontSize:11,color:"var(--color-text-secondary)",fontWeight:600,display:"block",marginBottom:4}}>Description</label>
            <textarea value={form.description} onChange={e=>F("description")(e.target.value)} placeholder="Event description..." style={{width:"100%",padding:"9px 12px",borderRadius:8,border:"1px solid var(--color-border-secondary)",background:"var(--color-background-primary)",color:"var(--color-text-primary)",fontSize:13,fontFamily:"inherit",resize:"vertical",minHeight:70,boxSizing:"border-box"}}/>
          </div>
          <div style={{display:"flex",gap:10}}>
            <Btn onClick={()=>setShowForm(false)} light color={NAVY} style={{flex:1}}>Cancel</Btn>
            <Btn onClick={save} color={NAVY} style={{flex:1}}>{selected?"Save Changes":"Create Event"}</Btn>
          </div>
        </Modal>
      )}

      {viewEvent&&(
        <Modal title={viewEvent.title} onClose={()=>setViewEvent(null)} wide>
          <div style={{display:"flex",gap:8,marginBottom:14}}>
            <Badge label={viewEvent.type} color="#1565c0"/>
            <Badge label={viewEvent.status} color={statusColor(viewEvent.status)}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
            {[["Start",fmtDate(viewEvent.date)],["End",fmtDate(viewEvent.endDate)],["Time",viewEvent.time],["Venue",viewEvent.venue||"TBD"],["Budget",viewEvent.budget?fmtMoney(viewEvent.budget):"—"],["Spent",viewEvent.spent?fmtMoney(viewEvent.spent):"—"]].map(([k,v])=>(
              <div key={k} style={{background:"var(--color-background-secondary)",borderRadius:8,padding:"10px 12px"}}>
                <div style={{fontSize:10,color:"var(--color-text-secondary)"}}>{k}</div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--color-text-primary)"}}>{v}</div>
              </div>
            ))}
          </div>
          {viewEvent.description&&<p style={{fontSize:13,color:"var(--color-text-secondary)",marginBottom:14}}>{viewEvent.description}</p>}
          <div style={{fontWeight:700,fontSize:13,color:"var(--color-text-primary)",marginBottom:8}}>Registrations ({viewEvent.registrations.length})</div>
          <div style={{maxHeight:200,overflowY:"auto",border:"1px solid var(--color-border-secondary)",borderRadius:8}}>
            {members.map(m=>(
              <div key={m.id} onClick={()=>register(viewEvent.id,m.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 12px",borderBottom:"0.5px solid var(--color-border-tertiary)",cursor:"pointer",background:viewEvent.registrations.includes(m.id)?`${NAVY}08`:"transparent"}}>
                <div style={{width:16,height:16,borderRadius:3,border:`1.5px solid ${viewEvent.registrations.includes(m.id)?NAVY:"var(--color-border-secondary)"}`,background:viewEvent.registrations.includes(m.id)?NAVY:"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {viewEvent.registrations.includes(m.id)&&<span style={{color:"white",fontSize:10}}>✓</span>}
                </div>
                <Avatar name={m.firstName} size={26} color={NAVY}/>
                <span style={{fontSize:12,color:"var(--color-text-primary)"}}>{m.firstName} {m.lastName}</span>
                <span style={{fontSize:11,color:"var(--color-text-secondary)",marginLeft:"auto"}}>{m.department}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─────────────── APP ROOT ─────────────── */
export default function App(){
  const [tab,setTab]=useState("dashboard");
  const [members,setMembers]=useState(SEED_MEMBERS);
  const [sessions,setSessions]=useState(SEED_ATTENDANCE_SESSIONS);
  const [finance,setFinance]=useState(SEED_FINANCE);
  const [expenses,setExpenses]=useState(SEED_EXPENSES);
  const [cells,setCells]=useState(SEED_CELLS);
  const [events,setEvents]=useState(SEED_EVENTS);
  const [toast,setToast]=useState(null);
  const [menuOpen,setMenuOpen]=useState(false);

  function showToast(msg){setToast(msg);setTimeout(()=>setToast(null),3000);}

  const navItems=[
    {id:"dashboard",label:"Dashboard",icon:"ti-layout-dashboard"},
    {id:"members",label:"Members",icon:"ti-users"},
    {id:"attendance",label:"Attendance",icon:"ti-checkbox"},
    {id:"finance",label:"Finance",icon:"ti-currency-naira"},
    {id:"cells",label:"Cell Groups",icon:"ti-home-heart"},
    {id:"events",label:"Events",icon:"ti-calendar-event"},
  ];

  return(
    <div style={{fontFamily:"Georgia,serif",background:"var(--color-background-tertiary)",minHeight:"100vh",display:"flex",flexDirection:"column"}}>

      {/* TOP BAR */}
      <div style={{background:NAVY,color:"white",position:"sticky",top:0,zIndex:100}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 18px",display:"flex",alignItems:"center",gap:0}}>
          {/* Logo + Name */}
          <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",flex:1}}>
            <div style={{flexShrink:0}}><RCCGLogo size={46}/></div>
            <div>
              <div style={{fontSize:9,letterSpacing:2.5,color:GOLD,fontWeight:700}}>THE REDEEMED CHRISTIAN CHURCH OF GOD</div>
              <div style={{fontSize:15,fontWeight:700}}>Parish Management System</div>
              <div style={{fontSize:10,opacity:0.5}}>KM 46, Lagos-Ibadan Expressway, Ogun State</div>
            </div>
          </div>
          {/* Nav (desktop) */}
          <nav style={{display:"flex",height:"100%"}}>
            {navItems.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{background:"transparent",border:"none",borderBottom:tab===n.id?`3px solid ${GOLD}`:"3px solid transparent",color:tab===n.id?GOLD:"rgba(255,255,255,0.6)",padding:"14px 14px",cursor:"pointer",fontSize:12,fontFamily:"inherit",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",fontWeight:tab===n.id?700:400}}>
                <i className={`ti ${n.icon}`} style={{fontSize:15}} aria-hidden="true"></i>{n.label}
              </button>
            ))}
          </nav>
        </div>
        {/* Red accent */}
        <div style={{height:3,background:`linear-gradient(90deg,${RED},#e53935,${RED})`}}/>
      </div>

      {/* MAIN CONTENT */}
      <div style={{flex:1,maxWidth:1200,margin:"0 auto",width:"100%",padding:"22px 18px"}}>
        {toast&&<Toast msg={toast}/>}

        {tab==="dashboard"&&<Dashboard members={members} sessions={sessions} finance={finance} cells={cells} events={events} expenses={expenses} setTab={setTab}/>}
        {tab==="members"&&<Members members={members} setMembers={setMembers} cells={cells} showToast={showToast}/>}
        {tab==="attendance"&&<Attendance members={members} sessions={sessions} setSessions={setSessions} showToast={showToast}/>}
        {tab==="finance"&&<Finance members={members} finance={finance} setFinance={setFinance} expenses={expenses} setExpenses={setExpenses} showToast={showToast}/>}
        {tab==="cells"&&<Cells members={members} cells={cells} setCells={setCells} showToast={showToast}/>}
        {tab==="events"&&<Events members={members} events={events} setEvents={setEvents} showToast={showToast}/>}
      </div>

      {/* FOOTER */}
      <div style={{background:NAVY,color:"rgba(255,255,255,0.4)",fontSize:11,textAlign:"center",padding:"12px 18px",borderTop:`2px solid ${RED}`}}>
        © {new Date().getFullYear()} The Redeemed Christian Church of God — Parish Management System &nbsp;|&nbsp; Redemption Camp: KM 46, Lagos-Ibadan Expressway, Ogun State
      </div>
    </div>
  );
}
