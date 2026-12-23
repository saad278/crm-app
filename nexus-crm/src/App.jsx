
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Users, UserPlus, BriefcaseBusiness,
  ChartNoAxesCombined, CheckSquare, Settings, Bell,
  Search, Menu, X, Plus, Download, Trash2, Edit,
  Eye, DollarSign, TrendingUp, CalendarDays,
  Mail, Phone, Building2, Clock, ChevronDown,
  MoreHorizontal, ArrowUpRight, Filter, LogOut
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";
import "./App.css";

const initialCustomers = [
  { id: 1, name: "Acme Corporation", email: "contact@acme.com", phone: "+1 555 0123", company: "Acme Inc.", status: "Active", value: 12500 },
  { id: 2, name: "Sarah Johnson", email: "sarah@email.com", phone: "+1 555 0145", company: "Pixel Studio", status: "Active", value: 8500 },
  { id: 3, name: "Michael Brown", email: "michael@email.com", phone: "+1 555 0178", company: "Nova Tech", status: "Inactive", value: 4200 },
  { id: 4, name: "Emily Davis", email: "emily@email.com", phone: "+1 555 0190", company: "Creative Labs", status: "Active", value: 15200 },
  { id: 5, name: "David Wilson", email: "david@email.com", phone: "+1 555 0155", company: "Cloud Systems", status: "Active", value: 9700 }
];

const initialLeads = [
  { id: 1, name: "James Miller", company: "Tech Solutions", email: "james@tech.com", source: "Website", status: "New", value: 12000 },
  { id: 2, name: "Olivia Smith", company: "Digital Agency", email: "olivia@agency.com", source: "Referral", status: "Qualified", value: 8500 },
  { id: 3, name: "Robert Taylor", company: "Global Systems", email: "robert@global.com", source: "LinkedIn", status: "Proposal", value: 18000 },
  { id: 4, name: "Sophia Wilson", company: "Smart Solutions", email: "sophia@smart.com", source: "Website", status: "New", value: 6200 },
  { id: 5, name: "William Jones", company: "NextGen", email: "william@next.com", source: "Referral", status: "Won", value: 22000 }
];

const initialDeals = [
  { id: 1, name: "Enterprise Software", company: "Acme Corp", value: 25000, stage: "Negotiation", owner: "John Doe" },
  { id: 2, name: "Cloud Migration", company: "Nova Tech", value: 18000, stage: "Proposal", owner: "Sarah Lee" },
  { id: 3, name: "CRM Integration", company: "Pixel Studio", value: 12000, stage: "Qualified", owner: "John Doe" },
  { id: 4, name: "Annual Contract", company: "Cloud Systems", value: 32000, stage: "Won", owner: "Mike Ross" }
];

const initialTasks = [
  { id: 1, title: "Follow up with Acme Corporation", due: "2026-12-15", priority: "High", done: false },
  { id: 2, title: "Prepare sales proposal", due: "2026-12-16", priority: "Medium", done: false },
  { id: 3, title: "Contact new leads", due: "2026-12-17", priority: "High", done: true },
  { id: 4, title: "Review customer contracts", due: "2026-12-18", priority: "Low", done: false }
];

