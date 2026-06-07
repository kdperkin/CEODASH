import { useState } from "react";

const data = {
  projects: [
    {
      id: "yappcall",
      name: "YappCall App",
      color: "#00F5A0",
      deadline: "Jun 9 (TUESDAY)",
      urgency: "CRITICAL",
      tasks: [
        { id: 1, text: "Add voice selector to YappCall in Bolt", status: "done", priority: "high" },
        { id: 2, text: "Finish fine-tuning the admin board", status: "todo", priority: "high" },
        { id: 3, text: "Set up Railway & fix registration error", status: "todo", priority: "high" },
        { id: 4, text: "Test full sign-up flow end-to-end", status: "todo", priority: "high" },
        { id: 5, text: "If reg error unsolved → hire dev", status: "todo", priority: "medium" },
        { id: 6, text: "App launch — drop it 🚀", status: "todo", priority: "high" },
        { id: 24, text: "Load up minutes / vapi — customers on trial trying to subscribe", status: "todo", priority: "high" },
        { id: 25, text: "Register yappcall.com domain", status: "done", priority: "high" },
      ]
    },
    {
      id: "marketing",
      name: "Marketing Campaign",
      color: "#FF6B6B",
      deadline: "Before Jun 9",
      urgency: "HIGH",
      tasks: [
        { id: 7, text: "Schedule social posts (content already made)", status: "done", priority: "high" },
        { id: 8, text: "Set HQ board to auto-run campaign", status: "todo", priority: "medium" },
        { id: 9, text: "Create YouTube content for channels", status: "todo", priority: "medium" },
      ]
    },
    {
      id: "credit",
      name: "Credit Cleaning Software",
      color: "#A78BFA",
      deadline: "Post-launch",
      urgency: "MEDIUM",
      tasks: [
        { id: 10, text: "Begin credit cleaning software build", status: "todo", priority: "medium" },
        { id: 11, text: "Work on fixing personal credit", status: "recurring", priority: "medium" },
      ]
    },
    {
      id: "smokeshop",
      name: "Smoke Shop",
      color: "#FFA500",
      deadline: "End of 2026",
      urgency: "MEDIUM",
      tasks: [
        { id: 12, text: "Continue saving / building capital", status: "recurring", priority: "medium" },
        { id: 13, text: "Research smoke shop licensing & location", status: "todo", priority: "low" },
      ]
    },
    {
      id: "family",
      name: "Son — Roblox Coding",
      color: "#38BDF8",
      deadline: "Ongoing",
      urgency: "LOW",
      tasks: [
        { id: 14, text: "Find Roblox / Lua beginner resources", status: "todo", priority: "low" },
        { id: 15, text: "Set weekly coding session with son", status: "todo", priority: "low" },
      ]
    },
    {
      id: "health",
      name: "Health & Fitness",
      color: "#34D399",
      deadline: "Ongoing",
      urgency: "LOW",
      tasks: [
        { id: 16, text: "Work out (every other day)", status: "recurring", priority: "medium" },
      ]
    },
    {
      id: "casheworld",
      name: "Cashe World — Facebook Page",
      color: "#60A5FA",
      deadline: "ASAP",
      urgency: "MEDIUM",
      tasks: [
        { id: 17, text: "Audit current Facebook page — what's outdated", status: "todo", priority: "high" },
        { id: 18, text: "Update bio, contact info & links", status: "todo", priority: "high" },
        { id: 19, text: "Update cover photo & profile picture", status: "todo", priority: "high" },
        { id: 20, text: "Archive or delete old irrelevant posts", status: "todo", priority: "medium" },
        { id: 21, text: "Create and schedule fresh content posts", status: "todo", priority: "medium" },
        { id: 22, text: "Add call-to-action button (website, DM, etc)", status: "todo", priority: "medium" },
        { id: 23, text: "Review page category & settings", status: "todo", priority: "low" },
      ]
    }
  ],
  weeklySchedule: [
    {
      day: "Monday", work: true,
      blocks: [
        { time: "6:00–7:30am", label: "Morning routine + workout", color: "#34D399" },
        { time: "8:00–5:00pm", label: "Day job", color: "#64748b" },
        { time: "5:30–7:00pm", label: "YappCall dev — voice selector / admin board", color: "#00F5A0" },
        { time: "7:00–8:00pm", label: "Family / son Roblox coding session", color: "#38BDF8" },
        { time: "8:00–9:00pm", label: "YouTube content creation", color: "#FF6B6B" },
      ]
    },
    {
      day: "Tuesday", work: true,
      blocks: [
        { time: "6:00–7:00am", label: "Morning routine (rest day)", color: "#94a3b8" },
        { time: "8:00–5:00pm", label: "Day job", color: "#64748b" },
        { time: "5:30–7:00pm", label: "Railway setup + fix registration error", color: "#00F5A0" },
        { time: "7:00–8:00pm", label: "Schedule marketing posts / HQ board", color: "#FF6B6B" },
        { time: "8:00–9:00pm", label: "Credit repair tasks", color: "#A78BFA" },
      ]
    },
    {
      day: "Wednesday", work: true,
      blocks: [
        { time: "6:00–7:30am", label: "Workout", color: "#34D399" },
        { time: "8:00–5:00pm", label: "Day job", color: "#64748b" },
        { time: "5:30–7:00pm", label: "YappCall — final testing / admin polish", color: "#00F5A0" },
        { time: "7:00–8:30pm", label: "YouTube content / smoke shop research", color: "#FF6B6B" },
      ]
    },
    {
      day: "Thursday", work: true,
      blocks: [
        { time: "6:00–7:00am", label: "Morning routine (rest day)", color: "#94a3b8" },
        { time: "8:00–5:00pm", label: "Day job", color: "#64748b" },
        { time: "5:30–7:00pm", label: "Marketing campaign review + scheduling", color: "#FF6B6B" },
        { time: "7:00–8:00pm", label: "Credit software research / planning", color: "#A78BFA" },
        { time: "8:00–9:00pm", label: "Son Roblox session or YouTube", color: "#38BDF8" },
      ]
    },
    {
      day: "Friday", work: true,
      blocks: [
        { time: "6:00–7:30am", label: "Workout", color: "#34D399" },
        { time: "8:00–5:00pm", label: "Day job", color: "#64748b" },
        { time: "5:30–6:30pm", label: "Week review — what's done, what's left", color: "#FFA500" },
        { time: "6:30–8:00pm", label: "Launch prep — final QA on YappCall", color: "#00F5A0" },
      ]
    },
    {
      day: "Saturday", work: false,
      blocks: [
        { time: "8:00–9:30am", label: "Workout", color: "#34D399" },
        { time: "10:00am–1:00pm", label: "Deep work — YappCall OR Credit software", color: "#00F5A0" },
        { time: "1:00–3:00pm", label: "YouTube batch content creation", color: "#FF6B6B" },
        { time: "3:00–5:00pm", label: "Family time / son Roblox", color: "#38BDF8" },
        { time: "5:00–6:00pm", label: "Smoke shop capital & planning", color: "#FFA500" },
      ]
    },
    {
      day: "Sunday", work: false,
      blocks: [
        { time: "9:00–10:00am", label: "Rest / morning routine (no workout)", color: "#94a3b8" },
        { time: "10:00am–12:00pm", label: "Week planning — update task list", color: "#FFA500" },
        { time: "12:00–2:00pm", label: "Credit repair deep work", color: "#A78BFA" },
        { time: "2:00–4:00pm", label: "Free / family / recharge", color: "#94a3b8" },
        { time: "4:00–6:00pm", label: "Batch schedule content & marketing posts", color: "#FF6B6B" },
      ]
    }
  ],
  ideas: [
    { id: 1, text: "Credit cleaning software for consumers", category: "Software", date: "Jun 4, 2026", status: "planned" },
    { id: 2, text: "Smoke shop business — open by end of 2026", category: "Business", date: "Jun 4, 2026", status: "in-progress" },
    { id: 3, text: "Teach son Roblox / Lua game development", category: "Family", date: "Jun 4, 2026", status: "planned" },
    { id: 4, text: "YouTube channel content strategy", category: "Content", date: "Jun 4, 2026", status: "in-progress" },
    { id: 5, text: "Integrate workflow dashboard into HQ board app", category: "Software", date: "Jun 4, 2026", status: "planned" },
    { id: 6, text: "On-call lawyer app — connect users with lawyers on demand", category: "Software", date: "Jun 5, 2026", status: "planned" },
  ],
  ads: {
    totalBudget: 100,
    spent: 0,
    campaigns: [
      {
        id: 1,
        name: "YappCall Launch — Awareness",
        objective: "Brand Awareness",
        status: "draft",
        budget: 40,
        spent: 0,
        startDate: "Jun 9, 2026",
        endDate: "Jun 16, 2026",
        audience: "18-45, Tech users, Small business owners",
        platform: "Facebook + Instagram",
        notes: "Launch day campaign — get eyes on the brand",
        results: { reach: 0, clicks: 0, signups: 0 }
      },
      {
        id: 2,
        name: "YappCall Launch — Signups",
        objective: "Conversions",
        status: "draft",
        budget: 60,
        spent: 0,
        startDate: "Jun 9, 2026",
        endDate: "Jun 16, 2026",
        audience: "18-45, Entrepreneurs, Business owners",
        platform: "Facebook",
        notes: "Drive signups to yappcall.com — retarget awareness audience",
        results: { reach: 0, clicks: 0, signups: 0 }
      }
    ],
    checklist: [
      { id: 1, text: "Set up Facebook Business Manager", done: false },
      { id: 2, text: "Create Facebook Ad Account", done: false },
      { id: 3, text: "Install Facebook Pixel on yappcall.com", done: false },
      { id: 4, text: "Upload ad creatives (images/videos)", done: false },
      { id: 5, text: "Write ad copy for awareness campaign", done: false },
      { id: 6, text: "Write ad copy for signup campaign", done: false },
      { id: 7, text: "Define target audiences", done: false },
      { id: 8, text: "Set up custom conversion event (signup)", done: false },
      { id: 9, text: "Review and publish both campaigns", done: false },
      { id: 10, text: "Monitor daily — adjust budget if needed", done: false },
    ]
  },
  wins: [
    { id: 1, text: "Scheduled Instagram posts for Epco from Jun 5 – Jun 11 (today through next Wednesday)", date: "Jun 5, 2026", color: "#FF6B6B" },
    { id: 2, text: "Added voice selector to YappCall in Bolt ✅", date: "Jun 5, 2026", color: "#00F5A0" },
    { id: 3, text: "Got groceries for King ✅", date: "Jun 5, 2026", color: "#38BDF8" },
    { id: 4, text: "Registered yappcall.com domain 🌐", date: "Jun 5, 2026", color: "#00F5A0" },
  ]
};

