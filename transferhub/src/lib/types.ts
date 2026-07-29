export type TransferType = "permanent" | "loan" | "free" | "loan_with_option";
export type TransferStatus = "confirmed" | "rumour" | "agreed" | "medical" | "failed";
export type Position =
  | "GK"
  | "CB"
  | "LB"
  | "RB"
  | "LWB"
  | "RWB"
  | "CDM"
  | "CM"
  | "CAM"
  | "LM"
  | "RM"
  | "LW"
  | "RW"
  | "CF"
  | "ST";

export type ReliabilityLevel = "verified" | "high" | "medium" | "low" | "speculation";

export type WhyReason =
  | "contract_expired"
  | "dream_club"
  | "higher_salary"
  | "tactical_fit"
  | "coach_request"
  | "ffp_reasons"
  | "playing_time"
  | "family_reasons"
  | "new_project"
  | "sell_on_clause"
  | "injury_concern"
  | "squad_depth";

export interface League {
  id: string;
  name: string;
  shortName: string;
  country: string;
  countryCode: string;
  logo: string;
  tier: number;
  season: string;
}

export interface Club {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  colors: [string, string];
  leagueId: string;
  stadium: string;
  stadiumCapacity: number;
  coach: string;
  founded: number;
  city: string;
  country: string;
  countryCode: string;
  website?: string;
  squadValue: number;
  netSpendSeason: number;
  totalSpendingSeason: number;
  totalIncomeSeason: number;
}

export interface PlayerStats {
  appearances: number;
  goals: number;
  assists: number;
  cleanSheets?: number;
  minutesPlayed: number;
  yellowCards: number;
  redCards: number;
  rating: number;
}

export interface MarketValuePoint {
  date: string;
  value: number;
}

export interface CareerStop {
  clubId: string;
  from: string;
  to: string | null;
  appearances: number;
  goals: number;
  loan?: boolean;
}

export interface Player {
  id: string;
  name: string;
  slug: string;
  photo: string;
  nationality: string;
  nationalityCode: string;
  secondNationality?: string;
  position: Position;
  age: number;
  dateOfBirth: string;
  height: number;
  preferredFoot: "Left" | "Right" | "Both";
  currentClubId: string;
  marketValue: number;
  marketValueHistory: MarketValuePoint[];
  contractUntil: string;
  career: CareerStop[];
  stats: PlayerStats;
  shirtNumber?: number;
  aiSummary?: string;
}

export interface TransferWhy {
  reasons: WhyReason[];
  summary: string;
  sources: TransferSource[];
  tacticalNote?: string;
  financialNote?: string;
}

export interface TransferSource {
  name: string;
  reliability: ReliabilityLevel;
  url?: string;
  reportedAt: string;
}

export interface Transfer {
  id: string;
  playerId: string;
  fromClubId: string | null;
  toClubId: string;
  fee: number | null;
  feeCurrency: "EUR" | "GBP" | "USD";
  marketValueAtTransfer: number;
  type: TransferType;
  status: TransferStatus;
  date: string;
  announcedAt: string;
  contractLength: number | null;
  contractUntil: string | null;
  season: string;
  description: string;
  why: TransferWhy;
  trendingScore: number;
  loanDetails?: {
    parentClubId: string;
    optionToBuy?: number;
    loanFee?: number;
  };
}

export interface Rumour {
  id: string;
  playerId: string;
  fromClubId: string;
  toClubId: string;
  probability: number;
  feeEstimate: number | null;
  status: "hot" | "cooling" | "denied" | "close";
  updatedAt: string;
  sources: TransferSource[];
  summary: string;
  why?: Partial<TransferWhy>;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  playerId?: string;
  clubId?: string;
  transferId?: string;
  image?: string;
}

export interface TransferWindow {
  id: string;
  name: string;
  leagueId: string;
  opensAt: string;
  closesAt: string;
  season: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor" | "viewer";
}

export interface SearchFilters {
  query?: string;
  player?: string;
  club?: string;
  league?: string;
  country?: string;
  position?: Position;
  season?: string;
  type?: TransferType | "all";
  minFee?: number;
  maxFee?: number;
  status?: TransferStatus;
  sortBy?: "date" | "fee" | "trending" | "valueDiff";
  sortDir?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