const salesData = [
  { month: "Jan", sales: 18000, leads: 120 },
  { month: "Feb", sales: 25000, leads: 145 },
  { month: "Mar", sales: 22000, leads: 135 },
  { month: "Apr", sales: 31000, leads: 180 },
  { month: "May", sales: 28000, leads: 165 },
  { month: "Jun", sales: 39000, leads: 220 },
  { month: "Jul", sales: 35000, leads: 205 },
  { month: "Aug", sales: 45000, leads: 260 },
  { month: "Sep", sales: 42000, leads: 240 },
  { month: "Oct", sales: 52000, leads: 290 },
  { month: "Nov", sales: 48000, leads: 275 },
  { month: "Dec", sales: 61000, leads: 340 }
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Customers", icon: Users },
  { label: "Leads", icon: UserPlus },
  { label: "Deals", icon: BriefcaseBusiness },
  { label: "Tasks", icon: CheckSquare },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Settings", icon: Settings }
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("Overview");
  const [customers, setCustomers] = useState(() => loadData("crm_customers", initialCustomers));
  const [leads, setLeads] = useState(() => loadData("crm_leads", initialLeads));
  const [deals, setDeals] = useState(() => loadData("crm_deals", initialDeals));
  const [tasks, setTasks] = useState(() => loadData("crm_tasks", initialTasks));
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [filter, setFilter] = useState("All");
  const [notice, setNotice] = useState("");

  useEffect(() => localStorage.setItem("crm_customers", JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem("crm_leads", JSON.stringify(leads)), [leads]);
  useEffect(() => localStorage.setItem("crm_deals", JSON.stringify(deals)), [deals]);
  useEffect(() => localStorage.setItem("crm_tasks", JSON.stringify(tasks)), [tasks]);

  const notify = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 2600);
  };

  const dataMap = {
    Customers: customers,
    Leads: leads,
    Deals: deals,
    Tasks: tasks
  };

  const filtered = useMemo(() => {
    const source = dataMap[page] || [];
    return source.filter(item => {
      const text = Object.values(item).join(" ").toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesFilter = filter === "All" ||
        item.status === filter ||
        item.stage === filter ||
        item.priority === filter;
      return matchesSearch && matchesFilter;
    });
  }, [page, customers, leads, deals, tasks, search, filter]);

  const openAdd = (type) => {
    setEditing(null);
    setForm({});
    setModal(type);
  };

  const openEdit = (type, item) => {
    setEditing(item.id);
    setForm({ ...item });
    setModal(type);
  };

  const saveRecord = (e) => {
    e.preventDefault();
    const id = editing || Date.now();
    const record = { ...form, id };

    if (modal === "Customers") {
      setCustomers(old => editing
        ? old.map(x => x.id === id ? record : x)
        : [record, ...old]);
    }
    if (modal === "Leads") {
      setLeads(old => editing
        ? old.map(x => x.id === id ? record : x)
        : [record, ...old]);
    }
    if (modal === "Deals") {
      setDeals(old => editing
        ? old.map(x => x.id === id ? record : x)
        : [record, ...old]);
    }
    if (modal === "Tasks") {
      setTasks(old => editing
        ? old.map(x => x.id === id ? record : x)
        : [record, ...old]);
    }

    setModal(null);
    notify(editing ? "Record updated successfully" : "New record created successfully");
  };

  const deleteRecord = (type, id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    const setters = {
      Customers: setCustomers,
      Leads: setLeads,
      Deals: setDeals,
      Tasks: setTasks
    };
    setters[type](old => old.filter(item => item.id !== id));
    notify("Record deleted successfully");
  };

  const exportCSV = () => {
    const rows = filtered;
    if (!rows.length) return notify("No records to export");

    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(","),
      ...rows.map(row => headers.map(h =>
        `"${String(row[h] ?? "").replace(/"/g, '""')}"`
      ).join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${page.toLowerCase()}-export.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify("CSV exported successfully");
  };

  const stats = [
    { label: "Total Customers", value: customers.length.toLocaleString(), change: "+12.5%", icon: Users, color: "purple" },
    { label: "Active Leads", value: leads.filter(x => x.status !== "Won").length.toLocaleString(), change: "+8.3%", icon: UserPlus, color: "blue" },
    { label: "Total Deals", value: deals.length.toLocaleString(), change: "+15.8%", icon: BriefcaseBusiness, color: "orange" },
    { label: "Sales Revenue", value: "$284.5K", change: "+18.2%", icon: DollarSign, color: "green" }
  ];

  const fields = {
    Customers: [
      ["name", "Full Name", "text", true],
      ["email", "Email Address", "email", true],
      ["phone", "Phone Number", "text"],
      ["company", "Company", "text"],
      ["value", "Customer Value ($)", "number"],
      ["status", "Status", "select", false, ["Active", "Inactive"]]
    ],
    Leads: [
      ["name", "Lead Name", "text", true],
      ["company", "Company", "text", true],
      ["email", "Email Address", "email"],
      ["source", "Lead Source", "select", false, ["Website", "Referral", "LinkedIn", "Advertisement", "Other"]],
      ["value", "Estimated Value ($)", "number"],
      ["status", "Lead Status", "select", false, ["New", "Qualified", "Proposal", "Won", "Lost"]]
    ],
    Deals: [
      ["name", "Deal Name", "text", true],
      ["company", "Company", "text", true],
      ["value", "Deal Value ($)", "number", true],
      ["stage", "Deal Stage", "select", false, ["Qualified", "Proposal", "Negotiation", "Won", "Lost"]],
      ["owner", "Deal Owner", "text"]
    ],
    Tasks: [
      ["title", "Task Title", "text", true],
      ["due", "Due Date", "date", true],
      ["priority", "Priority", "select", false, ["Low", "Medium", "High"]],
      ["done", "Completed", "select", false, ["false", "true"]]
    ]
  };

  const renderModal = () => {
    if (!modal) return null;
    return (
      <div className="modal-backdrop" onMouseDown={e => {
        if (e.target === e.currentTarget) setModal(null);
      }}>
        <form className="modal-card" onSubmit={saveRecord}>
          <div className="modal-heading">
            <div>
              <h2>{editing ? "Edit" : "Add New"} {modal.slice(0, -1)}</h2>
              <p>Enter the record information below.</p>
            </div>
            <button type="button" className="icon-action" onClick={() => setModal(null)}><X /></button>
          </div>

          <div className="form-grid">
            {(fields[modal] || []).map(([key, label, type, required, options]) => (
              <label className="form-field" key={key}>
                <span>{label}{required && " *"}</span>
                {type === "select" ? (
                  <select
                    required={required}
                    value={form[key] ?? (key === "done" ? "false" : options[0])}
                    onChange={e => setForm({ ...form, [key]: key === "done" ? e.target.value === "true" : e.target.value })}
                  >
                    {options.map(option => <option key={option} value={option}>{option === "true" ? "Yes" : option === "false" ? "No" : option}</option>)}
                  </select>
                ) : (
                  <input
                    type={type}
                    required={required}
                    value={form[key] ?? ""}
                    onChange={e => setForm({ ...form, [key]: type === "number" ? Number(e.target.value) : e.target.value })}
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                )}
              </label>
            ))}
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={() => setModal(null)}>Cancel</button>
            <button type="submit" className="primary-button">{editing ? "Save Changes" : "Create Record"}</button>
          </div>
        </form>
      </div>
    );
  };

  const statusBadge = (status) => (
    <span className={`status-badge ${String(status).toLowerCase()}`}>{status}</span>
  );

  const renderTable = () => {
    const columns = {
      Customers: ["name", "company", "email", "value", "status"],
      Leads: ["name", "company", "source", "value", "status"],
      Deals: ["name", "company", "value", "stage", "owner"],
      Tasks: ["title", "due", "priority", "done"]
    }[page];

    const labels = {
      name: "Name", title: "Task", company: "Company",
      email: "Email", phone: "Phone", value: "Value",
      status: "Status", source: "Source", stage: "Stage",
      owner: "Owner", due: "Due Date", priority: "Priority",
      done: "Completed"
    };

    return (
      <div className="panel data-panel">
        <div className="panel-heading">
          <div>
            <h3>All {page}</h3>
            <p>{filtered.length} records found</p>
          </div>
          <div className="table-actions">
            <button className="secondary-button" onClick={exportCSV}><Download size={15}/> Export</button>
            <button className="primary-button" onClick={() => openAdd(page)}><Plus size={16}/> Add {page.slice(0, -1)}</button>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {columns.map(col => <th key={col}>{labels[col]}</th>)}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  {columns.map(col => (
                    <td key={col}>
                      {col === "value" ? <strong>${Number(item[col] || 0).toLocaleString()}</strong> :
                       col === "status" || col === "stage" || col === "priority" ? statusBadge(item[col]) :
                       col === "done" ? statusBadge(item.done ? "Completed" : "Pending") :
                       item[col]}
                    </td>
                  ))}
                  <td>
                    <div className="row-actions">
                      <button className="icon-action" title="Edit" onClick={() => openEdit(page, item)}><Edit size={15}/></button>
                      <button className="icon-action delete-action" title="Delete" onClick={() => deleteRecord(page, item.id)}><Trash2 size={15}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={columns.length + 1} className="empty-state">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <>
      <div className="welcome-row">
        <div>
          <h1>Welcome back, John!</h1>
          <p>Here's what's happening with your business today.</p>
        </div>
        <div className="welcome-actions">
          <button className="secondary-button" onClick={exportCSV}><Download size={16}/> Export</button>
          <button className="primary-button" onClick={() => openAdd("Customers")}><Plus size={16}/> New Customer</button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div className="stat-card" key={stat.label}>
              <div className="stat-top">
                <span>{stat.label}</span>
                <div className={`stat-icon ${stat.color}`}><Icon size={20}/></div>
              </div>
              <h2>{stat.value}</h2>
              <div className="stat-bottom">
                <span className="positive"><TrendingUp size={14}/> {stat.change}</span>
                <span>vs last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="chart-grid">
        <div className="panel">
          <div className="panel-heading">
            <div><h3>Sales Performance</h3><p>Monthly revenue overview</p></div>
            <select className="small-select"><option>2026</option><option>2025</option></select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25}/>
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#edf0f5"/>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }}/>
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }}/>
              <Tooltip/>
              <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fill="url(#salesGradient)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div><h3>Lead Sources</h3><p>Leads generated by channel</p></div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={[
              {name:"Website",count:85},
              {name:"Referral",count:65},
              {name:"Social",count:48},
              {name:"Email",count:32},
              {name:"Other",count:20}
            ]}>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#edf0f5"/>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:10}}/>
              <YAxis axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:10}}/>
              <Tooltip/>
              <Bar dataKey="count" fill="#818cf8" radius={[5,5,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bottom-grid">
        <div className="panel">
          <div className="panel-heading">
            <div><h3>Recent Customers</h3><p>Latest customer registrations</p></div>
            <button className="text-button" onClick={() => setPage("Customers")}>View all <ArrowUpRight size={15}/></button>
          </div>
          {customers.slice(0, 4).map(customer => (
            <div className="customer-row" key={customer.id}>
              <div className="customer-avatar">{customer.name.charAt(0)}</div>
              <div className="customer-details">
                <strong>{customer.name}</strong>
                <span>{customer.company}</span>
              </div>
              <div className="customer-value">
                <strong>${customer.value.toLocaleString()}</strong>
                {statusBadge(customer.status)}
              </div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div><h3>Upcoming Tasks</h3><p>Stay on top of your work</p></div>
            <button className="text-button" onClick={() => setPage("Tasks")}>View all <ArrowUpRight size={15}/></button>
          </div>
          {tasks.filter(t => !t.done).slice(0, 4).map(task => (
            <div className="task-row" key={task.id}>
              <input type="checkbox" checked={task.done} onChange={() => setTasks(old => old.map(t => t.id === task.id ? {...t, done: !t.done} : t))}/>
              <div className="task-details">
                <strong>{task.title}</strong>
                <span><CalendarDays size={12}/> {task.due}</span>
              </div>
              {statusBadge(task.priority)}
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="app-shell">
      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)}/>}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Building2 size={22}/></div>
          <span>NEXUS <b>CRM</b></span>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.label} className={`nav-item ${page === item.label ? "active" : ""}`}
                onClick={() => {setPage(item.label);setSearch("");setFilter("All");setMobileOpen(false);}}>
                <Icon size={19}/><span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><TrendingUp/></div>
            <strong>Grow your business</strong>
            <p>Unlock advanced CRM features and sales insights.</p>
            <button onClick={() => setPage("Analytics")}>Explore Analytics</button>
          </div>
          <button className="nav-item"><LogOut size={18}/> Sign out</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}><Menu/></button>
            <div>
              <span className="breadcrumb">Workspace / {page}</span>
              <h2>{page}</h2>
            </div>
          </div>
          <div className="topbar-right">
            <div className="global-search">
              <Search size={17}/>
              <input placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)}/>
            </div>
            <button className="icon-button" onClick={() => notify("You're all caught up!")}>
              <Bell size={19}/><i/>
            </button>
            <div className="user-profile">
              <div className="avatar">JD</div>
              <div><strong>John Doe</strong><span>Administrator</span></div>
            </div>
          </div>
        </header>

        <div className="dashboard">
          {page === "Overview" && renderDashboard()}

          {["Customers", "Leads", "Deals", "Tasks"].includes(page) && (
            <>
              <div className="welcome-row">
                <div><h1>{page} Management</h1><p>Manage, organize and track your {page.toLowerCase()}.</p></div>
                <button className="primary-button" onClick={() => openAdd(page)}><Plus size={16}/> Add {page.slice(0, -1)}</button>
              </div>
              <div className="filter-bar">
                <div className="filter-title"><Filter size={16}/> Filter by status</div>
                <select value={filter} onChange={e => setFilter(e.target.value)}>
                  <option>All</option>
                  {(page === "Customers" ? ["Active","Inactive"] :
                    page === "Leads" ? ["New","Qualified","Proposal","Won","Lost"] :
                    page === "Deals" ? ["Qualified","Proposal","Negotiation","Won","Lost"] :
                    ["Low","Medium","High"]).map(x => <option key={x}>{x}</option>)}
                </select>
              </div>
              {renderTable()}
            </>
          )}

          {page === "Analytics" && (
            <>
              <div className="welcome-row"><div><h1>Business Analytics</h1><p>Track sales performance and business growth.</p></div><button className="secondary-button" onClick={exportCSV}><Download size={16}/> Export</button></div>
              <div className="stats-grid">{stats.map(s => <div className="stat-card" key={s.label}><div className="stat-top"><span>{s.label}</span><div className={`stat-icon ${s.color}`}><s.icon size={20}/></div></div><h2>{s.value}</h2><span className="positive">{s.change} vs last month</span></div>)}</div>
              <div className="panel">
                <div className="panel-heading"><div><h3>Revenue Growth</h3><p>Monthly sales performance</p></div></div>
                <ResponsiveContainer width="100%" height={350}><AreaChart data={salesData}><CartesianGrid strokeDasharray="4 4" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area dataKey="sales" stroke="#6366f1" fill="#818cf8" fillOpacity={.2}/></AreaChart></ResponsiveContainer>
              </div>
            </>
          )}

          {page === "Settings" && (
            <div className="panel settings-panel">
              <h3>Workspace Settings</h3>
              <p>Manage your CRM workspace preferences.</p>
              <label>Workspace name<input defaultValue="NEXUS CRM"/></label>
              <label>Administrator email<input defaultValue="admin@nexuscrm.com" type="email"/></label>
              <label>Default currency<select defaultValue="USD"><option>USD</option><option>EUR</option><option>GBP</option></select></label>
              <button className="primary-button" onClick={() => notify("Settings saved successfully")}>Save Settings</button>
            </div>
          )}
        </div>
      </main>

      {renderModal()}
      {notice && <div className="toast"><span>✓</span>{notice}</div>}
    </div>
  );
}

export default App;
