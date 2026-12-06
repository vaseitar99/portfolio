import { useState } from 'react';
import runningData from '../runningResults.json';
import stravaLogo from '../assets/stravaLogo.jpg';
import './Running.css'

interface RunningResult {
    "title": string,
    "distance": number,
    "time": string,
    "date": string
}

// Converts a finishing time (XX:XX or XX:XX:XX) to seconds
function timeToSeconds(timeStr: string): number {
  const parts = timeStr.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

// Calculates the pace of a finishing time in X:XX/mile
function formatPace(timeStr: string, miles: number): string {
  const totalSeconds = timeToSeconds(timeStr);
  const paceSeconds = Math.round(totalSeconds / miles);
  const mins = Math.floor(paceSeconds / 60);
  const secs = paceSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')} /mi`;
}

// Replaces certain race distance labels 
function getDistanceLabel(miles: number): string {
  if (Math.abs(miles - 0.5) < 0.05) return '800m';
  if (Math.abs(miles - 3.11) < 0.05) return '5K';
  if (Math.abs(miles - 6.21) < 0.05) return '10K';
  if (Math.abs(miles - 13.11) < 0.05) return 'Half Marathon';
  if (Math.abs(miles - 26.22) < 0.05) return 'Marathon';
  return `${miles} mi`;
}

// Finds the fastest race for each distance
export function getPersonalRecords(races: RunningResult[]): { label: string; race: RunningResult }[] {
  const bestByCategory = new Map<string, RunningResult>();

  for (const race of races) {
    const label = getDistanceLabel(race.distance);
    const existing = bestByCategory.get(label);
    if (!existing || timeToSeconds(race.time) < timeToSeconds(existing.time)) {
      bestByCategory.set(label, race);
    }
  }

  return Array.from(bestByCategory.entries())
    .map(([label, race]) => ({
      label,
      race,
    }))
    .sort((a, b) => b.race.distance - a.race.distance);
}

export default function Running() {
  const [selectedDistance, setSelectedDistance] = useState<string>('All');
  const races: RunningResult[] = runningData.races;

  const prs = getPersonalRecords(races);

  // Sort races newest to oldest
  const sortedRaces = [...races].sort((a, b) => b.date.localeCompare(a.date));

  // Filter races based on the selected distance
  const filteredRaces =
    selectedDistance === 'All'
      ? sortedRaces
      : sortedRaces.filter((r) => getDistanceLabel(r.distance) === selectedDistance);

  return (
    <section className="running-page">
      <div className="running-top-header">
        <div>
          <h1>Running Results</h1>
          <p className="running-subtitle">
            Personal records and race history across various distances.
          </p>
        </div>

        <a
          href="https://www.strava.com/athletes/33412341"
          target="_blank"
          rel="noopener noreferrer"
          className="strava-link-btn"
        >
          <img src={stravaLogo} alt="" className="strava-icon" aria-hidden="true" />
          <span>Follow me on Strava</span>
        </a>
      </div>

      {/* Displays the fastest race for each distance */}
      <h2>Personal Records</h2>
      <div className="pr-grid">
        {prs.map(({ label, race }) => (
          <div key={label} className="pr-card">
            <span className="pr-distance">{label}</span>
            <strong className="pr-time">{race.time}</strong>
            <span className="pr-pace">{formatPace(race.time, race.distance)}</span>
            <p className="pr-meta">
              {race.title} · {race.date}
            </p>
          </div>
        ))}
      </div>

      {/* Displays race history and allows filtering based on distance */}
      <div className="results-header">
        <div className="results-title-group">
          <h2>Race History</h2>
          <span className="race-count">
          {filteredRaces.length} {filteredRaces.length === 1 ? 'race' : 'races'}
          </span>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter races by distance">
          {['All', ...prs.map((p) => p.label)].map((distance) => {
          const isActive = selectedDistance === distance;
          return (
            <button
            key={distance}
            type="button"
            className={`filter-pill ${isActive ? 'active' : ''}`}
            aria-pressed={isActive}
            onClick={() => setSelectedDistance(distance)}
            >
            {distance}
            </button>
          );
          })}
        </div>
      </div>

      {/* Displays race results based on the selected filter */}
      <table className="results-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Race</th>
            <th>Distance</th>
            <th>Time</th>
            <th>Pace</th>
          </tr>
        </thead>
        <tbody>
          {filteredRaces.map((race) => (
            <tr key={`${race.title}-${race.date}`}>
              <td data-label="Date">{race.date}</td>
              <td data-label="Race">{race.title}</td>
              <td data-label="Distance">{getDistanceLabel(race.distance)}</td>
              <td data-label="Time">{race.time}</td>
              <td data-label="Pace">{formatPace(race.time, race.distance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}