import { useState } from 'react';
import { Link } from 'react-router-dom';

const TIPS = [
  { icon: '💧', title: 'Stay Hydrated',       text: 'Drink 8–10 glasses of water daily. Proper hydration supports digestion, skin health, and energy levels.' },
  { icon: '🥗', title: 'Eat More Greens',      text: 'Add leafy greens like kale and spinach to every meal. They are packed with vitamins A, C, K, and iron.' },
  { icon: '🏃', title: 'Move Every Day',       text: 'Aim for at least 30 minutes of moderate activity daily. Walking, yoga, or cycling all count.' },
  { icon: '😴', title: 'Prioritize Sleep',     text: 'Get 7–9 hours of quality sleep. Poor sleep raises cortisol, increases hunger, and slows metabolism.' },
  { icon: '🫁', title: 'Deep Breathing',       text: 'Practice deep breathing or meditation for 10 minutes daily to reduce stress and improve focus.' },
  { icon: '🌞', title: 'Get Sunlight',         text: 'Spend 15–20 minutes outdoors each morning. Natural sunlight boosts vitamin D and regulates your sleep cycle.' },
  { icon: '🥜', title: 'Healthy Fats',         text: 'Include avocados, nuts, and seeds in your diet. Healthy fats support brain function and hormone balance.' },
  { icon: '🍵', title: 'Reduce Sugar',         text: 'Cut added sugars to reduce inflammation and energy crashes. Choose natural sweeteners like raw honey instead.' },
];

const PLANS = [
  {
    title: 'Weight Loss',
    color: '#fee2e2', border: '#dc2626', icon: '🔥',
    meals: [
      { time: 'Breakfast', food: 'Green smoothie with spinach, banana, and chia seeds' },
      { time: 'Snack',     food: 'Handful of almonds + 1 apple' },
      { time: 'Lunch',     food: 'Grilled salmon with quinoa and steamed broccoli' },
      { time: 'Dinner',    food: 'Stir-fried vegetables with tofu and brown rice' },
    ]
  },
  {
    title: 'Muscle Gain',
    color: '#dbeafe', border: '#2563eb', icon: '💪',
    meals: [
      { time: 'Breakfast', food: 'Eggs (4) with oats and a banana' },
      { time: 'Snack',     food: 'Greek yogurt with berries and honey' },
      { time: 'Lunch',     food: 'Grass-fed beef with sweet potatoes and kale salad' },
      { time: 'Dinner',    food: 'Chicken breast with brown rice and mixed vegetables' },
    ]
  },
  {
    title: 'Energy Boost',
    color: '#fef3c7', border: '#f59e0b', icon: '⚡',
    meals: [
      { time: 'Breakfast', food: 'Oatmeal with blueberries, walnuts, and raw honey' },
      { time: 'Snack',     food: 'Chia pudding with fresh fruit' },
      { time: 'Lunch',     food: 'Quinoa bowl with avocado, eggs, and citrus dressing' },
      { time: 'Dinner',    food: 'Baked salmon with roasted sweet potatoes and spinach' },
    ]
  },
];

