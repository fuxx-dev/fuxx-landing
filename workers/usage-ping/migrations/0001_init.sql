-- fuxx's usage ping (M11bg): one row per machine (a random id made on the Mac; never an IP), one per day it was open.
CREATE TABLE machines (
  id TEXT PRIMARY KEY,
  first_seen TEXT NOT NULL,
  last_seen TEXT NOT NULL,
  app TEXT NOT NULL,
  macos TEXT NOT NULL
);

CREATE TABLE days (
  id TEXT NOT NULL,
  day TEXT NOT NULL,
  PRIMARY KEY (id, day)
);
