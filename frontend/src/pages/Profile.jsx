import React from 'react';

const Profile = () => {
  return (
    <div className="no-drag" style={{ paddingTop: '30px', maxWidth: '600px' }}>
      

      <div className="card text-center mb-4 flex-col items-center justify-center">
        <div style={styles.avatar}>👤</div>
        <h2 style={{ margin: '0.5rem 0 0.25rem 0' }}>Dr. Admin</h2>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>Chief Pathologist</p>
      </div>

      <div className="card">
        <h3 className="mb-3">Account Information</h3>
        <div className="flex-col gap-2">
          <div style={styles.infoRow}>
            <span style={styles.label}>Employee ID</span>
            <span style={styles.value}>EMP-001</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Department</span>
            <span style={styles.value}>Diagnostic Pathology</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Access Level</span>
            <span style={{...styles.value, color: 'var(--accent)'}}>Administrator</span>
          </div>
        </div>
        
        <div className="mt-4">
          <button className="primary w-full" onClick={() => alert('Feature coming soon - Backend pending')}>Update PIN</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    border: '2px solid var(--border-color)',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.75rem 0',
    borderBottom: '1px solid var(--border-color)',
  },
  label: {
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  value: {
    fontWeight: '600',
  }
};

export default Profile;