export default function BodyCarePage() {
  const [bmi, setBmi]       = useState({ height: '', weight: '' });
  const [bmiResult, setBmiResult] = useState(null);

  const calcBmi = () => {
    const h = parseFloat(bmi.height) / 100;
    const w = parseFloat(bmi.weight);
    if (!h || !w || h <= 0) return;
    const val  = (w / (h * h)).toFixed(1);
    let category = '', color = '';
    if      (val < 18.5) { category = 'Underweight'; color = '#3b82f6'; }
    else if (val < 25)   { category = 'Normal weight ✓'; color = '#16a34a'; }
    else if (val < 30)   { category = 'Overweight';  color = '#f59e0b'; }
    else                 { category = 'Obese';        color = '#dc2626'; }
    setBmiResult({ val, category, color });
  };
    
  return (
    <div>
      {/* Hero */}
      <div className="page">
        <div className="bodycare-hero">
          <h1> Body Care & Nutrition</h1>
          <p>Science-backed tips to help you feel better, move better, and live better — powered by real food.</p>
          <Link to="/products">
            <button className="btn btn-lg" style={{ background: '#fff', color: 'var(--green)', fontWeight: 700 }}>
              Shop Nutrition Products
            </button>
          </Link>
        </div>

        {/* Tips */}
        <div className="section-header">
          <h2 className="section-title">Daily Wellness Tips</h2>
        </div>
        <div className="tip-grid">
          {TIPS.map(t => (
            <div key={t.title} className="card tip-card">
              <div className="tip-icon">{t.icon}</div>
              <div className="tip-title">{t.title}</div>
              <div className="tip-text">{t.text}</div>
            </div>
          ))}
        </div>

        {/* BMI Calculator */}
        <div className="card bmi-calculator">
          <h2 style={{ fontWeight: 800, marginBottom: '.4rem' }}>⚖️ BMI Calculator</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '.88rem', marginBottom: '1.5rem' }}>
            Body Mass Index (BMI) is a quick measure of whether you are at a healthy weight for your height.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Height (cm)</label>
              <input className="form-control" type="number" placeholder="e.g. 170"
                value={bmi.height} onChange={e => setBmi(p => ({ ...p, height: e.target.value }))} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Weight (kg)</label>
              <input className="form-control" type="number" placeholder="e.g. 65"
                value={bmi.weight} onChange={e => setBmi(p => ({ ...p, weight: e.target.value }))} />
            </div>
            <button className="btn btn-primary" onClick={calcBmi}>Calculate</button>
          </div>
          {bmiResult && (
            <div className="bmi-result" style={{ background: '#f0f9f4', borderLeft: `4px solid ${bmiResult.color}` }}>
              Your BMI: <span style={{ fontSize: '1.4rem', color: bmiResult.color }}>{bmiResult.val}</span>
              &nbsp;—&nbsp;<span style={{ color: bmiResult.color }}>{bmiResult.category}</span>
              <div style={{ fontSize: '.82rem', color: 'var(--gray-500)', marginTop: '.4rem' }}>
                Healthy range: 18.5 – 24.9
              </div>
            </div>
          )}
        </div>

        {/* Meal Plans */}
        <div className="section-header" style={{ marginTop: '2.5rem' }}>
          <h2 className="section-title">🥘 Sample Meal Plans</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.4rem', marginBottom: '3rem' }}>
          {PLANS.map(plan => (
            <div key={plan.title} className="card card-pad" style={{ borderTop: `4px solid ${plan.border}` }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '.5rem' }}>{plan.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: plan.border }}>{plan.title}</h3>
              {plan.meals.map(m => (
                <div key={m.time} style={{ marginBottom: '.7rem', display: 'flex', gap: '.7rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '.8rem', color: plan.border, minWidth: '72px' }}>{m.time}</span>
                  <span style={{ fontSize: '.85rem', color: 'var(--gray-700)' }}>{m.food}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Nutrition Facts */}
        <h2 className="section-title mb-2">📊 Why Nutrients Matter</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {[
            { nutrient: 'Protein',  foods: 'Eggs, Salmon, Beef',    benefit: 'Builds and repairs muscle tissue' },
            { nutrient: 'Fiber',    foods: 'Kale, Quinoa, Chia',     benefit: 'Supports digestion and gut health' },
            { nutrient: 'Omega-3',  foods: 'Salmon, Chia Seeds',     benefit: 'Reduces inflammation, boosts brain' },
            { nutrient: 'Vitamin C',foods: 'Citrus, Spinach, Kale',  benefit: 'Immune support and skin health' },
            { nutrient: 'Iron',     foods: 'Spinach, Beef, Eggs',    benefit: 'Carries oxygen through the body' },
            { nutrient: 'Vitamin D',foods: 'Eggs, Salmon, Sunlight', benefit: 'Bone health and immune function' },
          ].map(({ nutrient, foods, benefit }) => (
            <div key={nutrient} className="card card-pad" style={{ borderLeft: '4px solid var(--green-mid)' }}>
              <div style={{ fontWeight: 700, color: 'var(--green)', marginBottom: '.3rem' }}>{nutrient}</div>
              <div style={{ fontSize: '.78rem', color: 'var(--gray-500)', marginBottom: '.4rem' }}>{foods}</div>
              <div style={{ fontSize: '.82rem', color: 'var(--gray-700)' }}>{benefit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
