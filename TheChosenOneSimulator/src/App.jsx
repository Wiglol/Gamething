import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { CASES, CASE_COST, START_BALANCE, currency } from './data/cases.js';

const RARITY_THEME = {
  consumer: { ring: 'ring-slate-700', text: 'text-slate-300', chip: 'bg-slate-800/60' },
  industrial: { ring: 'ring-teal-700', text: 'text-teal-200', chip: 'bg-teal-900/40' },
  'mil-spec': { ring: 'ring-blue-700', text: 'text-blue-200', chip: 'bg-blue-900/40' },
  restricted: { ring: 'ring-purple-700', text: 'text-purple-200', chip: 'bg-purple-900/40' },
  classified: { ring: 'ring-fuchsia-700', text: 'text-fuchsia-200', chip: 'bg-fuchsia-900/40' },
  covert: { ring: 'ring-rose-700', text: 'text-rose-200', chip: 'bg-rose-900/40' },
  special: { ring: 'ring-yellow-700', text: 'text-yellow-200', chip: 'bg-yellow-900/40' },
};

function pickWeighted(entries, rng) {
  const total = entries.reduce((s, e) => s + e.weight, 0);
  const r = rng() * total;
  let acc = 0;
  for (const e of entries) {
    acc += e.weight;
    if (r <= acc) return e.value;
  }
  return entries.at(-1)?.value;
}

function formatPct(n) { return n.toFixed(3) + '%'; }

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : initial;
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(state)); }, [key, state]);
  return [state, setState];
}

function preloadImages(urls) {
  return Promise.allSettled(urls.map(u => new Promise((res) => {
    const img = new Image();
    img.onload = img.onerror = () => res(true);
    img.src = u;
  })));
}

