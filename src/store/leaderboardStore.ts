import { create } from 'zustand';

interface LeaderboardEntry {
  username: string;
  value: number; // DMG or Heal
}

interface LeaderboardState {
  topDamage: LeaderboardEntry[];
  topHeal: LeaderboardEntry[];
  addDamageRecord: (username: string, dmg: number) => void;
  addHealRecord: (username: string, heal: number) => void;
}

export const useLeaderboardStore = create<LeaderboardState>((set) => ({
  topDamage: [],
  topHeal: [],
  
  addDamageRecord: (username, dmg) => {
    set((state) => {
      let found = false;
      const newList = state.topDamage.map(item => {
        if (item.username === username) {
          found = true;
          return { ...item, value: item.value + dmg };
        }
        return item;
      });
      if (!found) newList.push({ username, value: dmg });
      newList.sort((a, b) => b.value - a.value);
      return { topDamage: newList.slice(0, 5) };
    });
  },

  addHealRecord: (username, heal) => {
    set((state) => {
        let found = false;
        const newList = state.topHeal.map(item => {
          if (item.username === username) {
            found = true;
            return { ...item, value: item.value + heal };
          }
          return item;
        });
        if (!found) newList.push({ username, value: heal });
        newList.sort((a, b) => b.value - a.value);
        return { topHeal: newList.slice(0, 5) };
      });
  }
}));