const IDEA_CATEGORIES = ["Software", "Business", "Content", "Family", "Health", "Finance", "Other"];
const CATEGORY_COLORS = {
  "Software": "#00F5A0", "Business": "#FFA500", "Content": "#FF6B6B",
  "Family": "#38BDF8", "Health": "#34D399", "Finance": "#A78BFA", "Other": "#94a3b8"
};

const STICKY_COLORS = ["#FDE68A", "#A7F3D0", "#BFDBFE", "#FCA5A5", "#DDD6FE", "#FED7AA"];

function getLaunchDays() {
  const today = new Date();
  const launch = new Date("2026-06-09");
  return Math.ceil((launch - today) / (1000 * 60 * 60 * 24));
}

function TaskItem({ task, onToggle }) {
  return (
    <div onClick={() => onToggle(task.id)} style={{
      display: "flex", alignItems: "flex-start", gap: "10px", padding: "8px 10px",
      borderRadius: "8px", cursor: "pointer",
      background: task.status === "done" ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)",
      marginBottom: "6px", transition: "background 0.2s",
      opacity: task.status === "done" ? 0.45 : 1,
    }}>
      <div style={{
        width: "18px", height: "18px", borderRadius: "50%", border: "2px solid", flexShrink: 0, marginTop: "2px",
        borderColor: task.status === "done" ? "#00F5A0" : task.priority === "high" ? "#FF6B6B" : task.priority === "medium" ? "#FFA500" : "#94a3b8",
        background: task.status === "done" ? "#00F5A0" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        {task.status === "done" && <span style={{ color: "#000", fontSize: "10px", fontWeight: "900" }}>✓</span>}
      </div>
      <span style={{
        fontSize: "13px", color: task.status === "done" ? "#64748b" : "#e2e8f0",
        textDecoration: task.status === "done" ? "line-through" : "none", lineHeight: "1.4"
      }}>
        {task.text}
        {task.status === "recurring" && (
          <span style={{ marginLeft: "6px", fontSize: "10px", color: "#94a3b8", background: "rgba(255,255,255,0.08)", padding: "1px 6px", borderRadius: "10px" }}>recurring</span>
        )}
      </span>
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const all = {};
    data.projects.forEach(p => p.tasks.forEach(t => { all[t.id] = { ...t }; }));
    return all;
  });
  const [activeDay, setActiveDay] = useState(new Date().toLocaleDateString("en-US", { weekday: "long" }));
  const [activeTab, setActiveTab] = useState("tasks");
  const [ideas, setIdeas] = useState(data.ideas);
  const [newIdea, setNewIdea] = useState("");
  const [newCategory, setNewCategory] = useState("Software");
  const [filterCat, setFilterCat] = useState("All");
  const [wins, setWins] = useState(data.wins);
  const [adCampaigns, setAdCampaigns] = useState(data.ads.campaigns);
  const [adChecklist, setAdChecklist] = useState(data.ads.checklist);
  const [links, setLinks] = useState([
    { id: 1, label: "YappCall App", url: "https://yappcall.com", category: "Apps", copied: false },
    { id: 2, label: "Cashe World Facebook", url: "https://facebook.com/casheworld", category: "Social", copied: false },
  ]);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkCategory, setNewLinkCategory] = useState("Apps");
  const [copiedId, setCopiedId] = useState(null);
  const [stickies, setStickies] = useState([
    { id: 1, text: "📅 Instagram posts scheduled Jun 5–11 for Epco. Let it run!", color: "#FDE68A" },
    { id: 2, text: "🚀 YappCall launches TUESDAY Jun 9. Focus up this week.", color: "#A7F3D0" },
    { id: 3, text: "✅ Marketing content is DONE — just needs HQ board set to auto-run.", color: "#BFDBFE" },
    { id: 4, text: "🛒 Groceries done for King this week!", color: "#A7F3D0" },
    { id: 5, text: "🌐 yappcall.com registered through Cloudflare. Connect to Railway/Netlify/Vercel via Cloudflare DNS.", color: "#FDE68A" },
  ]);
  const [newSticky, setNewSticky] = useState("");
  const [selectedStickyColor, setSelectedStickyColor] = useState(STICKY_COLORS[0]);
  const [editingSticky, setEditingSticky] = useState(null);

  const daysLeft = getLaunchDays();
  const toggleTask = (id) => setTasks(prev => ({
    ...prev,
    [id]: { ...prev[id], status: prev[id].status === "done" ? "todo" : "done" }
  }));

  const addIdea = () => {
    if (!newIdea.trim()) return;
    const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    setIdeas(prev => [...prev, { id: Date.now(), text: newIdea.trim(), category: newCategory, date: today, status: "planned" }]);
    setNewIdea("");
  };

  const cycleIdeaStatus = (id) => {
    const cycle = { "planned": "in-progress", "in-progress": "done", "done": "planned" };
    setIdeas(prev => prev.map(i => i.id === id ? { ...i, status: cycle[i.status] } : i));
  };

  const removeIdea = (id) => setIdeas(prev => prev.filter(i => i.id !== id));

  const toggleAdCheck = (id) => {
    setAdChecklist(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  };

  const cycleAdStatus = (id) => {
    const cycle = { "draft": "active", "active": "paused", "paused": "completed", "completed": "draft" };
    setAdCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: cycle[c.status] } : c));
  };

  const addLink = () => {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;
    const url = newLinkUrl.startsWith("http") ? newLinkUrl.trim() : "https://" + newLinkUrl.trim();
    setLinks(prev => [...prev, { id: Date.now(), label: newLinkLabel.trim(), url, category: newLinkCategory, copied: false }]);
    setNewLinkLabel("");
    setNewLinkUrl("");
  };

  const copyLink = (id, url) => {
    navigator.clipboard.writeText(url).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const removeLink = (id) => setLinks(prev => prev.filter(l => l.id !== id));

  const addSticky = () => {
    if (!newSticky.trim()) return;
    setStickies(prev => [...prev, { id: Date.now(), text: newSticky.trim(), color: selectedStickyColor }]);
    setNewSticky("");
  };

  const removeSticky = (id) => setStickies(prev => prev.filter(s => s.id !== id));

  const saveEditSticky = (id, text) => {
    setStickies(prev => prev.map(s => s.id === id ? { ...s, text } : s));
    setEditingSticky(null);
  };

  const filteredIdeas = filterCat === "All" ? ideas : ideas.filter(i => i.category === filterCat);
  const todaySchedule = data.weeklySchedule.find(d => d.day === activeDay);
  const totalTasks = Object.values(tasks).length;
  const doneTasks = Object.values(tasks).filter(t => t.status === "done").length;
  const pct = Math.round((doneTasks / totalTasks) * 100);

  const tabs = [
    { id: "tasks", label: "📋 Projects" },
    { id: "schedule", label: "🗓️ Schedule" },
    { id: "stickies", label: "📌 Sticky Notes" },
    { id: "wins", label: "🏆 Wins" },
    { id: "ideas", label: "💡 Ideas" },
    { id: "links", label: "🔗 Links" },
    { id: "ads", label: "📣 FB Ads" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0e1a", fontFamily: "'DM Sans','Segoe UI',sans-serif", color: "#e2e8f0", padding: "24px 16px" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#64748b", textTransform: "uppercase", marginBottom: "4px" }}>Daily Operations</div>
            <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800", background: "linear-gradient(135deg,#00F5A0,#38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Master Workflow
            </h1>
          </div>
          <div style={{
            background: daysLeft <= 3 ? "linear-gradient(135deg,rgba(255,107,107,0.15),rgba(255,107,107,0.05))" : "linear-gradient(135deg,rgba(0,245,160,0.15),rgba(0,245,160,0.05))",
            border: `1px solid ${daysLeft <= 3 ? "rgba(255,107,107,0.3)" : "rgba(0,245,160,0.3)"}`,
            borderRadius: "14px", padding: "14px 20px", textAlign: "center"
          }}>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#94a3b8", textTransform: "uppercase" }}>🚀 YappCall Launch</div>
            <div style={{ fontSize: "36px", fontWeight: "900", color: daysLeft <= 3 ? "#FF6B6B" : "#00F5A0", lineHeight: 1 }}>{daysLeft}</div>
            <div style={{ fontSize: "11px", color: "#64748b" }}>days left · Tue Jun 9</div>
          </div>
        </div>

        {/* PROGRESS */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>Overall Progress</span>
            <span style={{ fontSize: "12px", color: "#00F5A0", fontWeight: "700" }}>{doneTasks}/{totalTasks} tasks · {pct}%</span>
          </div>
          <div style={{ height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#00F5A0,#38BDF8)", borderRadius: "10px", transition: "width 0.4s" }} />
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: "8px 16px", borderRadius: "20px", border: "none", cursor: "pointer", fontWeight: "700", fontSize: "12px",
              background: activeTab === tab.id ? "linear-gradient(135deg,#00F5A0,#38BDF8)" : "rgba(255,255,255,0.06)",
              color: activeTab === tab.id ? "#000" : "#94a3b8", transition: "all 0.2s"
            }}>{tab.label}</button>
          ))}
        </div>

        {/* TASKS TAB */}
        {activeTab === "tasks" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(400px,1fr))", gap: "16px" }}>
            {data.projects.map(project => {
              const projectTasks = project.tasks.map(t => tasks[t.id]);
              const done = projectTasks.filter(t => t.status === "done").length;
              return (
                <div key={project.id} style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px", padding: "18px", borderTop: `3px solid ${project.color}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                    <div>
                      <div style={{ fontWeight: "800", fontSize: "15px", color: "#f1f5f9" }}>{project.name}</div>
                      <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>Due: {project.deadline}</div>
                    </div>
                    <div style={{
                      padding: "3px 10px", borderRadius: "20px", fontSize: "10px", fontWeight: "800", letterSpacing: "1px",
                      background: project.urgency === "CRITICAL" ? "rgba(255,107,107,0.15)" : project.urgency === "HIGH" ? "rgba(255,165,0,0.15)" : "rgba(148,163,184,0.1)",
                      color: project.urgency === "CRITICAL" ? "#FF6B6B" : project.urgency === "HIGH" ? "#FFA500" : "#94a3b8"
                    }}>{project.urgency}</div>
                  </div>
                  <div style={{ marginBottom: "10px" }}>
                    <div style={{ height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "10px" }}>
                      <div style={{ height: "100%", width: `${(done / projectTasks.length) * 100}%`, background: project.color, borderRadius: "10px", transition: "width 0.4s" }} />
                    </div>
                    <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>{done}/{projectTasks.length} complete</div>
                  </div>
                  {projectTasks.map(task => <TaskItem key={task.id} task={task} onToggle={toggleTask} />)}
                </div>
              );
            })}
          </div>
        )}

        {/* SCHEDULE TAB */}
        {activeTab === "schedule" && (
          <div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
              {data.weeklySchedule.map(d => (
                <button key={d.day} onClick={() => setActiveDay(d.day)} style={{
                  padding: "7px 14px", borderRadius: "20px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: "700",
                  background: activeDay === d.day ? "linear-gradient(135deg,#00F5A0,#38BDF8)" : d.work ? "rgba(255,255,255,0.06)" : "rgba(255,165,0,0.1)",
                  color: activeDay === d.day ? "#000" : d.work ? "#94a3b8" : "#FFA500", transition: "all 0.2s"
                }}>{d.day.slice(0, 3)}</button>
              ))}
            </div>
            {todaySchedule && (
              <div>
                <div style={{ marginBottom: "16px" }}>
                  <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "800", color: "#f1f5f9" }}>{todaySchedule.day}</h2>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{todaySchedule.work ? "🏢 Work day (8am–5pm)" : "🙌 Free day — max output"}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {todaySchedule.blocks.map((block, i) => (
                    <div key={i} style={{
                      display: "flex", gap: "16px", alignItems: "center",
                      background: "rgba(255,255,255,0.04)", borderRadius: "12px",
                      padding: "14px 16px", borderLeft: `4px solid ${block.color}`
                    }}>
                      <div style={{ minWidth: "130px", fontSize: "11px", color: "#64748b", fontWeight: "600" }}>{block.time}</div>
                      <div style={{ fontSize: "14px", color: "#e2e8f0", fontWeight: "500" }}>{block.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STICKY NOTES TAB */}
        {activeTab === "stickies" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "6px" }}>Sticky Notes</div>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>Quick reminders, notes to self, things to keep top of mind.</p>
            </div>

            {/* Add sticky */}
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "18px", marginBottom: "28px" }}>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "12px", fontWeight: "700" }}>+ New Sticky Note</div>
              <textarea
                value={newSticky}
                onChange={e => setNewSticky(e.target.value)}
                placeholder="Write your note..."
                rows={3}
                style={{
                  width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px",
                  outline: "none", resize: "vertical", marginBottom: "12px", boxSizing: "border-box", fontFamily: "inherit"
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  {STICKY_COLORS.map(c => (
                    <div key={c} onClick={() => setSelectedStickyColor(c)} style={{
                      width: "22px", height: "22px", borderRadius: "50%", background: c, cursor: "pointer",
                      border: selectedStickyColor === c ? "3px solid #fff" : "3px solid transparent", transition: "border 0.15s"
                    }} />
                  ))}
                </div>
                <button onClick={addSticky} style={{
                  padding: "8px 22px", borderRadius: "10px", border: "none", cursor: "pointer",
                  background: "linear-gradient(135deg,#00F5A0,#38BDF8)", color: "#000", fontWeight: "800", fontSize: "13px"
                }}>Add Note</button>
              </div>
            </div>

            {/* Stickies grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "16px" }}>
              {stickies.map(sticky => (
                <div key={sticky.id} style={{
                  background: sticky.color, borderRadius: "12px", padding: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)", position: "relative",
                  minHeight: "120px", display: "flex", flexDirection: "column", justifyContent: "space-between"
                }}>
                  <button onClick={() => removeSticky(sticky.id)} style={{
                    position: "absolute", top: "8px", right: "10px",
                    background: "none", border: "none", cursor: "pointer", fontSize: "16px", color: "rgba(0,0,0,0.35)", lineHeight: 1
                  }}>×</button>

                  {editingSticky === sticky.id ? (
                    <textarea
                      autoFocus
                      defaultValue={sticky.text}
                      onBlur={e => saveEditSticky(sticky.id, e.target.value)}
                      style={{
                        width: "100%", background: "transparent", border: "none", outline: "none",
                        fontSize: "13px", color: "#1e293b", fontWeight: "600", resize: "none",
                        fontFamily: "inherit", lineHeight: "1.5", minHeight: "70px", boxSizing: "border-box"
                      }}
                    />
                  ) : (
                    <div onClick={() => setEditingSticky(sticky.id)} style={{
                      fontSize: "13px", color: "#1e293b", fontWeight: "600", lineHeight: "1.5",
                      cursor: "text", flex: 1, paddingRight: "16px"
                    }}>{sticky.text}</div>
                  )}

                  <div style={{ fontSize: "10px", color: "rgba(0,0,0,0.3)", marginTop: "10px" }}>tap to edit</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WINS TAB */}
        {activeTab === "wins" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "6px" }}>🏆 Wins & Accomplishments</div>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>Every W gets logged here. Keep the momentum going.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {wins.map((win, i) => (
                <div key={win.id} style={{
                  display: "flex", gap: "16px", alignItems: "flex-start",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "14px", padding: "16px 18px", borderLeft: `4px solid ${win.color}`
                }}>
                  <div style={{ fontSize: "22px", lineHeight: 1 }}>🏆</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", color: "#f1f5f9", fontWeight: "600", lineHeight: "1.4" }}>{win.text}</div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>{win.date}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "20px", padding: "14px 16px", background: "rgba(0,245,160,0.05)", borderRadius: "12px", border: "1px solid rgba(0,245,160,0.1)" }}>
              <div style={{ fontSize: "12px", color: "#00F5A0", fontWeight: "700", marginBottom: "4px" }}>How wins get added</div>
              <div style={{ fontSize: "12px", color: "#64748b" }}>Just tell me what you accomplished in chat and I'll log it here automatically.</div>
            </div>
          </div>
        )}

        {/* IDEAS TAB */}
        {activeTab === "ideas" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "6px" }}>Future Ideas & Vision</div>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>Capture any idea — big or small. Tell me anytime and I'll add it.</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "18px", marginBottom: "24px" }}>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "12px", fontWeight: "700" }}>+ Add New Idea</div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  value={newIdea}
                  onChange={e => setNewIdea(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addIdea()}
                  placeholder="What's the idea?"
                  style={{
                    flex: 1, minWidth: "200px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px", outline: "none"
                  }}
                />
                <select value={newCategory} onChange={e => setNewCategory(e.target.value)} style={{
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px", cursor: "pointer", outline: "none"
                }}>
                  {IDEA_CATEGORIES.map(c => <option key={c} value={c} style={{ background: "#1e293b" }}>{c}</option>)}
                </select>
                <button onClick={addIdea} style={{
                  padding: "10px 22px", borderRadius: "10px", border: "none", cursor: "pointer",
                  background: "linear-gradient(135deg,#00F5A0,#38BDF8)", color: "#000", fontWeight: "800", fontSize: "13px"
                }}>Add</button>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "18px", flexWrap: "wrap" }}>
              {["All", ...IDEA_CATEGORIES].map(cat => (
                <button key={cat} onClick={() => setFilterCat(cat)} style={{
                  padding: "5px 14px", borderRadius: "20px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "700",
                  background: filterCat === cat ? (CATEGORY_COLORS[cat] || "#00F5A0") : "rgba(255,255,255,0.06)",
                  color: filterCat === cat ? "#000" : "#94a3b8", transition: "all 0.2s"
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: "12px" }}>
              {filteredIdeas.map(idea => {
                const statusColors = { "planned": "#64748b", "in-progress": "#FFA500", "done": "#00F5A0" };
                const statusLabels = { "planned": "Planned", "in-progress": "In Progress", "done": "Done" };
                return (
                  <div key={idea.id} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "14px", padding: "16px", borderLeft: `3px solid ${CATEGORY_COLORS[idea.category] || "#94a3b8"}`
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                      <span style={{
                        fontSize: "10px", fontWeight: "800", padding: "2px 8px", borderRadius: "10px",
                        background: `${CATEGORY_COLORS[idea.category]}22`, color: CATEGORY_COLORS[idea.category] || "#94a3b8"
                      }}>{idea.category}</span>
                      <button onClick={() => removeIdea(idea.id)} style={{ background: "none", border: "none", color: "#334155", cursor: "pointer", fontSize: "14px", padding: "0" }}>×</button>
                    </div>
                    <div style={{ fontSize: "14px", color: "#f1f5f9", fontWeight: "600", marginBottom: "10px", lineHeight: "1.4" }}>{idea.text}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "10px", color: "#334155" }}>{idea.date}</span>
                      <button onClick={() => cycleIdeaStatus(idea.id)} style={{
                        padding: "3px 10px", borderRadius: "10px", border: "none", cursor: "pointer", fontSize: "10px", fontWeight: "700",
                        background: `${statusColors[idea.status]}22`, color: statusColors[idea.status]
                      }}>{statusLabels[idea.status]}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LINKS TAB */}
        {activeTab === "links" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "6px" }}>🔗 My Links</div>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>All your important links in one place. Click copy to grab any URL instantly.</p>
            </div>

            {/* Add link form */}
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "18px", marginBottom: "28px" }}>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "12px", fontWeight: "700" }}>+ Add New Link</div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
                <input
                  value={newLinkLabel}
                  onChange={e => setNewLinkLabel(e.target.value)}
                  placeholder="Label (e.g. YappCall App)"
                  style={{ flex: 1, minWidth: "160px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px", outline: "none" }}
                />
                <select value={newLinkCategory} onChange={e => setNewLinkCategory(e.target.value)} style={{
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px", cursor: "pointer", outline: "none"
                }}>
                  {["Apps","Social","Business","Tools","Finance","Other"].map(c => <option key={c} value={c} style={{ background: "#1e293b" }}>{c}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input
                  value={newLinkUrl}
                  onChange={e => setNewLinkUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addLink()}
                  placeholder="https://yourlink.com"
                  style={{ flex: 1, minWidth: "200px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "10px 14px", color: "#e2e8f0", fontSize: "13px", outline: "none", fontFamily: "monospace" }}
                />
                <button onClick={addLink} style={{
                  padding: "10px 22px", borderRadius: "10px", border: "none", cursor: "pointer",
                  background: "linear-gradient(135deg,#00F5A0,#38BDF8)", color: "#000", fontWeight: "800", fontSize: "13px"
                }}>Save Link</button>
              </div>
            </div>

            {/* Links grouped by category */}
            {["Apps","Social","Business","Tools","Finance","Other"].map(cat => {
              const catLinks = links.filter(l => l.category === cat);
              if (catLinks.length === 0) return null;
              const catColors = { "Apps": "#00F5A0", "Social": "#38BDF8", "Business": "#FFA500", "Tools": "#A78BFA", "Finance": "#34D399", "Other": "#94a3b8" };
              return (
                <div key={cat} style={{ marginBottom: "24px" }}>
                  <div style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "2px", color: catColors[cat], textTransform: "uppercase", marginBottom: "10px" }}>{cat}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {catLinks.map(link => (
                      <div key={link.id} style={{
                        display: "flex", alignItems: "center", gap: "12px",
                        background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "12px", padding: "12px 16px", borderLeft: `3px solid ${catColors[cat]}`
                      }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "13px", fontWeight: "700", color: "#f1f5f9", marginBottom: "2px" }}>{link.label}</div>
                          <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{link.url}</div>
                        </div>
                        <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                          <button onClick={() => copyLink(link.id, link.url)} style={{
                            padding: "6px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "700",
                            background: copiedId === link.id ? "rgba(0,245,160,0.2)" : "rgba(255,255,255,0.08)",
                            color: copiedId === link.id ? "#00F5A0" : "#94a3b8", transition: "all 0.2s", minWidth: "64px"
                          }}>{copiedId === link.id ? "✓ Copied!" : "Copy"}</button>
                          <button onClick={() => removeLink(link.id)} style={{
                            padding: "6px 10px", borderRadius: "8px", border: "none", cursor: "pointer",
                            background: "rgba(255,255,255,0.05)", color: "#334155", fontSize: "13px"
                          }}>×</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {links.length === 0 && (
              <div style={{ color: "#334155", fontSize: "13px", padding: "20px 0" }}>No links saved yet. Add your first one above.</div>
            )}
          </div>
        )}

        {/* ADS TAB */}
        {activeTab === "ads" && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "6px" }}>📣 Facebook Ads Manager</div>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>YappCall launch campaigns — track budget, status and results.</p>
            </div>

            {/* Budget Overview */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: "12px", marginBottom: "28px" }}>
              {[
                { label: "Total Budget", value: "$100", color: "#00F5A0" },
                { label: "Spent", value: "$0", color: "#FF6B6B" },
                { label: "Remaining", value: "$100", color: "#38BDF8" },
                { label: "Campaigns", value: "2", color: "#FFA500" },
              ].map(stat => (
                <div key={stat.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "16px", textAlign: "center" }}>
                  <div style={{ fontSize: "24px", fontWeight: "900", color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Campaigns */}
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "2px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "14px" }}>Campaigns</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {adCampaigns.map(campaign => {
                  const statusColors = { "draft": "#64748b", "active": "#00F5A0", "paused": "#FFA500", "completed": "#38BDF8" };
                  const budgetPct = (campaign.spent / campaign.budget) * 100;
                  return (
                    <div key={campaign.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "18px", borderTop: `3px solid ${statusColors[campaign.status]}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                        <div>
                          <div style={{ fontWeight: "800", fontSize: "15px", color: "#f1f5f9" }}>{campaign.name}</div>
                          <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{campaign.platform} · {campaign.startDate} – {campaign.endDate}</div>
                        </div>
                        <button onClick={() => cycleAdStatus(campaign.id)} style={{
                          padding: "4px 12px", borderRadius: "20px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: "800",
                          background: `${statusColors[campaign.status]}22`, color: statusColors[campaign.status]
                        }}>{campaign.status.toUpperCase()}</button>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px", marginBottom: "12px" }}>
                        {[
                          { label: "Budget", value: `$${campaign.budget}` },
                          { label: "Spent", value: `$${campaign.spent}` },
                          { label: "Signups", value: campaign.results.signups },
                        ].map(m => (
                          <div key={m.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "10px", textAlign: "center" }}>
                            <div style={{ fontSize: "16px", fontWeight: "800", color: "#f1f5f9" }}>{m.value}</div>
                            <div style={{ fontSize: "10px", color: "#64748b" }}>{m.label}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginBottom: "8px" }}>
                        <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "10px" }}>
                          <div style={{ height: "100%", width: `${budgetPct}%`, background: "#FF6B6B", borderRadius: "10px" }} />
                        </div>
                        <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>Budget used: {budgetPct}%</div>
                      </div>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>🎯 {campaign.objective} · 👥 {campaign.audience}</div>
                      <div style={{ fontSize: "12px", color: "#475569", marginTop: "6px" }}>📝 {campaign.notes}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Setup Checklist */}
            <div>
              <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "2px", color: "#94a3b8", textTransform: "uppercase", marginBottom: "14px" }}>Setup Checklist</div>
              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "18px" }}>
                <div style={{ marginBottom: "12px" }}>
                  <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "10px" }}>
                    <div style={{ height: "100%", width: `${(adChecklist.filter(i=>i.done).length/adChecklist.length)*100}%`, background: "linear-gradient(90deg,#00F5A0,#38BDF8)", borderRadius: "10px", transition: "width 0.4s" }} />
                  </div>
                  <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>{adChecklist.filter(i=>i.done).length}/{adChecklist.length} steps complete</div>
                </div>
                {adChecklist.map(item => (
                  <div key={item.id} onClick={() => toggleAdCheck(item.id)} style={{
                    display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px",
                    borderRadius: "8px", cursor: "pointer", marginBottom: "6px",
                    background: item.done ? "rgba(0,245,160,0.05)" : "rgba(255,255,255,0.04)",
                    opacity: item.done ? 0.6 : 1
                  }}>
                    <div style={{
                      width: "18px", height: "18px", borderRadius: "50%", border: "2px solid", flexShrink: 0,
                      borderColor: item.done ? "#00F5A0" : "#64748b",
                      background: item.done ? "#00F5A0" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center"
                    }}>
                      {item.done && <span style={{ color: "#000", fontSize: "10px", fontWeight: "900" }}>✓</span>}
                    </div>
                    <span style={{ fontSize: "13px", color: item.done ? "#64748b" : "#e2e8f0", textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: "16px", padding: "14px 16px", background: "rgba(255,107,107,0.05)", borderRadius: "12px", border: "1px solid rgba(255,107,107,0.1)" }}>
              <div style={{ fontSize: "12px", color: "#FF6B6B", fontWeight: "700", marginBottom: "4px" }}>💡 Pro tip for $100 budget</div>
              <div style={{ fontSize: "12px", color: "#64748b" }}>Run awareness for 3 days ($40) then retarget that warm audience with the signup campaign ($60). You'll get way more conversions than running both cold at the same time.</div>
            </div>
          </div>
        )}

        <div style={{ marginTop: "28px", textAlign: "center", fontSize: "11px", color: "#1e293b" }}>
          Click tasks to complete · Tap stickies to edit · Changes save this session
        </div>
      </div>
    </div>
  );
}
