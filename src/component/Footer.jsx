import { Link } from 'react-router-dom';

export default function Footer() {
  const whiteText = {
    color: '#ffffff',
    textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #c6881c 0%, #dfa02c 50%, #c6881c 100%)',
        borderTop: '2px solid rgba(34, 24, 15, 0.35)',
        padding: '24px 40px',
        color: '#ffffff',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <div
            className="brand-font"
            style={{ ...whiteText, fontSize: '19px', fontWeight: 'bold' }}
          >
            TBR Catering &amp; Events
          </div>
          <div style={{ ...whiteText, fontSize: '13px', marginTop: '4px' }}>
           <p>Authentic South Indian Feasts for Weddings, Celebrations &amp; Events</p> 
            <p>Phone: 9361196204</p>
            <p>Instagram: tbr_eventz</p>
          </div>
          
        </div>

        
      </div>
    </footer>
  );
}