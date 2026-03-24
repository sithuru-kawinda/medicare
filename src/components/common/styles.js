export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg-primary: #f8fafc;
    --bg-secondary: #ffffff;
    --bg-tertiary: #f1f5f9;
    --sidebar-bg: #0f172a;
    --sidebar-dark: #1e293b;
    --sidebar-hover: #334155;
    --sidebar-active: #3b82f6;
    --blue: #3b82f6;
    --blue-light: #60a5fa;
    --blue-soft: #dbeafe;
    --blue-dark: #2563eb;
    --amber: #f59e0b;
    --red: #ef4444;
    --green: #10b981;
    --purple: #8b5cf6;
    --text-primary: #0f172a;
    --text-secondary: #334155;
    --text-tertiary: #64748b;
    --text-muted: #94a3b8;
    --card: #ffffff;
    --border: #e2e8f0;
    --border-soft: #f1f5f9;
    --border-blue: #bfdbfe;
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.05);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.05);
    --shadow-blue: 0 0 0 3px rgba(59,130,246,0.1);
    --font-display: 'Sora', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --radius: 16px;
    --radius-sm: 10px;
  }

  html, body, #root { height: 100%; }

  body {
    font-family: var(--font-body);
    background: var(--bg-primary);
    color: var(--text-primary);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    font-size: 16px;
    line-height: 1.6;
  }

  /* Responsive Typography */
  h1 { font-size: clamp(2rem, 6vw, 3rem); font-weight: 700; line-height: 1.2; margin-bottom: 1rem; }
  h2 { font-size: clamp(1.5rem, 5vw, 2.25rem); font-weight: 600; line-height: 1.3; margin-bottom: 0.875rem; }
  h3 { font-size: clamp(1.25rem, 4vw, 1.75rem); font-weight: 600; line-height: 1.4; margin-bottom: 0.75rem; }
  h4 { font-size: clamp(1.125rem, 3vw, 1.5rem); font-weight: 500; line-height: 1.4; margin-bottom: 0.625rem; }
  p { font-size: clamp(0.875rem, 2vw, 1rem); line-height: 1.6; margin-bottom: 1rem; }

  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: var(--bg-tertiary); border-radius: 4px; }
  ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--blue); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideIn { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes pulse-ring { 0% { transform: scale(0.8); opacity: 0.8; } 100% { transform: scale(1.5); opacity: 0; } }
  @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  .fade-up { animation: fadeUp 0.5s ease-out both; }
  .fade-up-1 { animation-delay: 0.05s; }
  .fade-up-2 { animation-delay: 0.1s; }
  .fade-up-3 { animation-delay: 0.15s; }
  .fade-up-4 { animation-delay: 0.2s; }
  .fade-up-5 { animation-delay: 0.25s; }
  .fade-in { animation: fadeIn 0.4s ease-out both; }
  .slide-in { animation: slideIn 0.4s ease-out both; }

  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--blue); color: white;
    border: none; border-radius: 12px; padding: 12px 28px;
    font-family: var(--font-display); font-size: 15px; font-weight: 600;
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.01em;
  }
  .btn-primary:hover { background: var(--blue-dark); transform: translateY(-1px); box-shadow: 0 8px 20px rgba(59,130,246,0.2); }

  .btn-secondary {
    display: inline-flex; align-items: center; gap: 8px;
    background: white; color: var(--text-primary);
    border: 1px solid var(--border); border-radius: 12px; padding: 11px 27px;
    font-family: var(--font-display); font-size: 14px; font-weight: 500;
    cursor: pointer; transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-soft); }

  .btn-ghost {
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: var(--text-secondary);
    border: 1px solid var(--border); border-radius: 12px; padding: 11px 24px;
    font-family: var(--font-display); font-size: 14px; font-weight: 500;
    cursor: pointer; transition: all 0.2s;
  }
  .btn-ghost:hover { border-color: var(--blue); color: var(--blue); background: rgba(59,130,246,0.05); }

  .card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 24px;
    transition: all 0.2s; box-shadow: var(--shadow-sm);
  }
  .card:hover { border-color: var(--border-blue); box-shadow: var(--shadow-md); transform: translateY(-2px); }

  /* Responsive Tables */
  table { width: 100%; border-collapse: collapse; font-size: 14px; overflow-x: auto; display: block; }
  thead tr { border-bottom: 1px solid var(--border); }
  th { padding: 12px 16px; text-align: left; color: var(--text-tertiary); font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
  td { padding: 14px 16px; color: var(--text-secondary); border-bottom: 1px solid var(--border-soft); font-size: 14px; }
  tr:hover td { background: var(--bg-tertiary); }

  /* Responsive Grid */
  @media (max-width: 768px) {
    .card { padding: 16px; }
    .btn-primary, .btn-secondary, .btn-ghost { padding: 10px 20px; font-size: 13px; }
    th, td { padding: 8px 12px; font-size: 12px; }
  }

  input, select, textarea {
    width: 100%; background: var(--bg-secondary); border: 1px solid var(--border);
    border-radius: var(--radius-sm); padding: 10px 14px;
    color: var(--text-primary); font-family: var(--font-body); font-size: 14px;
    outline: none; transition: all 0.2s;
  }
  input:focus, select:focus, textarea:focus { border-color: var(--blue); box-shadow: var(--shadow-blue); }
  select option { background: var(--bg-secondary); }
  textarea { resize: vertical; }

  label { font-size: 13px; font-weight: 600; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 8px; }
  a { color: var(--blue); text-decoration: none; transition: color 0.2s; }
  a:hover { color: var(--blue-dark); }
`;

export function injectStyles() {
  if (!document.getElementById("mc-styles")) {
    const s = document.createElement("style");
    s.id = "mc-styles";
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
  }
}