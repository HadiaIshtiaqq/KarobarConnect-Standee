// standee-v1.jsx

const StandeeV1 = () => {
  return (
    <div style={{
      width: STANDEE_W,
      minHeight: STANDEE_H,
      background: 'radial-gradient(circle at 50% 15%, #183326 0%, #050a09 100%)',
      color: '#fff',
      fontFamily: '"Inter", sans-serif',
      position: 'relative',
      padding: '70px 55px'
    }}>

      {/* ─── HEADER ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <Wordmark size={24} />
        <div style={{
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 20, padding: '5px 15px',
          fontSize: 11, color: 'rgba(255,255,255,0.4)',
          fontFamily: '"JetBrains Mono", monospace',
          letterSpacing: 1
        }}>
          V1.0 • BETA
        </div>
      </div>

      {/* ─── HERO SECTION ─── */}
      <div style={{ marginBottom: 35 }}>
        <div style={{ color: '#6A9F76', fontSize: 13, fontWeight: 800, letterSpacing: 2, marginBottom: 15 }}>
          <span style={{ color: '#22C55E' }}>•</span> POS ECOMMERCE OS
        </div>
        <h1 style={{
          fontFamily: '"Space Grotesk", sans-serif',
          fontSize: 86, fontWeight: 800, lineHeight: 0.9, margin: 0, letterSpacing: -4
        }}>
          Virtualizing <br />
          Pakistan’s <br />
          <span style={{ color: '#4ADE80' }}>Retail Landscape.</span>
        </h1>
        <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.5)', marginTop: 25, maxWidth: 520, lineHeight: 1.5 }}>
          Every shop becomes a digital storefront. AI scans the tag, our POS runs the counter, the Digital Mall brings the customers.
        </p>
      </div>

      {/* ─── STATS SECTION ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 40, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 30, paddingBottom: 30, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        {[
          { v: '3s', l: 'AI TAG SCAN' },
          { v: '0', l: 'SETUP COST' },
          { v: '100%', l: 'OFFLINE READY' }
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
            <div style={{ fontSize: 54, fontWeight: 800, fontFamily: '"Space Grotesk", sans-serif', color: '#4ADE80' }}>{s.v}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 2, fontWeight: 700, marginTop: 5 }}>{s.l}</div>
            {i < 2 && <div style={{ position: 'absolute', right: 0, top: '10%', height: '80%', width: 1, background: 'rgba(255,255,255,0.1)' }} />}
          </div>
        ))}
      </div>

      {/* ─── PRODUCT VISUALIZATION ─── */}
      <div style={{ position: 'relative', marginBottom: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '95%', display: 'flex', justifyContent: 'center' }}>
          <img src="assets/PRODUCT.jpg" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} alt="Product Visualization" />
          {/* Removed typo overlays as requested */}
        </div>
      </div>

      {/* ─── FEATURES ─── */}
      <div style={{ marginBottom: 40, display: 'flex', gap: 40 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontWeight: 800, marginBottom: 25, letterSpacing: 1, whiteSpace: 'nowrap' }}>• BUILT FOR PAKISTAN'S SHOPKEEPERS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: 'AI', t: '3-second AI tag scan', d: 'Gemini reads handwritten & printed tags. Auto-filled.' },
              { icon: '∞', t: 'Works with no internet', d: 'On-device inventory. Auto-sync when back online.' },
              { icon: '*', t: 'WhatsApp on autopilot', d: 'Order confirmations sent instantly. Zero manual work.' },
              { icon: '%', t: 'Digital Mall discovery', d: 'Listed alongside every shop on your floor.' }
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.05)',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  color: '#4ADE80', fontSize: 18, fontWeight: 800, flexShrink: 0,
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  {f.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{f.t}</div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side Diagram */}
        <div style={{ width: 240, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '10px 20px', fontSize: 12, fontWeight: 700, color: '#4ADE80', marginBottom: 15, zIndex: 1, backdropFilter: 'blur(10px)' }}>
            Send WhatsApp Alert
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: 15, width: 200, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 15, position: 'relative', zIndex: 0, right: -20 }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ height: 18, borderRadius: 6, border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6 }}>
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
              </div>
            ))}
          </div>
          <div style={{ background: '#112219', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 20, padding: '10px 20px', fontSize: 12, fontWeight: 700, color: '#4ADE80', zIndex: 1, boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>
            AI Tag Processing
          </div>
        </div>
      </div>

      {/* ─── QR CALL TO ACTION ─── */}
      <div style={{
        background: '#0c1611', borderRadius: 24, padding: '25px 35px', border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', gap: 30, marginBottom: 30
      }}>
        <div style={{ background: '#fff', padding: 8, borderRadius: 12 }}>
          <FakeQR size={90} />
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#4ADE80', fontWeight: 800, marginBottom: 8, letterSpacing: 1 }}>• SCAN TO DOWNLOAD</div>
          <div style={{ fontSize: 24, fontWeight: 800, fontFamily: '"Space Grotesk", sans-serif', marginBottom: 5 }}>Start selling online <br /> this afternoon.</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>karobaar.pk · Free tier · Android & iOS</div>
        </div>
      </div>

      {/* ─── FOOTER TEAM INFO ─── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 15 }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
          <strong style={{ color: '#fff', fontSize: 14 }}>Muhammad Anas</strong> <span style={{ color: '#4ADE80', fontSize: 11, fontWeight: 700, marginLeft: 5 }}>Team Lead</span><br />
          02-134242-068
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
          <strong style={{ color: '#fff', fontSize: 14 }}>Hassan Raza Khan Niazi</strong><br />
          02-134242-028
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
          <strong style={{ color: '#fff', fontSize: 14 }}>Hadia Ishtiaq</strong><br />
          02-134242-051
        </div>
        <div style={{ width: 80, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', top: 70, left: 35 }}>
          <img src="assets/bahria_logo_new.png" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} alt="Bahria University Logo" />
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 20, fontSize: 10, color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: 2, fontWeight: 800, position: 'relative', right: 30 }}>
        BAHRIA UNIVERSITY KARACHI • DEPT. OF COMPUTER SCIENCE • SEN 220
      </div>

    </div>
  );
};

window.StandeeV1 = StandeeV1;