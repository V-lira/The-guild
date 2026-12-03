export type ContractStatus =
  | 'доступен'
  | 'выполняется'
  | 'выполнен';

export interface Contract {
  id: number;
  title: string;
  description: string;
  difficulty: number;
  reward: number;
  status: ContractStatus;
}

export interface CreateContract {
  title: string;
  description: string;
  difficulty: number;
  reward: number;
}

export interface GuildStats {
  total: number;
  available: number;
  inProgress: number;
  completed: number;
  earnedCoins: number;
  highestReward: Contract | null;
}