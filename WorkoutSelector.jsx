import React, { useState } from 'react';

const workoutPlans = {
  'Weight Loss': {
    icon: '🔥',
    color: '#f59e0b',
    exercises: [
      { name: 'Jumping Jacks', sets: 3, reps: '30 sec', duration: '5 min' },
      { name: 'Burpees', sets: 3, reps: '12', duration: '6 min' },
      { name: 'Mountain Climbers', sets: 3, reps: '20', duration: '5 min' },
      { name: 'High Knees', sets: 3, reps: '30 sec', duration: '5 min' },
      { name: 'Jump Rope', sets: 4, reps: '1 min', duration: '8 min' },
    ],
  },
  'Muscle Gain': {
    icon: '💪',
    color: '#3b82f6',
    exercises: [
      { name: 'Bench Press', sets: 4, reps: '8-10', duration: '10 min' },
      { name: 'Squats', sets: 4, reps: '8-10', duration: '10 min' },
      { name: 'Deadlifts', sets: 3, reps: '6-8', duration: '8 min' },
      { name: 'Overhead Press', sets: 3, reps: '10', duration: '7 min' },
      { name: 'Barbell Rows', sets: 4, reps: '10', duration: '9 min' },
    ],
  },
  Cardio: {
    icon: '🏃',
    color: '#10b981',
    exercises: [
      { name: 'Running', sets: 1, reps: '3 km', duration: '20 min' },
      { name: 'Cycling', sets: 1, reps: '5 km', duration: '15 min' },
      { name: 'Rowing Machine', sets: 3, reps: '500 m', duration: '12 min' },
      { name: 'Stair Climber', sets: 1, reps: '10 floors', duration: '10 min' },
      { name: 'Elliptical', sets: 1, reps: '2 km', duration: '15 min' },
    ],
  },
  Strength: {
    icon: '🏋️',
    color: '#8b5cf6',
    exercises: [
      { name: 'Pull-Ups', sets: 4, reps: '6-8', duration: '8 min' },
      { name: 'Dips', sets: 3, reps: '10', duration: '6 min' },
      { name: 'Lunges', sets: 3, reps: '12 each', duration: '7 min' },
      { name: 'Plank Hold', sets: 3, reps: '45 sec', duration: '5 min' },
      { name: 'Farmer\'s Carry', sets: 3, reps: '40 m', duration: '6 min' },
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
  intro: {
    color: '#64748b',
    marginBottom: '24px',
  },
  goalGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px',
  },
  goalCard: {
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
  goalCardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
  },
  goalIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  goalTitle: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '6px',
  },
  goalDesc: {
    fontSize: '13px',
    color: '#64748b',
  },
  exercisesCard: {
    background: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
    marginBottom: '16px',
  },
  exercisesHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px',
  },
  exercisesDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  exercisesTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#0f172a',
  },
  exerciseItem: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    alignItems: 'center',
    padding: '14px 0',
    borderBottom: '1px solid #f1f5f9',
    gap: '12px',
  },
  exerciseName: {
    fontWeight: 600,
    color: '#334155',
    fontSize: '15px',
  },
  exerciseMeta: {
    color: '#64748b',
    fontSize: '14px',
    textAlign: 'center',
  },
  exerciseMetaLabel: {
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: '#94a3b8',
    marginBottom: '2px',
  },
  footer: {
    textAlign: 'center',
    padding: '30px 20px',
    color: '#94a3b8',
    fontSize: '14px',
    marginTop: '40px',
  },
};

export default function WorkoutSelector() {
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const plan = selectedGoal ? workoutPlans[selectedGoal] : null;

  const goalDescriptions = {
    'Weight Loss': 'Burn fat & boost endurance',
    'Muscle Gain': 'Hypertrophy & heavy lifts',
    Cardio: 'Heart health & stamina',
    Strength: 'Raw power & control',
  };

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        {['Home', 'Dashboard', 'Workouts', 'Diet', 'Workout Selector', 'Diet Selector', 'Reports'].map((label) => {
          const isActive = label === 'Workout Selector';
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
        <h2 style={styles.heading}>Workout Selector</h2>
        <p style={styles.intro}>
          Choose your workout goal to view a tailored exercise routine.
        </p>

        <div style={styles.goalGrid}>
          {Object.entries(workoutPlans).map(([key, data]) => {
            const isSelected = selectedGoal === key;
            const isHovered = hoveredCard === key;
            return (
              <div
                key={key}
                onClick={() => setSelectedGoal(key)}
                onMouseEnter={() => setHoveredCard(key)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...styles.goalCard,
                  ...(isHovered || isSelected ? styles.goalCardHover : {}),
                  borderColor: isSelected ? data.color : 'transparent',
                }}
              >
                <div style={styles.goalIcon}>{data.icon}</div>
                <div style={styles.goalTitle}>{key}</div>
                <div style={styles.goalDesc}>{goalDescriptions[key]}</div>
              </div>
            );
          })}
        </div>

        {plan && (
          <div style={styles.exercisesCard}>
            <div style={styles.exercisesHeader}>
              <div style={{ ...styles.exercisesDot, backgroundColor: plan.color }} />
              <div style={styles.exercisesTitle}>
                {plan.icon} {selectedGoal} Routine
              </div>
            </div>
            {plan.exercises.map((ex, idx) => (
              <div key={idx} style={styles.exerciseItem}>
                <div style={styles.exerciseName}>{ex.name}</div>
                <div style={styles.exerciseMeta}>
                  <div style={styles.exerciseMetaLabel}>Sets</div>
                  <div>{ex.sets}</div>
                </div>
                <div style={styles.exerciseMeta}>
                  <div style={styles.exerciseMetaLabel}>Reps</div>
                  <div>{ex.reps}</div>
                </div>
                <div style={styles.exerciseMeta}>
                  <div style={styles.exerciseMetaLabel}>Duration</div>
                  <div>{ex.duration}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <footer style={styles.footer}>
          <p>Fitness Tracker App &copy; 2024</p>
        </footer>
      </div>
    </div>
  );
}

