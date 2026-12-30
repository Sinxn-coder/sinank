"use client";

import { useState, type CSSProperties } from "react";

const people = [
  { name: "You", tone: "homiepay" },
  { name: "Anu", tone: "minibakes" },
  { name: "Rahul", tone: "vaaniqa" },
];
// Prices in paise, so splitting never loses or invents money.
const bill = [
  { name: "Chicken biryani", price: 48000, had: [0, 2] },
  { name: "Paneer tikka", price: 26000, had: [1] },
  { name: "Lime sodas", price: 15000, had: [0, 1, 2] },
  { name: "Falooda", price: 18000, had: [0, 1] },
];
const total = bill.reduce((sum, item) => sum + item.price, 0);

const rupees = (paise: number) =>
  `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** Tap who had what, and each person's share updates. The idea behind HomiePay, in one bill. */
export function BillSplit() {
  const [had, setHad] = useState(() => bill.map((item) => item.had));

  const toggle = (item: number, person: number) =>
    setHad((now) => now.map((who, i) => {
      if (i !== item) return who;
      return who.includes(person) ? who.filter((p) => p !== person) : [...who, person].sort();
    }));

  const shares = people.map(() => 0);
  let open = 0;
  bill.forEach(({ price }, i) => {
    const who = had[i];
    if (!who.length) open += price;
    // Any paise left over go to the first people on the item.
    who.forEach((p, k) => { shares[p] += Math.floor(price / who.length) + (k < price % who.length ? 1 : 0); });
  });

  return (
    <div className="split">
      <ul>
        {bill.map((item, i) => (
          <li key={item.name}>
            <p><strong>{item.name}</strong><span>{rupees(item.price)}</span></p>
            <div role="group" aria-label={`Who had the ${item.name.toLowerCase()}?`}>
              {people.map((p, k) => (
                <button key={p.name} type="button" className={`tone-${p.tone}`} aria-pressed={had[i].includes(k)} onClick={() => toggle(i, k)}>
                  {p.name}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="split-shares">
        {people.map((p, k) => (
          <div key={p.name} className={`tone-${p.tone}`} style={{ "--share": shares[k] / total } as CSSProperties}>
            <span>{p.name}</span>
            <strong key={shares[k]}>{rupees(shares[k])}</strong>
          </div>
        ))}
      </div>
      <p className="split-note" role="status">
        {open ? `${rupees(open)} still needs someone.` : `All ${rupees(total)} is covered.`}
      </p>
    </div>
  );
}
