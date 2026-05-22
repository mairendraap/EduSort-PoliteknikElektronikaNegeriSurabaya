import React, { useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';

export default function ActivityLog({ logs }) {
  const logEndRef = useRef(null);

  // Auto-scroll to the bottom of logs on new entry
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="panel" style={{ height: '100%' }}>
      <div className="panel-header">
        <span>Log Aktivitas</span>
        <MessageSquare size={20} color="var(--color-primary)" />
      </div>
      
      <div className="activity-log">
        {logs.map((log) => (
          <div key={log.id} className={`log-item ${log.type}`}>
            {log.text}
          </div>
        ))}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
