    const state = {
      tab: 'directory',
      viewMode: 'cards',
      location: 'ALL',
      search: '',
      category: 'ALL',
      admission: 'ALL',
      bus: 'ALL',
      sort: 'dist_asc',
      maxBudget: 1500000,
      maxDist: 999,
      escalation: 15,
      boards: new Set(),
      tags: new Set(),
      shortlistOnly: false,
      hideUnverifiedFee: false,
      shortlist: new Set(),
      compare: new Set(),
      activeModalId: null
    };

    try {
      const saved = JSON.parse(localStorage.getItem('kharadi_schools_shortlist_v2') || '[]');
      if (Array.isArray(saved)) saved.forEach(id => state.shortlist.add(id));
    } catch (e) {}

    function saveShortlist() {
      try { localStorage.setItem('kharadi_schools_shortlist_v2', JSON.stringify(Array.from(state.shortlist))); } catch (e) {}
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    function formatINR(num) {
      if (num === null || num === undefined || Number.isNaN(num)) return 'Unpublished';
      return '₹' + Math.round(num).toLocaleString('en-IN');
    }

    function formatLakhs(num) {
      if (num === null || num === undefined || Number.isNaN(num)) return '—';
      if (num >= 100000) return '₹' + (num / 100000).toFixed(2) + 'L';
      return '₹' + Math.round(num / 1000) + 'K';
    }

    function getProjectedFee(s) {
      if (s.annualFee === null) return null;
      if (s.feeLocked || s.category === 'KV') return s.annualFee;
      return Math.round(s.annualFee * (1 + state.escalation / 100));
    }

    function getProjectedFirstYear(s) {
      if (s.firstYearTotal === null) return null;
      if (s.feeLocked || s.category === 'KV' || s.annualFee === null) return s.firstYearTotal;
      return Math.round(s.firstYearTotal + (getProjectedFee(s) - s.annualFee));
    }

    function renderLocationBar() {
      const bar = document.getElementById('locationBar');
      bar.innerHTML = LOCATIONS.map(loc => {
        const count = loc === 'ALL' ? SCHOOLS.length : SCHOOLS.filter(s => s.location === loc).length;
        if (loc !== 'ALL' && count === 0) return '';
        const active = state.location === loc;
        return `<button data-loc="${loc}" type="button" class="px-3 py-1 rounded-full text-xs font-semibold border transition ${active ? 'loc-active' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}">${loc === 'ALL' ? 'All Areas' : loc} <span class="opacity-70 ml-0.5">${count}</span></button>`;
      }).join('');
    }

    function getMapQuery(s) {
      return `${s.name}, ${s.locality}, Pune, Maharashtra`;
    }
    function getMapUrl(s) {
      return s.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getMapQuery(s))}`;
    }
    function getDirectionsUrl(s) {
      return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Majestique Evolvus, Ashoka Nagar, Kharadi, Pune, Maharashtra')}&destination=${encodeURIComponent(getMapQuery(s))}`;
    }

    function getFilteredSchools() {
      const q = state.search.trim().toLowerCase();
      let list = SCHOOLS.filter(s => {
        if (state.shortlistOnly && !state.shortlist.has(s.id)) return false;
        if (state.location !== 'ALL' && s.location !== state.location) return false;
        if (state.category !== 'ALL' && s.category !== state.category) return false;
        if (state.admission !== 'ALL' && s.admissionMode !== state.admission) return false;
        if (s.distance > state.maxDist) return false;
        if (state.bus === 'AVAILABLE' && s.busStatus === 'unverified') return false;
        if (state.bus === 'KHARADI' && s.busStatus !== 'kharadi') return false;
        if (state.boards.size > 0 && !s.boards.some(b => state.boards.has(b))) return false;
        if (state.tags.size > 0 && !Array.from(state.tags).every(t => s.tags.includes(t))) return false;

        const proj = getProjectedFee(s);
        if (state.hideUnverifiedFee && proj === null) return false;
        if (proj !== null && proj > state.maxBudget) return false;

        if (q) {
          const cr = COLLECTIVE_REVIEWS[s.id] || {};
          const hay = [s.name, s.location, s.locality, s.boards.join(' '), s.category, s.admissionCriteria, s.reviewPros, s.reviewCons, s.highlights, cr.reddit || '', cr.portals || '', cr.complaints || '', cr.official || ''].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list.sort((a, b) => {
        if (state.sort === 'dist_asc') return a.distance - b.distance;
        if (state.sort === 'rating_desc') return (b.rating || 0) - (a.rating || 0);
        if (state.sort === 'fee_asc') {
          const fa = getProjectedFee(a), fb = getProjectedFee(b);
          if (fa === null && fb === null) return 0;
          if (fa === null) return 1;
          if (fb === null) return -1;
          return fa - fb;
        }
        if (state.sort === 'fee_desc') {
          const fa = getProjectedFee(a), fb = getProjectedFee(b);
          if (fa === null && fb === null) return 0;
          if (fa === null) return 1;
          if (fb === null) return -1;
          return fb - fa;
        }
        if (state.sort === 'str_asc') return (a.str ?? 999) - (b.str ?? 999);
        return 0;
      });
      return list;
    }

    function boardBadgeClass(b) {
      if (b === 'IB') return 'bg-purple-50 text-purple-700 border-purple-200';
      if (b === 'IGCSE') return 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200';
      if (b === 'ICSE') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      if (b === 'CBSE') return 'bg-blue-50 text-blue-700 border-blue-200';
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }

    function busBadgeHtml(status) {
      if (status === 'kharadi') return '<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Kharadi Bus</span>';
      if (status === 'available') return '<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">Bus Avail.</span>';
      return '<span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">Unverified</span>';
    }

    function renderKpis(list) {
      document.getElementById('kpiTotal').textContent = SCHOOLS.length;
      document.getElementById('kpiCount').textContent = list.length;
      document.getElementById('kpiDefence').textContent = list.filter(s => s.category === 'KV' || s.category === 'Defence').length;
      document.getElementById('kpiBus').textContent = list.filter(s => s.busStatus !== 'unverified').length;
      document.getElementById('kpiShortlist').textContent = state.shortlist.size;
      document.getElementById('headerShortlistCount').textContent = state.shortlist.size;
      document.getElementById('headerCompareCount').textContent = state.compare.size;

      const fees = list.map(getProjectedFee).filter(f => f !== null).sort((a, b) => a - b);
      if (fees.length > 0) {
        const mid = Math.floor(fees.length / 2);
        const median = fees.length % 2 !== 0 ? fees[mid] : (fees[mid - 1] + fees[mid]) / 2;
        document.getElementById('kpiMedian').textContent = formatLakhs(median);
      } else {
        document.getElementById('kpiMedian').textContent = '—';
      }
      document.getElementById('kpiEscalationLabel').textContent = state.escalation === 0 ? 'Published base' : `+${state.escalation}% (KVs exempt)`;
    }

    function renderDirectory(list) {
      const emptyEl = document.getElementById('emptyState');
      const cardsEl = document.getElementById('cardsContainer');
      const tableWrap = document.getElementById('tableContainer');
      const tableBody = document.getElementById('tableBody');

      if (list.length === 0) {
        emptyEl.classList.remove('hidden');
        cardsEl.classList.add('hidden');
        tableWrap.classList.add('hidden');
        return;
      }
      emptyEl.classList.add('hidden');

      if (state.viewMode === 'cards') {
        cardsEl.classList.remove('hidden');
        tableWrap.classList.add('hidden');
        cardsEl.innerHTML = list.map(s => {
          const proj = getProjectedFee(s);
          const isStar = state.shortlist.has(s.id);
          const isCmp = state.compare.has(s.id);
          const catBadge = s.category === 'KV'
            ? '<span class="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">KV</span>'
            : s.category === 'Defence'
              ? '<span class="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold">Defence</span>'
              : '';
          const boardsHtml = s.boards.map(b => `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold border ${boardBadgeClass(b)}">${b}</span>`).join('');
          const ratingCls = s.rating >= 4.2 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : s.rating >= 3.5 ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-rose-700 bg-rose-50 border-rose-200';
          return `
            <article class="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-1 mb-1.5">
                      ${catBadge}${boardsHtml}
                      <span class="text-[11px] font-semibold text-slate-500 ml-0.5">${s.distance.toFixed(1)} km</span>
                      <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${ratingCls}">★ ${s.rating.toFixed(1)}</span>
                    </div>
                    <h3 class="text-sm font-bold text-slate-900 leading-snug">${s.name}</h3>
                    <a href="${getMapUrl(s)}" target="_blank" rel="noopener noreferrer" title="Open exact location in Google Maps" class="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-700 truncate max-w-full mt-0.5 group">
                      <i data-lucide="map-pin" class="w-3 h-3 text-rose-500 shrink-0"></i>
                      <span class="truncate group-hover:underline">${s.location} · ${s.locality}</span>
                    </a>
                  </div>
                  <button data-star="${s.id}" type="button" title="Shortlist" class="p-1.5 rounded-lg hover:bg-slate-100 shrink-0">
                    <i data-lucide="star" class="w-4 h-4 ${isStar ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}"></i>
                  </button>
                </div>

                <div class="grid grid-cols-2 gap-2 mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <div class="text-[10px] font-semibold uppercase text-slate-400">${s.category === 'KV' || s.feeLocked ? 'Annual Fee' : (state.escalation > 0 ? 'Est. 2028–29 / yr' : 'Annual Fee')}</div>
                    <div class="text-sm font-bold text-slate-900 mt-0.5">${proj !== null ? formatINR(proj) : 'Enquire'}</div>
                    <div class="text-[10px] text-slate-400 truncate">${s.admissionBadge}</div>
                  </div>
                  <div>
                    <div class="text-[10px] font-semibold uppercase text-slate-400">STR &amp; Bus</div>
                    <div class="text-xs font-semibold text-slate-700 mt-0.5">STR: ${s.strText}</div>
                    <div class="mt-1">${busBadgeHtml(s.busStatus)}</div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-1 mt-2">
                  ${(COLLECTIVE_REVIEWS[s.id]?.redditUrl) ? '<span class="px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-700 text-[9px] font-bold">r/pune</span>' : ''}
                  ${(COLLECTIVE_REVIEWS[s.id]?.mpdUrl) ? '<span class="px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-sky-700 text-[9px] font-bold">Official Record</span>' : ''}
                  <span class="text-[10px] text-slate-400 truncate">${(COLLECTIVE_REVIEWS[s.id]?.portals || s.ratingSource).split('·')[0].trim()}</span>
                </div>
                <p class="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">${(COLLECTIVE_REVIEWS[s.id]?.reddit && !COLLECTIVE_REVIEWS[s.id].reddit.startsWith('No ')) ? '<strong class="text-orange-700">r/pune:</strong> ' + COLLECTIVE_REVIEWS[s.id].reddit : '<strong class="text-slate-800">Summary:</strong> ' + s.reviewPros}</p>
              </div>

              <div class="flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-slate-100">
                <div class="flex items-center gap-3">
                  <label class="inline-flex items-center gap-1 text-xs font-medium text-slate-600 cursor-pointer select-none">
                    <input data-cmp="${s.id}" type="checkbox" ${isCmp ? 'checked' : ''} class="rounded border-slate-300 text-indigo-600" />
                    Cmp
                  </label>
                  <a href="${s.website}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-700">
                    <i data-lucide="globe" class="w-3.5 h-3.5"></i> Site
                  </a>
                  <a href="${getMapUrl(s)}" target="_blank" rel="noopener noreferrer" title="Open in Google Maps" class="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-800">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> Map
                  </a>
                </div>
                <button data-open="${s.id}" type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800">
                  How to Apply &amp; Details <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </article>
          `;
        }).join('');
      } else {
        cardsEl.classList.add('hidden');
        tableWrap.classList.remove('hidden');
        tableBody.innerHTML = list.map(s => {
          const proj = getProjectedFee(s);
          const isStar = state.shortlist.has(s.id);
          const isCmp = state.compare.has(s.id);
          return `
            <tr class="hover:bg-slate-50 transition">
              <td class="py-2.5 px-3">
                <div class="flex items-center gap-2">
                  <button data-star="${s.id}" type="button"><i data-lucide="star" class="w-4 h-4 ${isStar ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}"></i></button>
                  <input data-cmp="${s.id}" type="checkbox" ${isCmp ? 'checked' : ''} class="rounded border-slate-300 text-indigo-600" />
                </div>
              </td>
              <td class="py-2.5 px-3">
                <div class="font-semibold text-slate-900">${s.name}</div>
                <a href="${getMapUrl(s)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600">
                  <i data-lucide="map-pin" class="w-3 h-3 text-rose-500"></i> ${s.location} · ${s.locality}
                </a>
              </td>
              <td class="py-2.5 px-2 whitespace-nowrap text-xs font-medium">${s.distance.toFixed(1)} km</td>
              <td class="py-2.5 px-2 whitespace-nowrap">${s.boards.map(b => `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold border ${boardBadgeClass(b)} mr-1">${b}</span>`).join('')}</td>
              <td class="py-2.5 px-2 whitespace-nowrap text-xs text-slate-700">${s.admissionBadge}</td>
              <td class="py-2.5 px-2 text-right whitespace-nowrap font-bold text-slate-900">${proj !== null ? formatINR(proj) : 'Enquire'}</td>
              <td class="py-2.5 px-2 text-center whitespace-nowrap text-xs font-bold text-emerald-700">★ ${s.rating.toFixed(1)}</td>
              <td class="py-2.5 px-2 whitespace-nowrap">${busBadgeHtml(s.busStatus)}</td>
              <td class="py-2.5 px-3 text-right whitespace-nowrap space-x-1">
                <a href="${getMapUrl(s)}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-medium">Map</a>
                <a href="${s.website}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-medium">Site</a>
                <button data-open="${s.id}" type="button" class="px-2 py-1 rounded bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold">Details</button>
              </td>
            </tr>
          `;
        }).join('');
      }
      if (window.lucide) lucide.createIcons();
    }

    let scatterChartInst = null, boardChartInst = null, barChartInst = null;
    function renderCharts(list) {
      if (typeof Chart === 'undefined') return;
      const colors = { CBSE: '#2563eb', ICSE: '#059669', IB: '#7c3aed', IGCSE: '#c026d3', SSC: '#d97706' };

      const scMap = {};
      list.forEach(s => {
        const fee = getProjectedFee(s);
        if (fee === null) return;
        const p = s.boards[0] || 'CBSE';
        if (!scMap[p]) scMap[p] = { label: p, data: [], backgroundColor: (colors[p] || '#64748b') + 'cc', pointRadius: 7 };
        scMap[p].data.push({ x: s.distance, y: +(fee / 100000).toFixed(2), schoolName: s.name });
      });
      if (scatterChartInst) scatterChartInst.destroy();
      scatterChartInst = new Chart(document.getElementById('scatterChart'), {
        type: 'scatter',
        data: { datasets: Object.values(scMap) },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { tooltip: { callbacks: { label: c => `${c.raw.schoolName}: ₹${c.raw.y}L/yr · ${c.raw.x} km` } } },
          scales: { x: { title: { display: true, text: 'Distance from Majestique Evolvus (km)' }, min: 0, max: Math.max(10, Math.ceil((list.reduce((m, s) => Math.max(m, s.distance), 10) + 1))) }, y: { title: { display: true, text: 'Annual Fee (₹ Lakhs)' }, beginAtZero: true } }
        }
      });

      const bCounts = {};
      list.forEach(s => { const p = s.boards[0] || 'CBSE'; bCounts[p] = (bCounts[p] || 0) + 1; });
      const bLabels = Object.keys(bCounts);
      if (boardChartInst) boardChartInst.destroy();
      boardChartInst = new Chart(document.getElementById('boardChart'), {
        type: 'doughnut',
        data: { labels: bLabels, datasets: [{ data: bLabels.map(l => bCounts[l]), backgroundColor: bLabels.map(l => colors[l] || '#64748b') }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
      });

      const bItems = list.map(s => ({ name: s.name.length > 26 ? s.name.slice(0, 24) + '…' : s.name, fee: getProjectedFee(s), board: s.boards[0] }))
        .filter(x => x.fee !== null).sort((a, b) => a.fee - b.fee).slice(0, 25);
      if (barChartInst) barChartInst.destroy();
      barChartInst = new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: { labels: bItems.map(x => x.name), datasets: [{ data: bItems.map(x => x.fee), backgroundColor: bItems.map(x => colors[x.board] || '#4f46e5'), borderRadius: 6 }] },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => formatINR(c.raw) + '/yr' } } },
          scales: { x: { ticks: { callback: v => formatLakhs(v) } } }
        }
      });
    }

    function renderCompare() {
      const emptyEl = document.getElementById('compareEmpty');
      const wrapEl = document.getElementById('compareTableWrap');
      const tbl = document.getElementById('compareTable');
      const items = Array.from(state.compare).map(id => SCHOOLS.find(s => s.id === id)).filter(Boolean);
      if (items.length === 0) { emptyEl.classList.remove('hidden'); wrapEl.classList.add('hidden'); return; }
      emptyEl.classList.add('hidden'); wrapEl.classList.remove('hidden');

      const head = items.map(s => `
        <th class="p-3.5 bg-slate-50 border-b border-l border-slate-200 align-top">
          <div class="flex items-start justify-between gap-2">
            <div><div class="text-sm font-bold text-slate-900">${s.name}</div><div class="text-xs font-normal text-slate-500">${s.location} · ${s.distance.toFixed(1)} km</div></div>
            <button data-cmp-remove="${s.id}" type="button" class="text-slate-400 hover:text-rose-600"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
        </th>
      `).join('');

      const row = (lbl, fn) => `<tr class="border-b border-slate-100"><td class="p-3 text-xs font-bold text-slate-600 bg-slate-50/70 w-36 align-top">${lbl}</td>${items.map(s => `<td class="p-3 text-xs text-slate-700 border-l border-slate-100 align-top">${fn(s)}</td>`).join('')}</tr>`;
      tbl.innerHTML = `<thead><tr><th class="p-3.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">Attribute</th>${head}</tr></thead><tbody>
        ${row('Website', s => `<a href="${s.website}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 font-semibold hover:underline">Open Official Site ↗</a>`)}
        ${row('Board / Type', s => `${s.boards.join(', ')} (${s.category})`)}
        ${row('Annual Fee (Proj.)', s => { const p = getProjectedFee(s); return p !== null ? `<strong class="text-indigo-700">${formatINR(p)}/yr</strong>` : 'Enquire'; })}
        ${row('All-Class Progression', s => s.feeProgression.map(r => `<div><strong>${r[0]}:</strong> ${r[1]}</div>`).join(''))}
        ${row('Admission Criteria', s => `<strong>${s.admissionBadge}</strong><div class="mt-1">${s.admissionCriteria}</div>`)}
        ${row('Parent Rating', s => `<strong>★ ${s.rating.toFixed(1)}</strong> (${s.ratingSource})`)}
        ${row('Parent Praise', s => `<span class="text-emerald-800">${s.reviewPros}</span>`)}
        ${row('Red Flags / Cons', s => `<span class="text-rose-800">${s.reviewCons}</span>`)}
        ${row('Bus / STR', s => `STR: ${s.strText} · ${s.busText}`)}
      </tbody>`;
      if (window.lucide) lucide.createIcons();
    }

    function openModal(id) {
      const s = SCHOOLS.find(x => x.id === id);
      if (!s) return;
      state.activeModalId = id;
      document.getElementById('modalCorridor').textContent = `${s.location} · ${s.category} · ${s.distance.toFixed(1)} km from Majestique Evolvus`;
      document.getElementById('modalTitle').textContent = s.name;
      document.getElementById('modalSub').textContent = `${s.locality} · ${s.boards.join(', ')} · ★ ${s.rating.toFixed(1)} (${s.ratingSource})`;
      document.getElementById('modalWebsiteBtn').href = s.website;
      document.getElementById('modalMapBtn').href = getMapUrl(s);

      const proj = getProjectedFee(s);
      const firstYr = getProjectedFirstYear(s);
      const progRows = s.feeProgression.map(([k, v]) => `<tr class="border-b border-slate-100 last:border-0"><td class="py-1.5 pr-3 text-xs font-medium text-slate-600">${k}</td><td class="py-1.5 text-xs font-semibold text-slate-900 text-right">${v}</td></tr>`).join('');
      const brkRows = s.breakdown.map(([k, v]) => `<tr class="border-b border-slate-100 last:border-0"><td class="py-1.5 pr-3 text-xs font-medium text-slate-600">${k}</td><td class="py-1.5 text-xs font-semibold text-slate-900 text-right">${v}</td></tr>`).join('');
      const srcHtml = s.sources.map(src => `<a href="${src.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-xs font-medium text-slate-700 hover:text-indigo-700 border border-slate-200">${src.label} <i data-lucide="external-link" class="w-3 h-3"></i></a>`).join('');

      document.getElementById('modalContent').innerHTML = `
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100">
            <div class="text-[11px] font-semibold text-indigo-700 uppercase">Projected 2028–29 / yr</div>
            <div class="text-xl font-bold text-indigo-900 mt-0.5">${proj !== null ? formatINR(proj) : 'Enquire'}</div>
            <div class="text-[11px] text-indigo-600 mt-0.5">Base (${s.feeYear}): ${s.annualFeeDisplay}</div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">1st-Year Total Est.</div>
            <div class="text-xl font-bold text-slate-900 mt-0.5">${firstYr !== null ? formatINR(firstYr) : '—'}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Ref. deposit: ${s.refundableDeposit > 0 ? formatINR(s.refundableDeposit) : '—'}</div>
          </div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Google Maps Location &amp; Route</h3>
          <div class="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="text-xs text-slate-800 leading-snug">
              <div class="font-semibold text-slate-900 flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-rose-600 shrink-0"></i> ${s.locality}, Pune</div>
              <div class="text-[11px] text-slate-600 mt-0.5">Area: ${s.location} · Approx. ${s.distance.toFixed(1)} km from Majestique Evolvus</div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <a href="${getMapUrl(s)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-700 hover:bg-rose-100 text-[11px] font-semibold">
                <i data-lucide="external-link" class="w-3 h-3"></i> Open Pin
              </a>
              <a href="${getDirectionsUrl(s)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 text-[11px] font-semibold">
                <i data-lucide="navigation" class="w-3 h-3"></i> Directions
              </a>
            </div>
          </div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">How to Get Admission (Class 1 Step-by-Step)</h3>
          ${(() => {
            const g = getAdmissionGuide(s);
            const stepsHtml = g.steps.map((st, idx) => `<li class="flex gap-2"><span class="w-4 h-4 rounded-full bg-sky-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span><span>${st}</span></li>`).join('');
            const docsHtml = g.docs.map(d => `<li class="flex items-start gap-1.5"><span class="text-sky-600 font-bold">•</span><span>${d}</span></li>`).join('');
            return `
              <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-800 leading-relaxed space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="inline-block px-2 py-0.5 rounded bg-sky-700 text-white text-[10px] font-bold">${s.admissionBadge}</span>
                  <span class="text-[11px] font-semibold text-sky-900">Window: ${g.window}</span>
                </div>
                <p class="text-[11px] text-slate-700 bg-white/70 border border-sky-100 rounded-lg px-2.5 py-1.5"><strong class="text-slate-900">Eligibility / Rule:</strong> ${s.admissionCriteria}</p>
                <div>
                  <div class="text-[11px] font-bold text-sky-950 uppercase tracking-wide mb-1">Step-by-Step Process</div>
                  <ol class="space-y-1.5 text-[11px] text-slate-800">${stepsHtml}</ol>
                </div>
                <div class="pt-2 border-t border-sky-200/70">
                  <div class="text-[11px] font-bold text-sky-950 uppercase tracking-wide mb-1">Documents Checklist</div>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-700">${docsHtml}</ul>
                </div>
                <div class="pt-2 border-t border-sky-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div class="text-[11px] text-slate-600"><strong class="text-slate-800">Contact / Tip:</strong> ${g.contact} — ${g.tip}</div>
                  <a href="${g.applyUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-sky-700 text-white hover:bg-sky-800 text-[11px] font-semibold shrink-0">
                    Admission Portal <i data-lucide="external-link" class="w-3 h-3"></i>
                  </a>
                </div>
              </div>
            `;
          })()}
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Collective Multi-Source Reviews &amp; Official Records</h3>
          ${(() => {
            const cr = COLLECTIVE_REVIEWS[s.id] || {};
            const rLink = cr.redditUrl ? `<a href="${cr.redditUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700 hover:underline mt-1">View r/pune thread <i data-lucide="external-link" class="w-3 h-3"></i></a>` : '';
            const mLink = cr.mpdUrl ? `<a href="${cr.mpdUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:underline mt-1">Open Official Disclosure / Record <i data-lucide="external-link" class="w-3 h-3"></i></a>` : '';
            const gRevUrl = getMapUrl(s);
            return `
              <div class="space-y-2.5 text-xs">
                <div class="p-3 rounded-xl bg-orange-50/70 border border-orange-200 text-slate-800 leading-relaxed">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <strong class="text-orange-800">Reddit (r/pune) Unfiltered Feedback</strong>
                    <span class="px-1.5 py-0.5 rounded bg-orange-100 text-orange-800 text-[10px] font-semibold">${cr.redditUrl ? 'Thread Found' : 'No Thread'}</span>
                  </div>
                  <div>${cr.reddit || 'No r/pune mention found.'}</div>
                  ${rLink}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 leading-relaxed">
                    <strong class="block text-emerald-800 mb-1">✓ Praise (${cr.portals || s.ratingSource})</strong>${s.reviewPros}
                    <div class="mt-1.5"><a href="${gRevUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-800 hover:underline inline-flex items-center gap-1">Google Maps Reviews <i data-lucide="external-link" class="w-3 h-3"></i></a></div>
                  </div>
                  <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 leading-relaxed">
                    <strong class="block text-rose-800 mb-1">⚠ 1–3★ Complaints &amp; Watchouts</strong>${cr.complaints || s.reviewCons}
                  </div>
                </div>
                <div class="p-3 rounded-xl bg-sky-50/70 border border-sky-200 text-slate-800 leading-relaxed">
                  <strong class="block text-sky-900 mb-1">📋 Objective Official Records (Affiliation / Board Pass % / Staff)</strong>
                  <div>${cr.official || 'Verify Mandatory Public Disclosure directly on school website.'}</div>
                  ${mLink}
                </div>
              </div>
            `;
          })()}
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Future Expense View: All-Classes Fee Progression</h3>
          <div class="bg-white rounded-xl border border-slate-200 px-3.5 py-1"><table class="w-full">${progRows}</table></div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Class 1 Fee Breakdown</h3>
          <div class="bg-white rounded-xl border border-slate-200 px-3.5 py-1"><table class="w-full">${brkRows}</table></div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Transport &amp; Overall Growth</h3>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-1.5">
            <div>${busBadgeHtml(s.busStatus)} <span class="ml-1">${s.busText}</span></div>
            <div><strong class="text-slate-900">STR:</strong> ${s.strText} · ${s.highlights}</div>
          </div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Verified Sources</h3>
          <div class="flex flex-wrap gap-2">${srcHtml}</div>
        </div>
      `;

      syncModalButtons();
      document.getElementById('detailModal').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    function syncModalButtons() {
      const id = state.activeModalId;
      if (!id) return;
      const isStar = state.shortlist.has(id);
      const isCmp = state.compare.has(id);
      document.getElementById('modalShortlistBtn').innerHTML = `<i data-lucide="star" class="w-3.5 h-3.5 ${isStar ? 'text-amber-500 fill-amber-400' : ''}"></i> ${isStar ? 'Shortlisted' : 'Shortlist'}`;
      document.getElementById('modalCompareBtn').innerHTML = `<i data-lucide="columns-3" class="w-3.5 h-3.5"></i> ${isCmp ? 'Remove Compare' : 'Compare'}`;
      if (window.lucide) lucide.createIcons();
    }

    function closeModal() { document.getElementById('detailModal').classList.add('hidden'); state.activeModalId = null; }
    function toggleShortlist(id) {
      if (state.shortlist.has(id)) { state.shortlist.delete(id); showToast('Removed from shortlist'); }
      else { state.shortlist.add(id); showToast('Added to shortlist'); }
      saveShortlist(); renderAll(); syncModalButtons();
    }
    function toggleCompare(id) {
      if (state.compare.has(id)) { state.compare.delete(id); showToast('Removed from compare'); }
      else {
        if (state.compare.size >= 4) { showToast('Max 4 schools can be compared at once'); renderAll(); return; }
        state.compare.add(id); showToast(`Added to compare (${state.compare.size}/4)`);
      }
      renderAll(); syncModalButtons();
    }
    function switchTab(tabName) {
      state.tab = tabName;
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.classList.toggle('border-indigo-400', active); btn.classList.toggle('text-white', active);
        btn.classList.toggle('font-semibold', active); btn.classList.toggle('border-transparent', !active);
        btn.classList.toggle('text-slate-300', !active);
      });
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById(`tab-${tabName}`).classList.remove('hidden');
      document.getElementById('filterPanel').classList.toggle('hidden', !(tabName === 'directory' || tabName === 'analytics'));
      renderAll();
    }
    function exportCsv() {
      const list = getFilteredSchools();
      const headers = ['School', 'Location', 'Exact Address / Locality', 'Google Maps Link', 'Category', 'Dist (km)', 'Boards', 'Official Website', 'Portal Ratings', 'Reddit (r/pune)', '1-3 Star Complaints', 'Objective Official Records', 'Disclosure Link', 'Admission Mode', 'Base Annual Fee', `Proj 2028-29 (+${state.escalation}%)`, 'Bus Status'];
      const rows = list.map(s => { const cr = COLLECTIVE_REVIEWS[s.id] || {}; return [s.name, s.location, `${s.locality}, Pune`, getMapUrl(s), s.category, s.distance.toFixed(1), s.boards.join('/'), s.website, cr.portals || s.ratingSource, cr.reddit || '', cr.complaints || s.reviewCons, cr.official || '', cr.mpdUrl || '', s.admissionBadge, s.annualFee ?? '', getProjectedFee(s) ?? '', s.busStatus]; });
      const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = 'kharadi_class1_schools_2028_29_full.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast(`Exported ${list.length} schools to CSV`);
    }
    function resetFilters() {
      state.location = 'ALL'; state.search = ''; state.category = 'ALL'; state.admission = 'ALL';
      state.bus = 'ALL'; state.sort = 'dist_asc'; state.maxBudget = 1500000; state.maxDist = 999;
      state.escalation = 15; state.boards.clear(); state.tags.clear(); state.shortlistOnly = false; state.hideUnverifiedFee = false;
      document.getElementById('searchInput').value = '';
      document.getElementById('categorySelect').value = 'ALL';
      document.getElementById('admissionSelect').value = 'ALL';
      document.getElementById('busSelect').value = 'ALL';
      document.getElementById('sortSelect').value = 'dist_asc';
      document.getElementById('budgetRange').value = 1500000;
      document.getElementById('budgetReadout').textContent = 'Any Fee';
      document.getElementById('distanceRange').value = 30;
      document.getElementById('distanceReadout').textContent = 'No limit (All)';
      document.querySelectorAll('.dist-preset').forEach(b => b.classList.toggle('chip-active', b.dataset.distPreset === '999'));
      document.getElementById('escalationSelect').value = '15';
      document.getElementById('chkHideUnverifiedFee').checked = false;
      document.getElementById('btnToggleShortlist').classList.remove('ring-2', 'ring-amber-400');
      document.querySelectorAll('.board-chip').forEach(c => c.classList.toggle('chip-active', c.dataset.board === 'ALL'));
      document.querySelectorAll('.tag-chip').forEach(c => c.classList.remove('chip-active'));
      renderLocationBar(); renderAll();
    }
    function renderAll() {
      const list = getFilteredSchools();
      renderKpis(list);
      if (state.tab === 'directory') renderDirectory(list);
      if (state.tab === 'analytics') renderCharts(list);
      if (state.tab === 'compare') renderCompare();
    }

    // Event Wiring
    document.getElementById('locationBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-loc]');
      if (!btn) return;
      state.location = btn.dataset.loc;
      renderLocationBar(); renderAll();
    });
    document.getElementById('searchInput').addEventListener('input', e => { state.search = e.target.value; renderAll(); });
    document.getElementById('categorySelect').addEventListener('change', e => { state.category = e.target.value; renderAll(); });
    document.getElementById('admissionSelect').addEventListener('change', e => { state.admission = e.target.value; renderAll(); });
    document.getElementById('busSelect').addEventListener('change', e => { state.bus = e.target.value; renderAll(); });
    document.getElementById('sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderAll(); });
    document.getElementById('escalationSelect').addEventListener('change', e => { state.escalation = parseInt(e.target.value, 10) || 0; renderAll(); });
    document.getElementById('chkHideUnverifiedFee').addEventListener('change', e => { state.hideUnverifiedFee = e.target.checked; renderAll(); });
    document.getElementById('budgetRange').addEventListener('input', e => {
      state.maxBudget = parseInt(e.target.value, 10);
      document.getElementById('budgetReadout').textContent = state.maxBudget >= 1500000 ? 'Any Fee' : `Up to ${formatLakhs(state.maxBudget)}`;
      renderAll();
    });
    function syncDistanceUI(val) {
      const readout = document.getElementById('distanceReadout');
      const slider = document.getElementById('distanceRange');
      const header = document.getElementById('headerSubtitle');
      if (val >= 999 || val >= 30) {
        state.maxDist = 999;
        slider.value = 30;
        readout.textContent = 'No limit (All)';
        if (header) header.textContent = 'Majestique Evolvus, Central Kharadi (near BNY) · Open Radius · AY 2028–29';
      } else {
        state.maxDist = val;
        slider.value = val;
        readout.textContent = `≤ ${val.toFixed(1)} km`;
        if (header) header.textContent = `Majestique Evolvus, Central Kharadi (near BNY) · ≤ ${val.toFixed(1)} km Radius · AY 2028–29`;
      }
      document.querySelectorAll('.dist-preset').forEach(b => {
        const p = parseFloat(b.dataset.distPreset);
        b.classList.toggle('chip-active', (state.maxDist >= 999 && p >= 999) || (state.maxDist < 999 && p === state.maxDist));
      });
    }
    document.getElementById('distanceRange').addEventListener('input', e => {
      syncDistanceUI(parseFloat(e.target.value));
      renderAll();
    });
    document.querySelectorAll('.dist-preset').forEach(btn => btn.addEventListener('click', () => {
      syncDistanceUI(parseFloat(btn.dataset.distPreset));
      renderAll();
    }));
    document.querySelectorAll('.board-chip').forEach(chip => chip.addEventListener('click', () => {
      const b = chip.dataset.board;
      if (b === 'ALL') { state.boards.clear(); }
      else { if (state.boards.has(b)) state.boards.delete(b); else state.boards.add(b); }
      document.querySelectorAll('.board-chip').forEach(c => {
        c.classList.toggle('chip-active', c.dataset.board === 'ALL' ? state.boards.size === 0 : state.boards.has(c.dataset.board));
      });
      renderAll();
    }));
    document.querySelectorAll('.tag-chip').forEach(chip => chip.addEventListener('click', () => {
      const t = chip.dataset.tag;
      if (state.tags.has(t)) state.tags.delete(t); else state.tags.add(t);
      chip.classList.toggle('chip-active', state.tags.has(t));
      renderAll();
    }));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    document.getElementById('btnOpenCompareTab').addEventListener('click', () => switchTab('compare'));
    document.getElementById('btnGoDirectory').addEventListener('click', () => switchTab('directory'));
    document.getElementById('btnResetFilters').addEventListener('click', resetFilters);
    document.getElementById('btnEmptyReset').addEventListener('click', resetFilters);
    document.getElementById('btnExportCsv').addEventListener('click', exportCsv);
    document.getElementById('btnToggleShortlist').addEventListener('click', () => {
      state.shortlistOnly = !state.shortlistOnly;
      document.getElementById('btnToggleShortlist').classList.toggle('ring-2', state.shortlistOnly);
      document.getElementById('btnToggleShortlist').classList.toggle('ring-amber-400', state.shortlistOnly);
      if (state.tab !== 'directory') switchTab('directory'); else renderAll();
    });
    document.getElementById('btnViewCards').addEventListener('click', () => {
      state.viewMode = 'cards';
      document.getElementById('btnViewCards').className = 'px-2.5 py-1 rounded-md bg-slate-900 text-white font-medium text-xs';
      document.getElementById('btnViewTable').className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium text-xs';
      renderAll();
    });
    document.getElementById('btnViewTable').addEventListener('click', () => {
      state.viewMode = 'table';
      document.getElementById('btnViewTable').className = 'px-2.5 py-1 rounded-md bg-slate-900 text-white font-medium text-xs';
      document.getElementById('btnViewCards').className = 'px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium text-xs';
      renderAll();
    });
    document.body.addEventListener('click', e => {
      const openBtn = e.target.closest('[data-open]'); if (openBtn) { openModal(openBtn.dataset.open); return; }
      const starBtn = e.target.closest('[data-star]'); if (starBtn) { toggleShortlist(starBtn.dataset.star); return; }
      const rmCmp = e.target.closest('[data-cmp-remove]'); if (rmCmp) { toggleCompare(rmCmp.dataset.cmpRemove); return; }
    });
    document.body.addEventListener('change', e => { if (e.target.matches('[data-cmp]')) toggleCompare(e.target.dataset.cmp); });
    document.getElementById('btnCloseModal').addEventListener('click', closeModal);
    document.getElementById('detailOverlay').addEventListener('click', closeModal);
    document.getElementById('modalShortlistBtn').addEventListener('click', () => { if (state.activeModalId) toggleShortlist(state.activeModalId); });
    document.getElementById('modalCompareBtn').addEventListener('click', () => { if (state.activeModalId) toggleCompare(state.activeModalId); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    renderLocationBar();
    renderAll();
    if (window.lucide) lucide.createIcons();
