-- =========================
-- DROP TABLES (safe order)
-- =========================
DROP TABLE IF EXISTS Opposition CASCADE;
DROP TABLE IF EXISTS Government CASCADE;
DROP TABLE IF EXISTS Coalition_Party CASCADE;
DROP TABLE IF EXISTS Coalition CASCADE;
DROP TABLE IF EXISTS MLA_Term CASCADE;
DROP TABLE IF EXISTS Election_Result CASCADE;
DROP TABLE IF EXISTS Election_Contest CASCADE;
DROP TABLE IF EXISTS Candidate CASCADE;
DROP TABLE IF EXISTS Election CASCADE;
DROP TABLE IF EXISTS MLA CASCADE;
DROP TABLE IF EXISTS Constituency CASCADE;
DROP TABLE IF EXISTS District CASCADE;
DROP TABLE IF EXISTS Party CASCADE;

-- =========================
-- PARTY
-- =========================
CREATE TABLE Party (
    party_id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    abbreviation VARCHAR(50)
);

-- =========================
-- DISTRICT
-- =========================
CREATE TABLE District (
    district_id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

-- =========================
-- CONSTITUENCY
-- =========================
CREATE TABLE Constituency (
    constituency_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    district_id INT NOT NULL,
    created_year INT,
    dissolved_year INT,
    UNIQUE (name, district_id),
    FOREIGN KEY (district_id) REFERENCES District(district_id) ON DELETE CASCADE
);

-- =========================
-- MLA
-- =========================
CREATE TABLE MLA (
    mla_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(20)
);

-- =========================
-- ELECTION
-- =========================
CREATE TABLE Election (
    election_id SERIAL PRIMARY KEY,
    year INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    UNIQUE (year, type)
);

-- =========================
-- CANDIDATE
-- =========================
CREATE TABLE Candidate (
    candidate_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    party_id INT NOT NULL,
    mla_id INT,
    FOREIGN KEY (party_id) REFERENCES Party(party_id) ON DELETE CASCADE,
    FOREIGN KEY (mla_id) REFERENCES MLA(mla_id) ON DELETE SET NULL
);

-- =========================
-- ELECTION CONTEST
-- =========================
CREATE TABLE Election_Contest (
    contest_id SERIAL PRIMARY KEY,
    election_id INT NOT NULL,
    constituency_id INT NOT NULL,
    UNIQUE (election_id, constituency_id),
    FOREIGN KEY (election_id) REFERENCES Election(election_id) ON DELETE CASCADE,
    FOREIGN KEY (constituency_id) REFERENCES Constituency(constituency_id) ON DELETE CASCADE
);

-- =========================
-- ELECTION RESULT
-- =========================
CREATE TABLE Election_Result (
    result_id SERIAL PRIMARY KEY,
    contest_id INT NOT NULL,
    candidate_id INT NOT NULL,
    votes INT NOT NULL CHECK (votes >= 0),
    UNIQUE (contest_id, candidate_id),
    FOREIGN KEY (contest_id) REFERENCES Election_Contest(contest_id) ON DELETE CASCADE,
    FOREIGN KEY (candidate_id) REFERENCES Candidate(candidate_id) ON DELETE CASCADE
);

-- =========================
-- MLA TERM
-- =========================
CREATE TABLE MLA_Term (
    term_id SERIAL PRIMARY KEY,
    mla_id INT NOT NULL,
    constituency_id INT NOT NULL,
    party_id INT NOT NULL,
    election_id INT NOT NULL,
    start_year INT,
    end_year INT,
    FOREIGN KEY (mla_id) REFERENCES MLA(mla_id) ON DELETE CASCADE,
    FOREIGN KEY (constituency_id) REFERENCES Constituency(constituency_id) ON DELETE CASCADE,
    FOREIGN KEY (party_id) REFERENCES Party(party_id) ON DELETE CASCADE,
    FOREIGN KEY (election_id) REFERENCES Election(election_id) ON DELETE CASCADE
);

-- =========================
-- COALITION
-- =========================
CREATE TABLE Coalition (
    coalition_id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

-- =========================
-- COALITION PARTY (M:N)
-- =========================
CREATE TABLE Coalition_Party (
    coalition_id INT NOT NULL,
    party_id INT NOT NULL,
    PRIMARY KEY (coalition_id, party_id),
    FOREIGN KEY (coalition_id) REFERENCES Coalition(coalition_id) ON DELETE CASCADE,
    FOREIGN KEY (party_id) REFERENCES Party(party_id) ON DELETE CASCADE
);

-- =========================
-- GOVERNMENT
-- =========================
CREATE TABLE Government (
    government_id SERIAL PRIMARY KEY,
    election_id INT UNIQUE NOT NULL,
    coalition_id INT NOT NULL,
    chief_minister_id INT NOT NULL,
    start_year INT,
    end_year INT,
    FOREIGN KEY (election_id) REFERENCES Election(election_id) ON DELETE CASCADE,
    FOREIGN KEY (coalition_id) REFERENCES Coalition(coalition_id) ON DELETE CASCADE,
    FOREIGN KEY (chief_minister_id) REFERENCES MLA(mla_id) ON DELETE CASCADE
);

-- =========================
-- OPPOSITION
-- =========================
CREATE TABLE Opposition (
    opposition_id SERIAL PRIMARY KEY,
    election_id INT UNIQUE NOT NULL,
    coalition_id INT NOT NULL,
    leader_id INT NOT NULL,
    FOREIGN KEY (election_id) REFERENCES Election(election_id) ON DELETE CASCADE,
    FOREIGN KEY (coalition_id) REFERENCES Coalition(coalition_id) ON DELETE CASCADE,
    FOREIGN KEY (leader_id) REFERENCES MLA(mla_id) ON DELETE CASCADE
);

-- =========================
-- INDEXES (Performance)
-- =========================
CREATE INDEX idx_constituency_district ON Constituency(district_id);
CREATE INDEX idx_candidate_party ON Candidate(party_id);
CREATE INDEX idx_candidate_mla ON Candidate(mla_id);
CREATE INDEX idx_contest_election ON Election_Contest(election_id);
CREATE INDEX idx_result_contest ON Election_Result(contest_id);
CREATE INDEX idx_mla_term_mla ON MLA_Term(mla_id);