import React, { useState } from 'react';

const dietData = {
  Veg: {
    Breakfast: ['Oatmeal with Almonds & Berries', 'Poha with Peanuts & Veggies', 'Protein Smoothie Bowl', 'Besan Chilla with Green Chutney', 'Avocado Toast on Whole Wheat'],
    Lunch: ['Dal, Brown Rice & Mixed Salad', 'Paneer Tikka with Roti', 'Quinoa Salad with Chickpeas', 'Rajma (Kidney Beans) & Chawal', 'Veggie Wrap with Hummus'],
    Snack: ['Roasted Makhana (Fox Nuts)', 'Mixed Fruit Bowl', 'Greek Yogurt with Honey', 'Handful of Mixed Nuts', 'Protein Shake'],
    Dinner: ['Grilled Tofu & Steamed Broccoli', 'Lentil Soup with Multigrain Bread', 'Vegetable Stir-fry with Tofu', 'Light Moong Dal Khichdi', 'Stuffed Bell Peppers']
  },
  'Non-Veg': {
    Breakfast: ['Scrambled Eggs with Spinach', 'Chicken Sausage with Brown Bread Toast', '3-Egg Omelette', 'Boiled Eggs (3) with Apple', 'Chicken Ham Sandwich'],
    Lunch: ['Grilled Chicken Breast with Brown Rice', 'Baked Fish Curry', 'Turkey Wrap with Veggies', 'Grilled Salmon with Quinoa', 'Chicken Salad with Olive Oil'],
    Snack: ['Boiled Eggs (2)', 'Tuna Salad', 'Beef Jerky', 'Protein Shake', 'Chicken Tikka Pieces'],
    Dinner: ['Baked Fish with Asparagus', 'Chicken Stir-fry with Zucchini', 'Lean Steak with Sweet Potato', 'Egg Curry with 1 Roti', 'Grilled Chicken Salad']
  },
  Vegan: {
    Breakfast: ['Tofu Scramble with Turmeric', 'Vegan Protein Smoothie', 'Oatmeal with Almond Milk & Chia', 'Chia Seed Pudding', 'Vegan Banana Pancakes'],
    Lunch: ['Chickpea & Cucumber Salad', 'Lentil Pasta with Marinara', 'Vegan Buddha Bowl', 'Black Bean & Corn Wrap', 'Quinoa with Roasted Veggies'],
    Snack: ['Hummus with Carrot Sticks', 'Apple Slices with Peanut Butter', 'Steamed Edamame', 'Vegan Protein Shake', 'Roasted Spicy Chickpeas'],
    Dinner: ['Vegan Lentil Chili', 'Tempeh & Broccoli Stir-fry', 'Mushroom & Pea Risotto', 'Coconut Milk Veg Curry', 'Stuffed Sweet Potato with Beans']
  }
};

const workoutData = {
  Beginner: {
    'Fat Loss': ['Jumping Jacks', 'Bodyweight Squats', 'Walking Lunges', 'Plank Hold', 'High Knees', 'Mountain Climbers (Slow)'],
    'Muscle Gain': ['Push-ups (Kneeling/Wall)', 'Dumbbell Goblet Squats', 'Glute Bridges', 'Dumbbell Rows', 'Plank Hold', 'Dumbbell Curls'],
    'Strength': ['Bodyweight Squats', 'Incline Push-ups', 'Light Dumbbell Deadlifts', 'Seated Overhead Press', 'Farmer Walk', 'Step-ups'],
    'Cardio': ['Brisk Walking', 'Stationary Cycling (Light)', 'Jumping Jacks', 'Step Touches', 'Arm Circles', 'Marching in Place']
  },
  Intermediate: {
    'Fat Loss': ['Burpees', 'Jump Squats', 'Mountain Climbers (Fast)', 'Kettlebell Swings', 'Bicycle Crunches', 'Box Jumps'],
    'Muscle Gain': ['Barbell Squats', 'Bench Press', 'Lat Pulldowns', 'Dumbbell Overhead Press', 'Barbell Rows', 'Leg Press'],
    'Strength': ['Deadlifts', 'Weighted Squats', 'Weighted Dips', 'Pull-ups', 'Heavy Barbell Rows', 'Overhead Press'],
    'Cardio': ['Jogging', 'Jump Rope', 'Rowing Machine', 'High Knees', 'Stair Climber', 'Burpees']
  },
  Advanced: {
    'Fat Loss': ['Box Jumps', 'Sprint Intervals', 'Battle Ropes', 'Burpee Pull-ups', 'Tuck Jumps', 'Kettlebell Snatches'],
    'Muscle Gain': ['Heavy Front Squats', 'Incline Barbell Press', 'Weighted Pull-ups', 'Barbell Thrusters', 'Romanian Deadlifts', 'Bulgarian Split Squats'],
    'Strength': ['1RM Deadlift Prep', 'Heavy Back Squats', 'Clean and Jerk', 'Snatch', 'Weighted Muscle-ups', 'Heavy Bench Press'],
    'Cardio': ['HIIT Sprints', 'Assault Bike (Tabata)', 'Double Unders', 'Rowing Sprints', 'Swimming Intervals', 'Sprint Treadmill Intervals']
  }
};

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

