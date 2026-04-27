import React, { useState } from 'react';

const dietPlans = {
  Veg: {
    icon: '🥗',
    color: '#10b981',
    meals: [
      { time: 'Breakfast', food: 'Oatmeal with fruits & nuts' },
      { time: 'Lunch', food: 'Brown rice, dal, mixed vegetables' },
      { time: 'Snack', food: 'Greek yogurt with honey' },
      { time: 'Dinner', food: 'Paneer tikka, roti, salad' },
    ],
  },
  'Non-Veg': {
    icon: '🍗',
    color: '#ef4444',
    meals: [
      { time: 'Breakfast', food: 'Egg white omelette with toast' },
      { time: 'Lunch', food: 'Grilled chicken breast, quinoa, broccoli' },
      { time: 'Snack', food: 'Boiled eggs (2)' },
      { time: 'Dinner', food: 'Baked salmon, sweet potato, asparagus' },
    ],
  },
  Keto: {
    icon: '🥑',
    color: '#8b5cf6',
    meals: [
      { time: 'Breakfast', food: 'Avocado & cheese omelette' },
      { time: 'Lunch', food: 'Caesar salad with grilled chicken & bacon' },
      { time: 'Snack', food: 'Almonds & cheese cubes' },
      { time: 'Dinner', food: 'Butter chicken (no rice), sautéed spinach' },
    ],
  },
  'High Protein': {
    icon: '💪',
    color: '#3b82f6',
    meals: [
      { time: 'Breakfast', food: 'Protein smoothie (banana, whey, peanut butter)' },
      { time: 'Lunch', food: 'Tuna salad, chickpeas, olive oil dressing' },
      { time: 'Snack', food: 'Cottage cheese bowl' },
      { time: 'Dinner', food: 'Lean beef steak, lentils, roasted veggies' },
    ],
  },
  'Weight Loss': {
    icon: '📉',
    color: '#f59e0b',
    meals: [
      { time: 'Breakfast', food: 'Green tea, boiled eggs, whole wheat toast' },
      { time: 'Lunch', food: 'Grilled fish, steamed veggies, small brown rice' },
      { time: 'Snack', food: 'Cucumber slices with hummus' },
      { time: 'Dinner', food: 'Soup, grilled tofu, salad (no carbs)' },
    ],
  },
};

const styles = {
  page: {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    backgroundColor: '#f1f5f9',
    color: '#1e293b',
    minHeight: '100vh',
    lineHeight: 1.6,
  },
  nav: {
    background: '#ffffff',
    padding: '15px 20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
  },
  navLink: {
    color: '#475569',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '15px',
    padding: '10px 20px',
    borderRadius: '999px',
    transition: 'all 0.25s ease',
    display: 'inline-block',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  navLinkActive: {
    background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    color: '#ffffff',
    boxShadow: '0 4px 14px rgba(15, 118, 110, 0.3)',
  },
  container: {
    maxWidth: '1000px',
    margin: '30px auto',
    padding: '0 20px',
  },
  heading: {
    fontSize: '28px',
    marginBottom: '24px',
    paddingBottom: '8px',
    borderBottom: '3px solid #14b8a6',
    display: 'inline-block',
    color: '#0f172a',
  },
  subheading: {
    fontSize: '20px',
    color: '#334155',
    marginTop: '24px',
    marginBottom: '16px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  card: {
    background: '#ffffff',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    border: '2px solid transparent',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    userSelect: 'none',
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
  },
  cardIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '6px',
  },
  cardDesc: {
    fontSize: '13px',
    color: '#64748b',
  },
  mealCard: {
    background: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
    marginBottom: '16px',
  },
  mealHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  mealDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  mealTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#0f172a',
  },
  mealList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  mealItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f1f5f9',
  },
  mealTime: {
    fontWeight: 600,
    color: '#475569',
    fontSize: '14px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  mealFood: {
    color: '#334155',
    fontSize: '15px',
  },
  footer: {
    textAlign: 'center',
    padding: '30px 20px',
    color: '#94a3b8',
    fontSize: '14px',
    marginTop: '40px',
  },
};

export default function DietSelector() {
  const [selectedDiet, setSelectedDiet] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const plan = selectedDiet ? dietPlans[selectedDiet] : null;

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        {['Home', 'Dashboard', 'Workouts', 'Diet', 'Workout Selector', 'Diet Selector', 'Reports'].map((label) => {
          const isActive = label === 'Diet Selector';
          const href = label.toLowerCase().replace(/ /g, '-') + (label === 'Home' ? 'index' : '') + '.html';
          return (
            <a
              key={label}
              href={href}
              style={{
                ...styles.navLink,
                ...(isActive ? styles.navLinkActive : {}),
              }}
            >
              {label}
            </a>
          );
        })}
      </nav>

      <div style={styles.container}>
        <h2 style={styles.heading}>Diet Selector</h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          Choose a diet plan below to view a sample daily meal plan.
        </p>

        <div style={styles.grid}>
          {Object.entries(dietPlans).map(([key, data]) => {
            const isSelected = selectedDiet === key;
            const isHovered = hoveredCard === key;
            return (
              <div
                key={key}
                onClick={() => setSelectedDiet(key)}
                onMouseEnter={() => setHoveredCard(key)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...styles.card,
                  ...(isHovered || isSelected ? styles.cardHover : {}),
                  borderColor: isSelected ? data.color : 'transparent',
                }}
              >
                <div style={styles.cardIcon}>{data.icon}</div>
                <div style={styles.cardTitle}>{key}</div>
                <div style={styles.cardDesc}>
                  {key === 'Veg' && 'Plant-based nutrition'}
                  {key === 'Non-Veg' && 'Animal protein focused'}
                  {key === 'Keto' && 'Low carb, high fat'}
                  {key === 'High Protein' && 'Muscle building meals'}
                  {key === 'Weight Loss' && 'Calorie deficit plan'}
                </div>
              </div>
            );
          })}
        </div>

        {plan && (
          <div style={styles.mealCard}>
            <div style={styles.mealHeader}>
              <div style={{ ...styles.mealDot, backgroundColor: plan.color }} />
              <div style={styles.mealTitle}>
                {plan.icon} {selectedDiet} Meal Plan
              </div>
            </div>
            <ul style={styles.mealList}>
              {plan.meals.map((meal) => (
                <li key={meal.time} style={styles.mealItem}>
                  <span style={styles.mealTime}>{meal.time}</span>
                  <span style={styles.mealFood}>{meal.food}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer style={styles.footer}>
          <p>Fitness Tracker App &copy; 2024</p>
        </footer>
      </div>
    </div>
  );
}

