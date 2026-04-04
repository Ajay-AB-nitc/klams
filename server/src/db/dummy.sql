-- =========================
-- PARTY
-- =========================
INSERT INTO Party (name, abbreviation) VALUES
('Democratic Front', 'DF'),
('People Alliance', 'PA'),
('National Party', 'NP');

-- =========================
-- DISTRICT
-- =========================
INSERT INTO District (name) VALUES
('North District'),
('South District');

-- =========================
-- CONSTITUENCY
-- =========================
INSERT INTO Constituency (name, district_id, created_year) VALUES
('Northville', 1, 2000),
('Southville', 2, 2000);

-- =========================
-- MLA
-- =========================
INSERT INTO MLA (name, date_of_birth, gender) VALUES
('Arjun Menon', '1975-05-10', 'Male'),
('Ravi Kumar', '1980-08-15', 'Male'),
('Sneha Nair', '1985-03-20', 'Female');

-- =========================
-- ELECTION
-- =========================
INSERT INTO Election (year, type) VALUES
(2020, 'Assembly'),
(2025, 'Assembly');

-- =========================
-- CANDIDATE
-- =========================
INSERT INTO Candidate (name, party_id, mla_id) VALUES
('Arjun Menon', 1, 1),
('Ravi Kumar', 2, 2),
('Sneha Nair', 3, 3),
('Vikas Rao', 1, NULL);

-- =========================
-- ELECTION CONTEST
-- =========================
INSERT INTO Election_Contest (election_id, constituency_id) VALUES
(1, 1),
(1, 2),
(2, 1),
(2, 2);

-- =========================
-- ELECTION RESULT
-- =========================
INSERT INTO Election_Result (contest_id, candidate_id, votes) VALUES
-- 2020 Northville
(1, 1, 5000),
(1, 2, 4500),

-- 2020 Southville
(2, 3, 6000),
(2, 4, 3000),

-- 2025 Northville
(3, 2, 7000),
(3, 1, 6500),

-- 2025 Southville
(4, 3, 8000),
(4, 4, 2000);

-- =========================
-- MLA TERMS (winners)
-- =========================
INSERT INTO MLA_Term (mla_id, constituency_id, party_id, election_id, start_year, end_year) VALUES
(1, 1, 1, 1, 2020, 2025),
(3, 2, 3, 1, 2020, 2025),
(2, 1, 2, 2, 2025, NULL),
(3, 2, 3, 2, 2025, NULL);

-- =========================
-- COALITION
-- =========================
INSERT INTO Coalition (name) VALUES
('United Front'),
('Progressive Bloc');

-- =========================
-- COALITION PARTY
-- =========================
INSERT INTO Coalition_Party (coalition_id, party_id) VALUES
(1, 1),
(1, 2),
(2, 3);

-- =========================
-- GOVERNMENT
-- =========================
INSERT INTO Government (election_id, coalition_id, chief_minister_id, start_year, end_year) VALUES
(1, 1, 1, 2020, 2025),
(2, 2, 3, 2025, NULL);

-- =========================
-- OPPOSITION
-- =========================
INSERT INTO Opposition (election_id, coalition_id, leader_id) VALUES
(1, 2, 3),
(2, 1, 2);