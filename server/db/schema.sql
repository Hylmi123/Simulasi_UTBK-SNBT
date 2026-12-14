CREATE TABLE IF NOT EXISTS scores (
  id TEXT PRIMARY KEY,
  participant_name TEXT NOT NULL,
  subtest TEXT NOT NULL,
  week TEXT NOT NULL,
  irt_score INTEGER NOT NULL CHECK (irt_score BETWEEN 200 AND 1000),
  theta REAL NOT NULL,
  correct_count INTEGER NOT NULL CHECK (correct_count >= 0),
  total_questions INTEGER NOT NULL CHECK (total_questions > 0),
  duration_seconds INTEGER NOT NULL CHECK (duration_seconds >= 0),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS scores_leaderboard_idx
  ON scores (subtest, week, irt_score DESC, duration_seconds ASC);
