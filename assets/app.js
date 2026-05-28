// 토픽 월드컵 - vanilla SPA
// 라우팅은 hash 기반: #/, #/debate, #/worldcup, #/worldcup/play?size=16

(function () {
  const TOPICS = window.FRIENDSHIP_TOPICS;
  const DEBATE = window.FRIENDSHIP_DEBATE;

  const root = document.getElementById("app");

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function navigate(hash) {
    window.location.hash = hash;
  }
  function parseHash() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    const [path, query = ""] = raw.split("?");
    const params = {};
    query.split("&").filter(Boolean).forEach(kv => {
      const [k, v] = kv.split("=");
      params[decodeURIComponent(k)] = decodeURIComponent(v || "");
    });
    return { path, params };
  }
  function roundLabel(remaining) {
    if (remaining <= 2) return "결승";
    if (remaining <= 4) return "준결승";
    if (remaining <= 8) return "8강";
    if (remaining <= 16) return "16강";
    return "32강";
  }

  // ---------- views ----------
  function viewHome() {
    return `
      <div class="wrap" style="padding: 60px 24px;">
        <section class="fadein" style="margin-bottom: 60px;">
          <p class="muted" style="font-size: 14px; margin: 0 0 12px;">우정 시즌 · vol. 1</p>
          <h1 class="display">
            친구 사이엔 정답이 없다.<br />
            <span class="accent">선택만 있을 뿐.</span>
          </h1>
          <p class="lead">
            누군가는 가볍게 웃고, 누군가는 진심으로 고민한다. 둘 다 정상이다.
            오늘의 카테고리는 <strong>우정</strong>.
          </p>
        </section>

        <section class="grid-2">
          <a class="card hover" href="#/debate">
            <div class="row">
              <span class="section-title">Category 01</span>
              <span class="accent" style="color: var(--accent)">→</span>
            </div>
            <h2>토론</h2>
            <p>
              오늘의 사망토론:<br/>
              <span style="color: var(--ink)">
                "30년 절친이 '8살 때부터 너 짝사랑했어, 결혼해 줘. 거절하면 절교.' 라고 했다."
              </span>
            </p>
            <div class="chips">
              <span class="chip">찬반</span>
              <span class="chip">투표</span>
              <span class="chip">반전 있음</span>
            </div>
          </a>

          <a class="card hover" href="#/worldcup">
            <div class="row">
              <span class="section-title">Category 02</span>
              <span style="color: var(--accent)">→</span>
            </div>
            <h2>우정 월드컵</h2>
            <p>
              32명의 친구 후보. 둘씩 짝지어 살아남는 단 한 명을 찾는다.<br/>
              <span style="color: var(--ink)">8강 · 16강 · 32강 중 선택.</span>
            </p>
            <div class="chips">
              <span class="chip">32강</span>
              <span class="chip">토너먼트</span>
              <span class="chip">병맛 주의</span>
            </div>
          </a>
        </section>

        <section style="margin-top: 72px;">
          <h3 class="section-title" style="margin-bottom: 14px;">우정에 대하여</h3>
          <div class="note">
            <p>우정은 <strong>합의된 거리</strong>다. 너무 가까우면 다치고, 너무 멀면 의미가 없다.</p>
            <p>친구는 가족처럼 책임지지 않아도 되고, 연인처럼 약속하지 않아도 된다.
               그래서 우정은 <strong>매번 새로 협상</strong>해야 한다.</p>
            <p class="muted">아래 두 카테고리는 그 협상을 강제로 꺼내보는 장치다.
               가볍게 즐겨주세요. 진지해지면 손절각.</p>
          </div>
        </section>
      </div>
    `;
  }

  // ---------- debate ----------
  const debateState = {
    vote: null,    // 'pro' | 'con' | null
    showTwist: false,
    seed: null     // { pro, con }
  };

  function viewDebate() {
    if (!debateState.seed) {
      debateState.seed = {
        pro: 1230 + Math.floor(Math.random() * 400),
        con: 1480 + Math.floor(Math.random() * 400)
      };
    }
    const d = DEBATE;
    const v = debateState.vote;

    let tallyHTML = "";
    if (v) {
      const pro = debateState.seed.pro + (v === "pro" ? 1 : 0);
      const con = debateState.seed.con + (v === "con" ? 1 : 0);
      const total = pro + con;
      const proPct = Math.round((pro / total) * 100);
      const conPct = 100 - proPct;

      tallyHTML = `
        <div class="tally fadein">
          <div class="section-title" style="margin-bottom: 14px;">실시간 투표 결과</div>
          <div class="bar-row">
            <span class="name">만나준다</span>
            <div class="bar pro"><div style="width: ${proPct}%"></div></div>
            <span class="pct">${proPct}%</span>
          </div>
          <div class="bar-row">
            <span class="name">안 만난다</span>
            <div class="bar con"><div style="width: ${conPct}%"></div></div>
            <span class="pct">${conPct}%</span>
          </div>
          <div class="total">총 ${total.toLocaleString()}표 · 당신의 선택도 반영됐어요</div>

          <button class="twist-btn" id="twist-btn">
            …근데 사실 말 안 한 게 하나 있는데, 봐볼래?
          </button>
          ${debateState.showTwist ? `<div class="twist-box fadein">${esc(d.twist)}</div>` : ""}
        </div>
      `;
    }

    return `
      <div class="wrap-narrow" style="padding: 40px 24px;">
        <a class="back" href="#/">← 카테고리</a>
        <div class="eyebrow" style="margin-top: 18px;">사망 토론 · 우정 편</div>
        <h1 style="font-size: clamp(26px, 4vw, 38px); margin: 6px 0 6px; letter-spacing: -0.01em;">
          ${esc(d.title)}
        </h1>
        <p class="muted" style="margin: 0;">${esc(d.subtitle)}</p>

        <div class="note" style="margin-top: 28px;">
          <p>${esc(d.description)}</p>
        </div>

        <div class="grid-2" style="margin-top: 28px;">
          <button class="option-card ${v==='pro'?'selected':''}" data-vote="pro">
            <div class="head">찬성</div>
            <div class="label">${esc(d.pro.label)}</div>
            <ul>${d.pro.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          </button>

          <button class="option-card ${v==='con'?'selected':''}" data-vote="con">
            <div class="head">반대</div>
            <div class="label">${esc(d.con.label)}</div>
            <ul>${d.con.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          </button>
        </div>

        ${tallyHTML}

        <div style="text-align: center; margin-top: 48px; font-size: 12px; color: var(--muted);">
          다른 카테고리로 → <a href="#/worldcup" style="text-decoration: underline; text-underline-offset: 4px;">우정 월드컵</a>
        </div>
      </div>
    `;
  }

  function bindDebate() {
    document.querySelectorAll(".option-card[data-vote]").forEach(btn => {
      btn.addEventListener("click", () => {
        debateState.vote = btn.dataset.vote;
        debateState.showTwist = false;
        render();
      });
    });
    const twistBtn = document.getElementById("twist-btn");
    if (twistBtn) {
      twistBtn.addEventListener("click", () => {
        debateState.showTwist = true;
        render();
      });
    }
  }

  // ---------- worldcup select ----------
  function viewWorldcupSelect() {
    const ROUNDS = [
      { size: 8,  label: "8강",  desc: "급할 때 추천. 4판이면 우승자 결정.",     vibe: "라이트" },
      { size: 16, label: "16강", desc: "적당한 고민과 적당한 후회를 동시에.",     vibe: "스탠다드" },
      { size: 32, label: "32강", desc: "끝나면 우정의 본질을 다시 생각하게 됨.", vibe: "하드코어" }
    ];
    return `
      <div class="wrap-narrow" style="padding: 40px 24px;">
        <a class="back" href="#/">← 카테고리</a>
        <div class="eyebrow" style="margin-top: 18px;">우정 월드컵</div>
        <h1 style="font-size: clamp(26px, 4vw, 38px); margin: 6px 0 6px; letter-spacing: -0.01em;">
          몇 명이서 싸울까요?
        </h1>
        <p class="muted" style="margin: 0;">
          32명의 친구 후보 중에서 무작위로 뽑아 토너먼트를 진행합니다.
        </p>

        <div class="grid-3" style="margin-top: 32px;">
          ${ROUNDS.map(r => `
            <a class="round-card" href="#/worldcup/play?size=${r.size}">
              <div class="num">
                <span class="big">${r.label}</span>
                <span class="vibe">${r.vibe}</span>
              </div>
              <p class="desc">${esc(r.desc)}</p>
              <div class="go">시작하기 →</div>
            </a>
          `).join("")}
        </div>

        <div class="rules">
          <strong>규칙:</strong> 두 후보 중 <em>그래도 친구 하기엔 덜 짜증나는</em> 쪽을 고르세요.
          정답은 없습니다. 다음 라운드에서 후회할 수는 있습니다.
        </div>
      </div>
    `;
  }

  // ---------- worldcup play ----------
  const playState = {
    size: 0,
    pool: [],       // 현재 라운드 후보들
    winners: [],    // 이번 라운드 승자
    matchIdx: 0,
    champion: null,
    locked: false   // 애니메이션 중
  };

  function startTournament(size) {
    playState.size = size;
    playState.pool = shuffle(TOPICS).slice(0, size);
    playState.winners = [];
    playState.matchIdx = 0;
    playState.champion = null;
    playState.locked = false;
  }

  function viewWorldcupPlay(size) {
    // size가 바뀌었거나 처음이면 초기화
    if (playState.size !== size || playState.pool.length === 0 && !playState.champion) {
      startTournament(size);
    }

    if (playState.champion) {
      const c = playState.champion;
      return `
        <div class="champion-wrap fadein">
          <div class="eyebrow" style="margin-bottom: 12px;">우승</div>
          <h1 style="font-size: clamp(24px, 3.6vw, 32px); margin: 0 0 6px;">
            이 친구만큼은 끝까지 데려가신다구요?
          </h1>
          <p class="muted" style="margin: 0 0 32px;">…정말요? 후회 없으시겠어요?</p>

          <div class="champion-card">
            <div class="meta">#${c.id} · ${esc(c.tag)}</div>
            <div class="title">${esc(c.title)}</div>
            ${c.hint ? `<div class="hint">"${esc(c.hint)}"</div>` : ""}
          </div>

          <div class="btn-row">
            <button class="btn primary" id="restart-btn">다시 하기</button>
            <a class="btn ghost" href="#/worldcup">강수 다시 고르기</a>
          </div>
        </div>
      `;
    }

    const currentRoundSize = playState.pool.length;
    const left = playState.pool[playState.matchIdx * 2];
    const right = playState.pool[playState.matchIdx * 2 + 1];
    const totalMatches = Math.floor(currentRoundSize / 2);
    const progressPct = (playState.matchIdx / totalMatches) * 100;

    return `
      <div class="wrap" style="padding: 32px 24px;">
        <div class="play-head">
          <a class="back" href="#/worldcup">← 강수 선택</a>
          <div>
            <span class="round">${roundLabel(currentRoundSize)}</span>
            · ${playState.matchIdx + 1} / ${totalMatches}
          </div>
        </div>

        <div class="progress">
          <div style="width: ${progressPct}%"></div>
        </div>

        <div class="match">
          <button class="match-card" data-side="left">
            <div>
              <div class="meta">#${left.id} · ${esc(left.tag)}</div>
              <div class="title">${esc(left.title)}</div>
              ${left.hint ? `<div class="hint">"${esc(left.hint)}"</div>` : ""}
            </div>
            <div class="pick-hint">이 친구를 데려간다 →</div>
          </button>

          <div class="vs-bubble">VS</div>

          <button class="match-card right" data-side="right">
            <div>
              <div class="meta">#${right.id} · ${esc(right.tag)}</div>
              <div class="title">${esc(right.title)}</div>
              ${right.hint ? `<div class="hint">"${esc(right.hint)}"</div>` : ""}
            </div>
            <div class="pick-hint">← 이 친구를 데려간다</div>
          </button>
        </div>

        <div style="text-align: center; margin-top: 40px; font-size: 12px; color: var(--muted);">
          선택은 되돌릴 수 없습니다 (인생처럼)
        </div>
      </div>
    `;
  }

  function bindWorldcupPlay() {
    const restart = document.getElementById("restart-btn");
    if (restart) {
      restart.addEventListener("click", () => {
        startTournament(playState.size);
        render();
      });
      return;
    }

    const cards = document.querySelectorAll(".match-card[data-side]");
    cards.forEach(card => {
      card.addEventListener("click", () => {
        if (playState.locked) return;
        const side = card.dataset.side;
        const chosen = side === "left"
          ? playState.pool[playState.matchIdx * 2]
          : playState.pool[playState.matchIdx * 2 + 1];

        // 즉시 시각 피드백
        playState.locked = true;
        cards.forEach(c => {
          if (c === card) c.classList.add("picked");
          else c.classList.add("faded");
        });

        setTimeout(() => {
          playState.winners.push(chosen);
          playState.matchIdx += 1;

          const currentRoundSize = playState.pool.length;
          if (playState.matchIdx * 2 >= currentRoundSize) {
            // 라운드 종료
            if (playState.winners.length === 1) {
              playState.champion = playState.winners[0];
            } else {
              playState.pool = shuffle(playState.winners);
              playState.winners = [];
              playState.matchIdx = 0;
            }
          }
          playState.locked = false;
          render();
        }, 360);
      });
    });
  }

  // ---------- router ----------
  function render() {
    const { path, params } = parseHash();

    if (path === "/" || path === "") {
      root.innerHTML = viewHome();
      return;
    }
    if (path === "/debate") {
      root.innerHTML = viewDebate();
      bindDebate();
      return;
    }
    if (path === "/worldcup") {
      // 새 진입 시 이전 경기 상태 초기화
      playState.size = 0;
      playState.pool = [];
      playState.champion = null;
      root.innerHTML = viewWorldcupSelect();
      return;
    }
    if (path === "/worldcup/play") {
      let size = parseInt(params.size || "16", 10);
      if (![8, 16, 32].includes(size)) size = 16;
      root.innerHTML = viewWorldcupPlay(size);
      bindWorldcupPlay();
      return;
    }
    // fallback
    root.innerHTML = viewHome();
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", render);
})();
