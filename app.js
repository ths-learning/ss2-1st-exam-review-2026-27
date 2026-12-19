window.THS = (function () {
  function levelClass(pct) {
    if (pct >= 70) return 'good';
    if (pct >= 50) return 'warn';
    return 'low';
  }

  function renderNav(activePage) {
    const tabs = [
      { id: 'index', href: 'index.html', label: '總覽儀表板' },
      { id: 'mc', href: 'mc.html', label: '甲部 MC (30)' },
      { id: 'paper1', href: 'paper1.html', label: '卷一乙部 DBQ' },
      { id: 'paper2', href: 'paper2.html', label: '卷二論述題' },
      { id: 'notes', href: 'notes.html', label: '總筆記對照' }
    ];
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <a class="brand" href="index.html"><span class="brand-dot">✈</span>THS VOYAGE · 2026-27 解卷</a>
          <nav class="nav-tabs">
            ${tabs.map(t => `<a class="nav-tab ${t.id === activePage ? 'active' : ''}" href="${t.href}">${t.label}</a>`).join('')}
          </nav>
        </div>
      </header>
    `;
  }

  function typeBadge(type) {
    const map = { MC: 'mc', DBQ: 'dbq', Essay: 'essay', PO: 'po' };
    const lbl = { MC: 'MC', DBQ: 'DBQ', Essay: '論述題', PO: 'PO 表達組織' };
    return `<span class="tag ${map[type] || ''}">${lbl[type] || type}</span>`;
  }

  function renderQuestionCard(q) {
    const cls = levelClass(q.pct);
    const statLabel = q.type === 'MC'
      ? `答對率 ${q.pct}%（${Math.round(q.avgMark * q.attempts)}/${q.attempts} 人）`
      : `均分 ${q.avgMark}/${q.maxMark}（${q.pct}% · n=${q.attempts}）`;

    let mcHtml = '';
    if (q.type === 'MC' && q.counts) {
      const total = q.attempts || 1;
      mcHtml = `<div class="opt-grid">` + ['A', 'B', 'C', 'D'].map(opt => {
        const cnt = q.counts[opt] || 0;
        const pct = ((cnt / total) * 100).toFixed(1);
        const isCorrect = opt === q.answer;
        const isDist = !isCorrect && opt === q.topDistractor && cnt > 0;
        const clsOpt = isCorrect ? 'correct' : (isDist ? 'distractor' : '');
        const flag = isCorrect ? '<span class="opt-flag">✓ 正解</span>' : (isDist ? '<span class="opt-flag">⚠ 最大誘答</span>' : '');
        const text = (q.options && q.options[opt]) ? q.options[opt] : '';
        return `
          <div class="opt-item ${clsOpt}">
            <div class="opt-line"><span>${opt}. ${text} ${flag}</span><span>${cnt}人 (${pct}%)</span></div>
            <div class="opt-bar-bg"><div class="opt-bar-fg" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join('') + `</div>` + (q.counts.Blank ? `<div style="font-size:12px;color:var(--muted);margin-bottom:8px">未作答 / 空白：${q.counts.Blank} 人</div>` : '');
    }

    const ansLabel = q.type === 'MC'
      ? `<strong>正解 ${q.answer} 解析：</strong>${q.keyPoints}`
      : `<strong>評改關鍵得分點：</strong>${q.answer}`;

    const noteLine = q.noteRef ? `<div class="noteref">📖 總筆記對照：${q.noteRef}</div>` : '';

    return `
      <article class="q-card">
        <div class="q-top">
          <div class="q-tags">
            <span class="tag id">${q.id}</span>
            ${typeBadge(q.type)}
            <span class="tag">${q.topic}</span>
            <span class="tag">${q.maxMark} 分</span>
            ${q.noteRef ? `<span class="tag note">${q.noteRef.split('／')[0]}</span>` : ''}
          </div>
          <span class="score-pill ${cls}">${statLabel}</span>
        </div>
        <div class="q-prompt">${q.prompt}</div>
        ${mcHtml}
        <div class="q-detail">
          <div>${ansLabel}</div>
          <div><strong>常見失分點：</strong>${q.commonErrors}</div>
          <div class="tip"><strong>溫習建議：</strong>${q.revisionTips}</div>
          ${noteLine}
        </div>
      </article>
    `;
  }

  function renderFooter(meta) {
    return `<div class="footer">隱私保護聲明：${meta.privacyNote}<br>總筆記對照版本：<code>3 Notes/2 QM/旅遊與款待科總筆記_16-09-2026.pdf</code></div>`;
  }

  return { levelClass, renderNav, renderQuestionCard, renderFooter };
})();
