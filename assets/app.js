// 사망토론 · 우정월드컵 — vanilla SPA
// 해시 라우팅: #/, #/debate, #/worldcup, #/worldcup/play?size=16

(function () {
  const TOPICS = window.FRIENDSHIP_TOPICS;
  const DEBATE = window.FRIENDSHIP_DEBATE;
  const root = document.getElementById("app");

  // ───────── helpers ─────────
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

  // ───────── HOME ─────────
  function viewHome() {
    const tickerItems = [
      ["목숨 걸고 달려오지만", "평소엔 연락 없는 친구"],
      ["비밀은 지키지만", "내가 잘되면 못 견디는 친구"],
      ["다 퍼주지만", "5년 전 밥값까지 기억하는 친구"],
      ["언제나 내 편이지만", "내가 틀려도 내 편인 친구"],
      ["힘들 땐 1등으로 오지만", "잘될 땐 1등으로 사라지는 친구"],
      ["부르면 새벽에도 오지만", "부르기 전엔 안 오는 친구"]
    ];
    const tickerRow = tickerItems
      .map(([a, b]) => `<span class="ticker__item"><b>${esc(a)}</b><span class="ticker__dot">vs</span>${esc(b)}</span>`)
      .join('<span class="ticker__dot">·</span>');

    return `
      <div class="wrap home">
        <section class="hero fadein">
          <span class="kicker">ISSUE 01 — 우정</span>
          <h1>친구 사이엔 정답이 없다.<br /><span class="thin">선택만</span> <span class="accent">있을 뿐.</span></h1>
          <p class="lead">
            둘 다 끔찍하거나, 둘 다 사랑스럽거나. 어느 쪽이든 진짜 고민되는 친구의 딜레마.
            가볍게 웃어도 되고, 진심으로 머리 싸매도 됩니다.
          </p>
        </section>

        <div class="ticker fadein-2" aria-hidden="true">
          <div class="ticker__row">${tickerRow}<span class="ticker__dot">·</span>${tickerRow}</div>
        </div>

        <div class="stats fadein-2">
          <div class="stat"><div class="n">32</div><div class="l">개의 딜레마</div></div>
          <div class="stat"><div class="n">8·16·32</div><div class="l">강 토너먼트</div></div>
          <div class="stat"><div class="n">1</div><div class="l">개의 사망토론</div></div>
          <div class="stat"><div class="n">0</div><div class="l">개의 정답</div></div>
        </div>

        <section class="cats fadein-3">
          <a class="cat cat--dark" href="#/debate">
            <div class="cat__top">
              <span class="cat__idx">CATEGORY 01</span>
              <span class="cat__arrow">↗</span>
            </div>
            <div>
              <div class="cat__title">토론</div>
              <p class="cat__desc">
                오늘의 <span class="hl">사망토론</span>:<br />
                나를 무너뜨리고 사과 한 번 없던 친구가 위독하다.
                내 골수면 살 수 있다. <span class="hl">살릴 것인가.</span>
              </p>
            </div>
            <div class="cat__tags">
              <span class="cat__tag">찬반</span>
              <span class="cat__tag">실시간 투표</span>
              <span class="cat__tag">결말 반전</span>
            </div>
          </a>

          <a class="cat cat--light" href="#/worldcup">
            <div class="cat__top">
              <span class="cat__idx">CATEGORY 02</span>
              <span class="cat__arrow">↗</span>
            </div>
            <div>
              <div class="cat__title">우정 월드컵</div>
              <p class="cat__desc">
                장점도 단점도 뚜렷한 친구 32명.
                둘씩 맞붙여 <span class="hl">끝까지 곁에 둘 한 명</span>을 찾습니다.
                8 · 16 · 32강 중 선택.
              </p>
            </div>
            <div class="cat__tags">
              <span class="cat__tag">토너먼트</span>
              <span class="cat__tag">매번 랜덤</span>
              <span class="cat__tag">진짜 고민됨</span>
            </div>
          </a>
        </section>

        <section class="essay">
          <div class="essay__head"><span class="section-label">우정에 대하여</span></div>
          <div class="essay__grid">
            <blockquote class="pull">
              우정은 <em>합의된 거리</em>다.<br />
              너무 가까우면 다치고,<br />
              너무 멀면 의미가 없다.
            </blockquote>
            <div class="essay__body">
              <p>친구는 가족처럼 책임지지 않아도 되고, 연인처럼 약속하지 않아도 된다.
                 그래서 우정은 <strong>매번 새로 협상</strong>해야 하는 관계다.</p>
              <p>좋은 친구일수록 장점과 단점이 한 몸이다.
                 솔직한 친구는 상처도 주고, 의리 있는 친구는 부담도 준다.
                 완벽한 친구는 없고, 우리는 늘 <strong>무엇을 견딜지</strong>를 고른다.</p>
              <p class="muted">아래 두 카테고리는 그 선택을 강제로 꺼내보는 장치다.
                 진지해지면… 그것도 우정의 일부.</p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  // ───────── DEBATE ─────────
  const debateState = { vote: null, showTwist: false, seed: null };

  function viewDebate() {
    if (!debateState.seed) {
      debateState.seed = {
        pro: 1180 + Math.floor(Math.random() * 500),
        con: 1240 + Math.floor(Math.random() * 500)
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
          <div class="label">실시간 투표 결과</div>
          <div class="bar-row">
            <span class="name">${esc(d.pro.label)}</span>
            <div class="bar pro"><div style="width:${proPct}%"></div></div>
            <span class="pct">${proPct}%</span>
          </div>
          <div class="bar-row">
            <span class="name">${esc(d.con.label)}</span>
            <div class="bar con"><div style="width:${conPct}%"></div></div>
            <span class="pct">${conPct}%</span>
          </div>
          <div class="total">총 ${total.toLocaleString()}표 · 당신의 한 표도 반영됐어요</div>
          <button class="twist-btn" id="twist-btn">…근데, 끝까지 말 안 한 게 하나 있는데 봐볼래?</button>
          ${debateState.showTwist ? `<div class="twist-box fadein"><span class="serif">${esc(d.twist)}</span></div>` : ""}
        </div>`;
    }

    return `
      <div class="wrap-narrow debate">
        <a class="back" href="#/">← 카테고리</a>
        <div class="eyebrow" style="margin-top:16px;">사망 토론 · 우정 편</div>
        <h1 class="debate__title">${esc(d.title)}</h1>
        <p class="debate__sub">${esc(d.subtitle)}</p>

        <div class="scene"><span class="q">${esc(d.description)}</span></div>

        <div class="options">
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

        <div style="text-align:center; margin-top:50px; font-size:13px; color:var(--muted);">
          다른 카테고리로 → <a href="#/worldcup" style="text-decoration:underline; text-underline-offset:4px; font-weight:600;">우정 월드컵</a>
        </div>
      </div>`;
  }

  function bindDebate() {
    document.querySelectorAll(".option-card[data-vote]").forEach(btn => {
      btn.addEventListener("click", () => {
        debateState.vote = btn.dataset.vote;
        debateState.showTwist = false;
        render();
      });
    });
    const tb = document.getElementById("twist-btn");
    if (tb) tb.addEventListener("click", () => { debateState.showTwist = true; render(); });
  }

  // ───────── WORLDCUP SELECT ─────────
  function viewWorldcupSelect() {
    const ROUNDS = [
      { size: 8,  label: "8강",  desc: "가볍게 한 판. 4번 고르면 끝.",        vibe: "라이트",   matches: "총 7경기" },
      { size: 16, label: "16강", desc: "적당한 고민과 적당한 후회를 한 번에.", vibe: "스탠다드", matches: "총 15경기" },
      { size: 32, label: "32강", desc: "끝나면 인간관계를 다시 생각하게 됨.",  vibe: "하드코어", matches: "총 31경기" }
    ];
    return `
      <div class="wrap-narrow wc">
        <a class="back" href="#/">← 카테고리</a>
        <div class="eyebrow" style="margin-top:16px;">우정 월드컵</div>
        <h1 class="wc__title">몇 명이서 싸울까요?</h1>
        <p class="muted" style="margin:0;">장점도 단점도 뚜렷한 32명의 친구 중 무작위로 뽑아 토너먼트를 진행합니다.</p>

        <div class="rounds">
          ${ROUNDS.map(r => `
            <a class="round-card" href="#/worldcup/play?size=${r.size}">
              <div class="num"><span class="big">${r.label}</span><span class="vibe">${r.vibe}</span></div>
              <p class="desc">${esc(r.desc)}</p>
              <div class="meta-line">${r.matches}</div>
              <div class="go">시작하기 →</div>
            </a>`).join("")}
        </div>

        <div class="rules">
          <strong>규칙:</strong> 두 친구 중 <em>그래도 곁에 두고 싶은</em> 쪽을 고르세요.
          완벽한 사람은 없으니, 결국 <em>무엇을 견딜 수 있는지</em>의 싸움입니다.
        </div>
      </div>`;
  }

  // ───────── WORLDCUP PLAY ─────────
  const playState = { size: 0, pool: [], winners: [], matchIdx: 0, champion: null, locked: false };

  function startTournament(size) {
    playState.size = size;
    playState.pool = shuffle(TOPICS).slice(0, size);
    playState.winners = [];
    playState.matchIdx = 0;
    playState.champion = null;
    playState.locked = false;
  }

  function viewWorldcupPlay(size) {
    if (playState.size !== size || (playState.pool.length === 0 && !playState.champion)) {
      startTournament(size);
    }

    if (playState.champion) {
      const c = playState.champion;
      return `
        <div class="wrap champion fadein">
          <div class="crown">최종 우승</div>
          <h1>이 친구만큼은 끝까지 데려가신다구요?</h1>
          <p class="sub">…정말요? 후회 없으시겠어요?</p>
          <div class="champion-card">
            <div class="meta">#${c.id} · ${esc(c.tag)}</div>
            <div class="title">${esc(c.title)}</div>
            ${c.hint ? `<div class="hint">"${esc(c.hint)}"</div>` : ""}
          </div>
          <div class="btn-row">
            <button class="btn primary" id="restart-btn">다시 하기</button>
            <a class="btn ghost" href="#/worldcup">강수 다시 고르기</a>
          </div>
        </div>`;
    }

    const roundSize = playState.pool.length;
    const left = playState.pool[playState.matchIdx * 2];
    const right = playState.pool[playState.matchIdx * 2 + 1];
    const totalMatches = Math.floor(roundSize / 2);
    const progressPct = (playState.matchIdx / totalMatches) * 100;

    return `
      <div class="wrap play">
        <div class="play-head">
          <a class="back" href="#/worldcup">← 강수 선택</a>
          <div><span class="round"><span class="accent">●</span> ${roundLabel(roundSize)}</span> · ${playState.matchIdx + 1} / ${totalMatches}</div>
        </div>
        <div class="progress"><div style="width:${progressPct}%"></div></div>

        <div class="match">
          <button class="match-card" data-side="left">
            <div>
              <div class="meta"><span class="id">#${left.id}</span> · ${esc(left.tag)}</div>
              <div class="title">${esc(left.title)}</div>
              ${left.hint ? `<div class="hint">"${esc(left.hint)}"</div>` : ""}
            </div>
            <div class="pick-hint">이 친구를 데려간다 →</div>
          </button>

          <div class="vs-bubble">VS</div>

          <button class="match-card right" data-side="right">
            <div>
              <div class="meta"><span class="id">#${right.id}</span> · ${esc(right.tag)}</div>
              <div class="title">${esc(right.title)}</div>
              ${right.hint ? `<div class="hint">"${esc(right.hint)}"</div>` : ""}
            </div>
            <div class="pick-hint">← 이 친구를 데려간다</div>
          </button>
        </div>

        <div class="play-foot">선택은 되돌릴 수 없습니다 (인생처럼)</div>
      </div>`;
  }

  function bindWorldcupPlay() {
    const restart = document.getElementById("restart-btn");
    if (restart) {
      restart.addEventListener("click", () => { startTournament(playState.size); render(); });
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
        playState.locked = true;
        cards.forEach(c => c.classList.add(c === card ? "picked" : "faded"));

        setTimeout(() => {
          playState.winners.push(chosen);
          playState.matchIdx += 1;
          if (playState.matchIdx * 2 >= playState.pool.length) {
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

  // ───────── router ─────────
  function render() {
    const { path, params } = parseHash();
    window.scrollTo(0, 0);

    if (path === "/" || path === "") { root.innerHTML = viewHome(); return; }
    if (path === "/debate") { root.innerHTML = viewDebate(); bindDebate(); return; }
    if (path === "/worldcup") {
      playState.size = 0; playState.pool = []; playState.champion = null;
      root.innerHTML = viewWorldcupSelect(); return;
    }
    if (path === "/worldcup/play") {
      let size = parseInt(params.size || "16", 10);
      if (![8, 16, 32].includes(size)) size = 16;
      root.innerHTML = viewWorldcupPlay(size); bindWorldcupPlay(); return;
    }
    root.innerHTML = viewHome();
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", render);
})();
