export interface Recording {
  id: string;
  date: string; // ISO string or formatted date string
  scenario: string;
  persona: string;
  score: number;
  duration: string;
  mode: string; // e.g., 'Practice Mode', 'Presentation', etc.
}

export interface AppState {
  selectedScenario: string | null;
  selectedPersona: string | null;
  recordings: Recording[];
  currentSession: {
    duration: string;
    score?: number;
  } | null;
}

export interface AppContextType extends AppState {
  setScenario: (scenario: string) => void;
  setPersona: (persona: string) => void;
  saveRecording: (duration: string) => void;
  setCurrentSessionData: (data: { duration: string; score?: number }) => void;
}
