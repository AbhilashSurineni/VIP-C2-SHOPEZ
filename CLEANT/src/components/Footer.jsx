import { Lock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="app-footer" style={{ textAlign: 'center', padding: '40px 0 20px', borderTop: '1px solid var(--border-color)', marginTop: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>
        <Lock size={14} />
        <span>All transactional details are securely calculated and stored via MongoDB bindings.</span>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
        &copy; {new Date().getFullYear()} ShopEZ Inc. Designed with premium dark-glassmorphism visuals. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
