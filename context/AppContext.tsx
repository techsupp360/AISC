import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppContextType, Recording } from '../types';

const defaultRecordings: Recording[] = [
  {
    id: '1',
    date: 'Oct 24, 2023',
    scenario: 'Job Interview Prep',
    persona: 'Professional Leader',
    score: 82,
    duration: '12 mins',
    mode: 'Practice Mode'
  },
  {
    id: '2',
    date: 'Oct 22, 2023',
    scenario: 'Q3 Sales Pitch',
    persona: 'Storyteller',
    score: 76,
    duration: '5 mins',
    mode: 'Presentation'
  },
  {
    id: '3',
    date: 'Oct 15, 2023',
    scenario: 'Wedding Toast Draft',
    persona: 'Storyteller',
    score: 91,
    duration: '3 mins',
    mode: 'Speech'
  },
  {
    id: '4',
    date: 'Sep 28, 2023',
    scenario: 'Client Negotiation',
    persona: 'Debater',
    score: 0, // Incomplete/Ungraded
    duration: '18 mins',
    mode: 'Roleplay'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const [recordings, setRecordings] = useState<Recording[]>(defaultRecordings);
  const [currentSession, setCurrentSession] = useState<{ duration: string; score?: number } | null>(null);

  const setScenario = (scenario: string) => setSelectedScenario(scenario);
  const setPersona = (persona: string) => setSelectedPersona(persona);

  const setCurrentSessionData = (data: { duration: string; score?: number }) => {
    setCurrentSession(data);
  };

  const saveRecording = (duration: string) => {
    if (!selectedScenario || !selectedPersona) return;

    const newRecording: Recording = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      scenario: selectedScenario === 'interview' ? 'Interview Prep' : selectedScenario === 'pitch' ? 'Sales Pitch' : 'Presentation',
      persona: selectedPersona === 'professional' ? 'Professional Leader' : selectedPersona === 'storyteller' ? 'Storyteller' : 'Debater',
      score: Math.floor(Math.random() * (95 - 70 + 1)) + 70, // Mock score
      duration: duration,
      mode: 'Practice Mode'
    };

    setRecordings((prev) => [newRecording, ...prev]);
    setCurrentSession({ duration, score: newRecording.score });
  };

  return (
    <AppContext.Provider value={{
      selectedScenario,
      selectedPersona,
      recordings,
      currentSession,
      setScenario,
      setPersona,
      saveRecording,
      setCurrentSessionData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
