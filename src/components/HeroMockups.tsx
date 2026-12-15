/** Decorative product mockups (desktop dashboard + phone) used in the hero. */
export default function HeroMockups() {
  return (
    <div className="mock-wrap" aria-hidden="true">
      <div className="mock-desktop-pos">
        <div className="mock-desktop">
          <div className="mock-titlebar">
            <span style={{ background: '#FF6B5E' }} />
            <span style={{ background: '#F5C04B' }} />
            <span style={{ background: '#3DC47A' }} />
            <em>On-chain · Home</em>
          </div>
          <div className="mock-body">
            <div className="mock-rail">
              <span className="r-accent" />
              <span className="r-tint" />
              <span /><span /><span /><span />
            </div>
            <div className="mock-main">
              <div className="mock-balance">
                <div className="mb-label">Total balance</div>
                <div className="mb-amount">
                  12,480.35 <small>₳</small>
                </div>
                <div className="mb-actions">
                  <span className="primary">Send</span>
                  <span>Receive</span>
                  <span>Stake</span>
                </div>
              </div>
              <div className="mock-cards">
                <div>
                  <div className="mc-label">Staking</div>
                  <div className="mc-value">BLOOM · Active</div>
                  <div className="bar"><i style={{ width: '64%' }} /></div>
                </div>
                <div>
                  <div className="mc-label">Rewards</div>
                  <div className="mc-value">38.214 ₳</div>
                  <div className="mc-ok">Ready to claim</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mock-phone-pos">
        <div className="mock-phone">
          <div className="mock-screen">
            <div className="ms-head">
              <span className="avatar">A1</span>
              <b>Main savings</b>
              <span className="spacer" />
              <span className="dot" />
            </div>
            <div className="ms-balance">
              <div className="mb-label">Total balance</div>
              <div className="mb-amount">12,480.35 ₳</div>
              <span className="pill">+ 38.2 ₳ rewards</span>
            </div>
            <div className="ms-grid"><span /><span /><span /><span /></div>
            <div className="ms-epoch">
              Epoch <b>214</b> · 1 d 20 h left
              <div className="bar"><i style={{ width: '62%' }} /></div>
            </div>
            <span className="spacer" />
            <div className="ms-tabbar"><span className="on" /><span /><span /><span /><span /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
