"use client";

import { useEffect, useMemo, useState } from "react";
import { weekPlan, workoutDays, type WorkoutDay } from "@/lib/workouts";

type Tab = "home" | "plan" | "workout" | "progress" | "profile";
type LogMap = Record<string, { weight: number; reps: string; done: boolean }>;

const todayMap: Record<number, { title: string; text: string; workout?: "A" | "B" | "C" }> = {
  0: { title: "Recovery Day", text: "Rest, hydrate and prepare for Monday." },
  1: { title: "Full Body A", text: "Chest, back, legs and core.", workout: "A" },
  2: { title: "Light Cardio", text: "20–25 minutes easy treadmill, bike or elliptical." },
  3: { title: "Full Body B", text: "Legs, push, pull and core.", workout: "B" },
  4: { title: "Rest + Stretch", text: "10 minutes easy mobility." },
  5: { title: "Full Body C", text: "Posterior chain, arms and cardio.", workout: "C" },
  6: { title: "Optional Cardio", text: "20 minutes easy cardio, or take a rest day." }
};

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [selectedWorkout, setSelectedWorkout] = useState<"A" | "B" | "C">("A");
  const [logs, setLogs] = useState<LogMap>({});
  const [history, setHistory] = useState<string[]>([]);
  const [rest, setRest] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [profile, setProfile] = useState({ name: "Yoonus", weight: "78", height: "172", goal: "General fitness" });
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    const savedLogs = localStorage.getItem("yfp-logs");
    const savedHistory = localStorage.getItem("yfp-history");
    const savedProfile = localStorage.getItem("yfp-profile");
    const savedOnboarded = localStorage.getItem("yfp-onboarded");
    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedHistory) setHistory(JSON.parse(savedHistory));
    if (savedProfile) setProfile(JSON.parse(savedProfile));
    setOnboarded(savedOnboarded === "yes");
  }, []);

  useEffect(() => {
    if (!timerRunning || rest <= 0) return;
    const id = window.setInterval(() => setRest(v => v - 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, rest]);

  useEffect(() => {
    if (timerRunning && rest === 0) {
      setTimerRunning(false);
      if ("vibrate" in navigator) navigator.vibrate([200, 120, 200]);
    }
  }, [rest, timerRunning]);

  const workout = useMemo(
    () => workoutDays.find(w => w.id === selectedWorkout) ?? workoutDays[0],
    [selectedWorkout]
  );

  const today = todayMap[new Date().getDay()];
  const completedThisWeek = history.filter(x => x.startsWith(getWeekKey())).length;
  const totalDone = Object.values(logs).filter(x => x.done).length;
  const totalExercises = workout.exercises.length;

  function getWeekKey() {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    return monday.toISOString().slice(0, 10);
  }

  function saveLogs(next: LogMap) {
    setLogs(next);
    localStorage.setItem("yfp-logs", JSON.stringify(next));
  }

  function updateExercise(id: string, patch: Partial<LogMap[string]>) {
    const current = logs[id] ?? {
      weight: workout.exercises.find(e => e.id === id)?.defaultWeight ?? 0,
      reps: workout.exercises.find(e => e.id === id)?.reps ?? "",
      done: false
    };
    saveLogs({ ...logs, [id]: { ...current, ...patch } });
  }

  function finishWorkout() {
    const date = new Date().toISOString().slice(0, 10);
    const entry = `${getWeekKey()}|${date}|${workout.id}`;
    const next = history.includes(entry) ? history : [entry, ...history];
    setHistory(next);
    localStorage.setItem("yfp-history", JSON.stringify(next));
    alert("Workout completed. Great job! ✅");
    setTab("progress");
  }

  function startRest(seconds: number) {
    setRest(seconds);
    setTimerRunning(true);
  }

  function saveProfile() {
    localStorage.setItem("yfp-profile", JSON.stringify(profile));
    localStorage.setItem("yfp-onboarded", "yes");
    setOnboarded(true);
  }

  if (!onboarded) {
    return (
      <main className="onboarding">
        <div className="brandMark">YF</div>
        <p className="eyebrow">PERSONAL FITNESS APP</p>
        <h1>Build your routine.<br />Track every set.</h1>
        <p className="lead">A workout planner made for the equipment in your apartment gym and your 8:00 PM schedule.</p>

        <div className="setupCard">
          <label>Name</label>
          <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
          <div className="twoCol">
            <div>
              <label>Weight (kg)</label>
              <input inputMode="decimal" value={profile.weight} onChange={e => setProfile({ ...profile, weight: e.target.value })} />
            </div>
            <div>
              <label>Height (cm)</label>
              <input inputMode="numeric" value={profile.height} onChange={e => setProfile({ ...profile, height: e.target.value })} />
            </div>
          </div>
          <label>Primary goal</label>
          <select value={profile.goal} onChange={e => setProfile({ ...profile, goal: e.target.value })}>
            <option>General fitness</option>
            <option>Fat loss</option>
            <option>Muscle gain</option>
          </select>
          <button className="primaryButton" onClick={saveProfile}>Create my plan</button>
        </div>
      </main>
    );
  }

  return (
    <div className="appShell">
      <header className="topbar">
        <div>
          <p className="eyebrow">GOOD EVENING</p>
          <h1>{profile.name} <span>👋</span></h1>
        </div>
        <button className="avatar" onClick={() => setTab("profile")}>{profile.name.slice(0,1).toUpperCase()}</button>
      </header>

      <main className="content">
        {tab === "home" && (
          <>
            <section className="heroCard">
              <div>
                <p className="eyebrow">TODAY · 8:00 PM</p>
                <h2>{today.title}</h2>
                <p>{today.text}</p>
              </div>
              <div className="heroIcon">🏋️</div>
              {today.workout ? (
                <button className="lightButton" onClick={() => { setSelectedWorkout(today.workout!); setTab("workout"); }}>
                  Start workout
                </button>
              ) : (
                <button className="lightButton" onClick={() => setTab("plan")}>View weekly plan</button>
              )}
            </section>

            <section className="statsGrid">
              <div className="statCard"><span>🔥</span><strong>{completedThisWeek}</strong><small>Workouts this week</small></div>
              <div className="statCard"><span>⏱</span><strong>42</strong><small>Average minutes</small></div>
              <div className="statCard"><span>⚖️</span><strong>{profile.weight}</strong><small>Current kg</small></div>
              <div className="statCard"><span>🎯</span><strong>{profile.goal.split(" ")[0]}</strong><small>Primary goal</small></div>
            </section>

            <section className="sectionCard">
              <div className="sectionHeader">
                <div><p className="eyebrow">THIS WEEK</p><h3>3-day beginner plan</h3></div>
                <button className="textButton" onClick={() => setTab("plan")}>See all</button>
              </div>
              <div className="miniWeek">
                {weekPlan.map(item => (
                  <div className="miniDay" key={item.day}>
                    <span>{item.day.slice(0,1)}</span>
                    <i className={item.type === "workout" ? "activeDot" : item.type === "rest" ? "restDot" : "cardioDot"} />
                  </div>
                ))}
              </div>
            </section>

            <section className="sectionCard">
              <p className="eyebrow">YOUR GYM</p>
              <h3>Equipment detected</h3>
              <div className="photoStrip">
                {[1,2,3,4].map(n => <img key={n} src={`/gym/gym-${String(n).padStart(2,"0")}.jpg`} alt="Apartment gym equipment" />)}
              </div>
              <p className="muted">Smith machine, cable station, bench, dumbbells, treadmill, elliptical, bike and bodyweight stations.</p>
            </section>
          </>
        )}

        {tab === "plan" && (
          <section className="sectionCard">
            <p className="eyebrow">WEEKLY ROUTINE</p>
            <h2>Train smart, recover well</h2>
            <div className="scheduleList">
              {weekPlan.map(item => (
                <button
                  className="scheduleItem"
                  key={item.day}
                  onClick={() => {
                    if (item.id) {
                      setSelectedWorkout(item.id);
                      setTab("workout");
                    }
                  }}
                >
                  <b>{item.day}</b>
                  <span>{item.label}</span>
                  <em>{item.type === "workout" ? "OPEN" : item.type.toUpperCase()}</em>
                </button>
              ))}
            </div>
            <div className="safetyNote">
              Start with light weights. Stop immediately for chest pain, dizziness, unusual breathlessness or sharp joint pain.
            </div>
          </section>
        )}

        {tab === "workout" && (
          <>
            <section className="workoutHeader">
              <div className="segmented">
                {workoutDays.map(w => (
                  <button key={w.id} className={w.id === selectedWorkout ? "selected" : ""} onClick={() => setSelectedWorkout(w.id)}>
                    Day {w.id}
                  </button>
                ))}
              </div>
              <p className="eyebrow">BEGINNER PROGRAM</p>
              <h2>{workout.title}</h2>
              <p>{workout.focus} · {workout.minutes} min</p>
              <div className="progressTrack"><span style={{ width: `${Math.round((totalDone / Math.max(totalExercises,1))*100)}%` }} /></div>
            </section>

            <section className="exerciseList">
              {workout.exercises.map((exercise, index) => {
                const state = logs[exercise.id] ?? { weight: exercise.defaultWeight, reps: exercise.reps, done: false };
                return (
                  <article className={`exerciseCard ${state.done ? "exerciseDone" : ""}`} key={exercise.id}>
                    <div className="exerciseTop">
                      <div className="number">{index + 1}</div>
                      <div>
                        <h3>{exercise.name}</h3>
                        <p>{exercise.muscle} · {exercise.equipment}</p>
                      </div>
                      <button className="doneButton" onClick={() => updateExercise(exercise.id, { done: !state.done })}>
                        {state.done ? "✓" : ""}
                      </button>
                    </div>
                    <div className="setGrid">
                      <div><label>SETS</label><strong>{exercise.sets}</strong></div>
                      <div><label>REPS</label><input value={state.reps} onChange={e => updateExercise(exercise.id, { reps: e.target.value })} /></div>
                      <div><label>WEIGHT KG</label><input inputMode="decimal" value={state.weight} onChange={e => updateExercise(exercise.id, { weight: Number(e.target.value) || 0 })} /></div>
                    </div>
                    <p className="coachTip">Coach tip: {exercise.note}</p>
                  </article>
                );
              })}
            </section>

            <section className="timerCard">
              <div>
                <p className="eyebrow">REST TIMER</p>
                <h2>{String(Math.floor(rest/60)).padStart(2,"0")}:{String(rest%60).padStart(2,"0")}</h2>
              </div>
              <div className="timerButtons">
                <button onClick={() => startRest(60)}>60 sec</button>
                <button onClick={() => startRest(90)}>90 sec</button>
                <button onClick={() => { setTimerRunning(false); setRest(0); }}>Stop</button>
              </div>
            </section>

            <button className="primaryButton stickyFinish" onClick={finishWorkout}>Finish workout</button>
          </>
        )}

        {tab === "progress" && (
          <>
            <section className="sectionCard">
              <p className="eyebrow">PROGRESS</p>
              <h2>Your training record</h2>
              <div className="bigMetric">{history.length}<span> completed workouts</span></div>
              <div className="chartBars">
                {[40,65,50,80,45,90,70].map((h, i) => <div key={i}><span style={{height:`${h}%`}} /><small>{["M","T","W","T","F","S","S"][i]}</small></div>)}
              </div>
            </section>
            <section className="sectionCard">
              <h3>Recent history</h3>
              {history.length === 0 ? <p className="muted">Complete your first workout to start the log.</p> :
                history.slice(0,8).map(item => {
                  const [,date,id] = item.split("|");
                  const w = workoutDays.find(x => x.id === id);
                  return <div className="historyRow" key={item}><span>✅</span><div><b>{w?.title}</b><small>{date}</small></div></div>;
                })
              }
            </section>
          </>
        )}

        {tab === "profile" && (
          <section className="sectionCard profileCard">
            <div className="profileHero"><div className="largeAvatar">{profile.name.slice(0,1).toUpperCase()}</div><h2>{profile.name}</h2><p>Beginner · 3 workouts/week</p></div>
            <label>Name</label>
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
            <div className="twoCol">
              <div><label>Weight (kg)</label><input value={profile.weight} onChange={e => setProfile({ ...profile, weight: e.target.value })} /></div>
              <div><label>Height (cm)</label><input value={profile.height} onChange={e => setProfile({ ...profile, height: e.target.value })} /></div>
            </div>
            <label>Goal</label>
            <select value={profile.goal} onChange={e => setProfile({ ...profile, goal: e.target.value })}>
              <option>General fitness</option><option>Fat loss</option><option>Muscle gain</option>
            </select>
            <button className="primaryButton" onClick={saveProfile}>Save profile</button>
            <button className="dangerButton" onClick={() => {
              if (confirm("Reset all app data?")) {
                localStorage.clear();
                location.reload();
              }
            }}>Reset app data</button>
          </section>
        )}
      </main>

      <nav className="bottomNav">
        {([
          ["home","⌂","Home"],
          ["plan","▦","Plan"],
          ["workout","●","Workout"],
          ["progress","↗","Progress"],
          ["profile","○","Profile"]
        ] as const).map(([id,icon,label]) => (
          <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>
            <span>{icon}</span><small>{label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