export default function App() {
  const [activeCaseId, setActiveCaseId] = useLocalStorage('active-case', CASES[0].id);
  const activeCase = useMemo(() => CASES.find(c => c.id === activeCaseId) || CASES[0], [activeCaseId]);
  const [balance, setBalance] = useLocalStorage('balance', START_BALANCE);
  const [history, setHistory] = useLocalStorage('history', []);
  const [spinning, setSpinning] = useState(false);
  const [winning, setWinning] = useState(null);
  const [showFunds, setShowFunds] = useState(false);

  const ITEM_W = 132;
  const VISIBLE = 8;
  const CENTER = Math.floor(VISIBLE / 2);
  const [reelItems, setReelItems] = useState([]);
  const controls = useAnimation();
  const listRef = useRef(null);

  // Preload active case images
  useEffect(() => {
    const urls = activeCase.items.map(i => i.image);
    preloadImages(urls);
  }, [activeCaseId]);

  function spin() {
    if (spinning || balance < activeCase.cost) return;
    setSpinning(true);
    setBalance(b => +(b - activeCase.cost).toFixed(2));

    const rng = Math.random;
    const item = pickWeighted(activeCase.items.map(it => ({ value: it, weight: it.chance })), rng);
    setWinning(item);

    // Build reel
    const TOTAL_TILES = 50;
    let pool = activeCase.items;
    const randItem = () => pool[Math.floor(rng() * pool.length)];
    const tiles = [];
    for (let i = 0; i < TOTAL_TILES - 1; i++) tiles.push(randItem());
    tiles.push(item);

    const stopIndex = tiles.length - 1;
    const offsetTiles = stopIndex - CENTER;
    const targetX = -offsetTiles * ITEM_W;

    setReelItems(tiles);
    controls.set({ x: 0 });
    controls.start({ x: targetX, transition: { duration: 3.1, ease: [0.06, 0.9, 0.1, 1] } }).then(() => {
      setSpinning(false);
      setHistory(h => [{ item, ts: Date.now(), caseId: activeCase.id }, ...h].slice(0, 100));
    });
  }

  function addFunds(amount) {
    setBalance(b => +(b + amount).toFixed(2));
  }

  function sellItem(index) {
    const h = [...history];
    const sold = h.splice(index, 1)[0];
    setHistory(h);
    if (sold?.item?.price) addFunds(sold.item.price);
  }

  function sellAll() {
    const total = history.reduce((s, h) => s + (h.item?.price || 0), 0);
    setHistory([]);
    addFunds(total);
  }

  const pct = n => n.toFixed(3) + '%';

  const imgSrc = (it) => it.image;
  const onImgErr = (e, it) => {
    e.currentTarget.src = `https://dummyimage.com/240x140/1f2937/ffffff&text=${encodeURIComponent(it.name)}`;
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0f19]">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-[#0b0f19]/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">The Chosen One Simulator</div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl glass text-emerald-300 text-sm border border-white/10">
              Balance: {currency}{balance.toFixed(2)}
            </div>
            <div className="px-3 py-1.5 rounded-xl glass text-cyan-300 text-sm border border-white/10">
              Cost: {currency}{activeCase.cost.toFixed(2)}
            </div>
            <button onClick={() => setShowFunds(true)} className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-sm font-semibold">
              Add Funds
            </button>
            <button onClick={spin} disabled={spinning || balance < activeCase.cost} className={`px-4 py-2 rounded-xl text-white font-semibold shadow-sm transition ${spinning ? 'bg-slate-600' : 'bg-indigo-600 hover:bg-indigo-500'}`}>
              {spinning ? 'Spinning…' : 'Open Case'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Case Tabs */}
        <div className="mb-4 flex gap-2">
          {CASES.map(c => (
            <button key={c.id}
              onClick={() => setActiveCaseId(c.id)}
              className={`px-3 py-1.5 rounded-xl border text-sm ${activeCaseId === c.id ? 'bg-violet-600/70 border-violet-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
              {c.name}
            </button>
          ))}
          {history.length > 0 && (
            <button onClick={sellAll} className="ml-auto px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm">
              Sell All ({currency}{history.reduce((s, h)=>s+(h.item?.price||0),0).toFixed(2)})
            </button>
          )}
        </div>

        {/* Reel */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3">
          <div className="center-marker"></div>
          <motion.div ref={listRef} className="flex gap-2" animate={controls} initial={{ x: 0 }}>
            {(reelItems.length ? reelItems : activeCase.items).map((it, idx) => (
              <div key={idx} className="w-[120px] flex-shrink-0 select-none">
                <div className={`rounded-xl ring-1 ${RARITY_THEME[it.rarity]?.ring || 'ring-slate-700'} overflow-hidden bg-black/30`}>
                  <div className="h-[88px] flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent">
                    <img src={imgSrc(it)} onError={(e)=>onImgErr(e,it)} alt={it.name} className="max-h-[72px] object-contain" />
                  </div>
                  <div className={`px-2 py-1.5 ${RARITY_THEME[it.rarity]?.text || 'text-slate-200'}`}>
                    <div className="text-[11px] font-semibold truncate">{it.name}</div>
                    <div className="text-[10px] text-slate-400">{currency}{it.price.toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pop-up reveal */}
        {winning && !spinning && (
          <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70">
            <div className="relative w-[420px] rounded-2xl bg-[#0e1424] border border-white/10 p-4 shadow-xl">
              <button onClick={()=>setWinning(null)} className="absolute right-3 top-3 rounded-md border border-white/10 px-2 py-1 text-xs hover:bg-white/10">✕</button>
              <div className="text-center text-lg font-semibold mb-3">You unboxed</div>
              <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5 p-3 flex flex-col items-center">
                <img src={imgSrc(winning)} onError={(e)=>onImgErr(e,winning)} className="max-h-[150px] object-contain mb-2" />
                <div className={`${RARITY_THEME[winning.rarity]?.text || 'text-slate-200'} text-sm font-bold text-center`}>{winning.name}</div>
                <div className="text-xs text-slate-400">{currency}{winning.price.toFixed(2)}</div>
              </div>
              <div className="mt-4 text-center">
                <button onClick={()=>setWinning(null)} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500">Close (Esc)</button>
              </div>
            </div>
          </div>
        )}

        {/* Inventory */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <h2 className="text-lg font-semibold mb-3">Inventory</h2>
          {history.length === 0 && <div className="text-sm text-slate-400">No items yet. Open a case!</div>}
          {history.map((h, i) => (
            <div key={i} className="flex items-center gap-3 mb-2">
              <img src={imgSrc(h.item)} onError={(e) => onImgErr(e, h.item)} className="w-12 h-12 rounded-lg object-cover ring-1 ring-white/10" />
              <div className="flex-1">
                <div className="text-sm font-medium">{h.item.name}</div>
                <div className="text-xs text-slate-500">{new Date(h.ts).toLocaleString()}</div>
              </div>
              <span className="text-xs font-semibold">{currency}{h.item.price.toFixed(2)}</span>
              <button onClick={() => sellItem(i)} className="ml-2 px-3 py-1 rounded-lg text-xs bg-emerald-600 hover:bg-emerald-500">
                Sell
              </button>
            </div>
          ))}
        </div>

        {/* Probabilities */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <h2 className="text-lg font-semibold mb-2">Item Probabilities</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="py-2 pr-4">Item</th>
                <th className="py-2 pr-4">Chance</th>
                <th className="py-2 pr-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {activeCase.items.map((it) => (
                <tr key={it.id} className="border-t border-white/10">
                  <td className="py-2 pr-4">{it.name}</td>
                  <td className="py-2 pr-4">{formatPct(it.chance)}</td>
                  <td className="py-2 pr-4">{currency}{it.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add Funds modal */}
      {showFunds && (
        <AddFunds onClose={()=>setShowFunds(false)} onAdd={(amt)=>{ addFunds(amt); setShowFunds(false); }} />
      )}
    </div>
  );
}

function AddFunds({ onClose, onAdd }) {
  const [value, setValue] = useState('5.00');
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70">
      <div className="w-[380px] rounded-2xl bg-[#11182a] border border-white/10 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Add Funds</h3>
          <button onClick={onClose} className="rounded-md border border-white/10 px-2 py-1 text-xs hover:bg-white/10">✕</button>
        </div>
        <label className="text-sm text-slate-300">Amount</label>
        <input value={value} onChange={e=>setValue(e.target.value)} placeholder="5.00" className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" />
        <div className="mt-3 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">Cancel</button>
          <button onClick={()=>{ const amt = parseFloat(value)||0; onAdd(Math.max(0, amt)); }} className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500">Add</button>
        </div>
      </div>
    </div>
  );
}