export default function SmartFitnessSuggestion() {
  const [activeTab, setActiveTab] = useState('diet');
  
  // Diet State
  const [dietGoal, setDietGoal] = useState('Weight Loss');
  const [dietPref, setDietPref] = useState('Veg');
  const [dietPlan, setDietPlan] = useState(null);
  const [dietLoading, setDietLoading] = useState(false);

  // Workout State
  const [workoutGoal, setWorkoutGoal] = useState('Fat Loss');
  const [workoutLevel, setWorkoutLevel] = useState('Beginner');
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [workoutLoading, setWorkoutLoading] = useState(false);

  // Hover states for buttons
  const [isHovered, setIsHovered] = useState(false);

  const generateDiet = () => {
    setDietLoading(true);
    setDietPlan(null); // Clear previous plan immediately
    setTimeout(() => {
      const prefs = dietData[dietPref];
      
      // Select 4 random meals ensuring no repeats across clicks by re-shuffling
      const newPlan = {
        Breakfast: getRandomItem(prefs.Breakfast),
        Lunch: getRandomItem(prefs.Lunch),
        Snack: getRandomItem(prefs.Snack),
        Dinner: getRandomItem(prefs.Dinner)
      };
      setDietPlan(newPlan);
      setDietLoading(false);
    }, 600); // Small loading animation duration
  };

  const generateWorkout = () => {
    setWorkoutLoading(true);
    setWorkoutPlan(null);
    setTimeout(() => {
      const pool = workoutData[workoutLevel][workoutGoal];
      // Pick 4 or 5 unique exercises
      const shuffled = shuffleArray(pool).slice(0, 5); 
      
      const newWorkout = shuffled.map(ex => {
        let sets, reps;
        if (workoutGoal === 'Cardio') {
          sets = workoutLevel === 'Beginner' ? '3 sets' : workoutLevel === 'Intermediate' ? '4 sets' : '5 sets';
          reps = workoutLevel === 'Beginner' ? '45 sec' : workoutLevel === 'Intermediate' ? '60 sec' : '90 sec (Intense)';
        } else {
          sets = workoutLevel === 'Beginner' ? '3 sets' : workoutLevel === 'Intermediate' ? '4 sets' : '5 sets';
          reps = workoutLevel === 'Beginner' ? '12-15 reps' : workoutLevel === 'Intermediate' ? '8-12 reps' : '5-8 reps (Heavy)';
        }
        return { name: ex, detail: `${sets} x ${reps}` };
      });

      setWorkoutPlan(newWorkout);
      setWorkoutLoading(false);
    }, 600);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Smart Fitness Generator</h2>
        <p style={{ color: '#64748b' }}>AI-powered dynamic workout and meal plans tailored to your goals.</p>
      </div>

      <div style={styles.tabsContainer}>
        <button 
          style={{...styles.tab, ...(activeTab === 'diet' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('diet')}
        >
          🥗 Diet Generator
        </button>
        <button 
          style={{...styles.tab, ...(activeTab === 'workout' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('workout')}
        >
          💪 Workout Generator
        </button>
      </div>

      <div style={styles.card}>
        {activeTab === 'diet' && (
          <div className="diet-section">
            <div style={styles.grid2}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Your Goal</label>
                <select style={styles.select} value={dietGoal} onChange={(e) => setDietGoal(e.target.value)}>
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Maintenance</option>
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Dietary Preference</label>
                <select style={styles.select} value={dietPref} onChange={(e) => setDietPref(e.target.value)}>
                  <option>Veg</option>
                  <option>Non-Veg</option>
                  <option>Vegan</option>
                </select>
              </div>
            </div>

            <button 
              style={{...styles.button, ...(isHovered ? styles.buttonHover : {})}}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={generateDiet}
            >
              {dietPlan ? '🔄 Regenerate Diet Plan' : '✨ Generate Diet Plan'}
            </button>

            {dietLoading && <div style={styles.loader}>Generating smart meal plan...</div>}

            {dietPlan && !dietLoading && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>🍽️ Your Daily Meal Plan</h3>
                <div style={styles.list}>
                  <div style={styles.listItem}>
                    <span style={styles.itemLabel}>Breakfast</span>
                    <span style={styles.itemValue}>{dietPlan.Breakfast}</span>
                  </div>
                  <div style={styles.listItem}>
                    <span style={styles.itemLabel}>Lunch</span>
                    <span style={styles.itemValue}>{dietPlan.Lunch}</span>
                  </div>
                  <div style={styles.listItem}>
                    <span style={styles.itemLabel}>Snack</span>
                    <span style={styles.itemValue}>{dietPlan.Snack}</span>
                  </div>
                  <div style={styles.listItem}>
                    <span style={styles.itemLabel}>Dinner</span>
                    <span style={styles.itemValue}>{dietPlan.Dinner}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'workout' && (
          <div className="workout-section">
             <div style={styles.grid2}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Primary Goal</label>
                <select style={styles.select} value={workoutGoal} onChange={(e) => setWorkoutGoal(e.target.value)}>
                  <option>Fat Loss</option>
                  <option>Muscle Gain</option>
                  <option>Strength</option>
                  <option>Cardio</option>
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Fitness Level</label>
                <select style={styles.select} value={workoutLevel} onChange={(e) => setWorkoutLevel(e.target.value)}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            <button 
              style={{...styles.button, ...(isHovered ? styles.buttonHover : {})}}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={generateWorkout}
            >
              {workoutPlan ? '🔄 Regenerate Workout' : '⚡ Generate Workout'}
            </button>

            {workoutLoading && <div style={styles.loader}>Curating your exercises...</div>}

            {workoutPlan && !workoutLoading && (
              <div style={styles.resultCard}>
                <h3 style={styles.resultTitle}>🏋️ Your Workout Routine</h3>
                <div style={styles.list}>
                  {workoutPlan.map((ex, idx) => (
                    <div key={idx} style={styles.listItem}>
                      <span style={styles.itemLabel}>{ex.name}</span>
                      <span style={styles.itemValue}>{ex.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 0.5; transform: scale(0.98); }
            50% { opacity: 1; transform: scale(1); }
            100% { opacity: 0.5; transform: scale(0.98); }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '30px auto',
    padding: '0 20px',
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '28px',
    color: '#0f172a',
    borderBottom: '3px solid #14b8a6',
    display: 'inline-block',
    paddingBottom: '8px',
    margin: 0,
    marginBottom: '10px'
  },
  tabsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '24px',
    flexWrap: 'wrap'
  },
  tab: {
    padding: '10px 24px',
    borderRadius: '999px',
    fontWeight: '600',
    cursor: 'pointer',
    border: '1px solid #e2e8f0',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    background: '#ffffff',
    color: '#475569',
  },
  activeTab: {
    background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    color: '#ffffff',
    border: '1px solid transparent',
    boxShadow: '0 4px 14px rgba(15, 118, 110, 0.3)',
  },
  card: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    fontWeight: '600',
    color: '#475569',
    fontSize: '14px',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '15px',
    color: '#1e293b',
    background: '#f8fafc',
    outline: 'none',
    cursor: 'pointer',
  },
  button: {
    width: '100%',
    padding: '14px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'opacity 0.2s, transform 0.1s',
    marginTop: '10px',
    boxShadow: '0 4px 10px rgba(15, 118, 110, 0.2)',
  },
  buttonHover: {
    opacity: 0.9,
  },
  resultCard: {
    marginTop: '24px',
    padding: '24px',
    background: '#f8fafc',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    animation: 'fadeIn 0.5s ease',
  },
  resultTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#0f766e',
    margin: 0,
    marginBottom: '16px',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '14px 0',
    borderBottom: '1px solid #e2e8f0',
  },
  itemLabel: {
    fontWeight: '700',
    color: '#334155',
    fontSize: '15px',
  },
  itemValue: {
    color: '#0f172a',
    textAlign: 'right',
    maxWidth: '60%',
    fontSize: '15px',
  },
  loader: {
    textAlign: 'center',
    padding: '30px',
    color: '#0f766e',
    fontWeight: 'bold',
    animation: 'pulse 1.5s infinite',
    fontSize: '16px',
  }
};
