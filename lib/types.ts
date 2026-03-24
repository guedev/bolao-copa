export type GameStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'FINISHED' | 'POSTPONED';

export type Game = {
  id: string; // uuid
  team_home: string;
  team_away: string;
  match_date: string; // ISO date string
  status: GameStatus | string;
  score_home: number | null;
  score_away: number | null;
  round: number; // numero da rodada
  created_at: string;
};

export type Bet = {
  id: string; // uuid
  user_id: string; // uuid
  game_id: string; // uuid
  bet_home: number;
  bet_away: number;
  points: number | null;
};

export type Profile = {
  id: string; // uuid
  email: string;
  name: string | null;
  dob: string | null; // Data de nascimento adicionada
  has_paid: boolean;
  created_at: string;
};
