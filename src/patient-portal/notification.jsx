import { useState } from "react";
import { Bell, CalendarDays, CheckCheck, FileText, Pill, Trash2 } from "lucide-react";
import "./PatientPortal.css";

const initial = [
  { id: 1, icon: CalendarDays, title: "Appointment confirmed", message: "Your General Medicine appointment with Dr. Ayesha Rahman is confirmed.", time: "Today · 9:30 AM", unread: true },
  { id: 2, icon: FileText, title: "New medical report available", message: "Your Blood Test Report is ready to view in Medical Records.", time: "Yesterday · 4:15 PM", unread: true },
  { id: 3, icon: Pill, title: "Prescription updated", message: "A prescription was added to your patient account.", time: "12 Oct 2026 · 11:20 AM", unread: false },
  { id: 4, icon: Bell, title: "Welcome to MediCare", message: "Your patient portal is ready. You can manage appointments and view your health information here.", time: "12 Aug 2026 · 10:00 AM", unread: false },
];

export default function Notifications() {
  const [items, setItems] = useState(initial);
  const unread = items.filter(n => n.unread).length;
  return <div className="patient-page">
    <div className="page-heading"><span className="eyebrow">STAY INFORMED</span><h1>Notifications</h1><p>Important updates about your appointments and healthcare.</p></div>
    <section className="content-card notification-panel">
      <div className="section-title"><h3><Bell/>Your Notifications <span className="notification-count">{unread} new</span></h3><button className="text-button" onClick={() => setItems(items.map(n => ({ ...n, unread: false })))}><CheckCheck size={16}/> Mark all as read</button></div>
      {items.map(({ id, icon: Icon, title, message, time, unread: isUnread }) => <article className={`notification-item ${isUnread ? "unread" : ""}`} key={id}><div className="notification-icon"><Icon size={20}/></div><div className="notification-copy"><b>{title}</b><p>{message}</p><small>{time}</small></div>{isUnread && <span className="unread-dot" title="Unread"/>}<button className="download-icon" aria-label="Dismiss notification" onClick={() => setItems(items.filter(n => n.id !== id))}><Trash2 size={16}/></button></article>)}
      {items.length === 0 && <p className="empty-state">You're all caught up. No notifications to show.</p>}
    </section>
  </div>;
}
