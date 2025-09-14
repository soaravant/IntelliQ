-- PostgreSQL Schema for IntelliQ
-- Converted from MySQL schema

-- Create tables
CREATE TABLE IF NOT EXISTS questionnaires (
    "questionnaireID" VARCHAR(255) PRIMARY KEY,
    "questionnaireTitle" VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS keywords (
    keyword VARCHAR(255) PRIMARY KEY,
    "questionnaireID" VARCHAR(255) NOT NULL,
    FOREIGN KEY ("questionnaireID") REFERENCES questionnaires("questionnaireID")
);

CREATE TABLE IF NOT EXISTS questions (
    "qID" VARCHAR(255) PRIMARY KEY,
    qtext VARCHAR(255),
    required VARCHAR(255),
    type VARCHAR(255),
    "questionnaireID" VARCHAR(255) NOT NULL,
    FOREIGN KEY ("questionnaireID") REFERENCES questionnaires("questionnaireID")
);

CREATE TABLE IF NOT EXISTS options (
    "optID" VARCHAR(255) PRIMARY KEY,
    opttxt VARCHAR(255),
    "nextqID" VARCHAR(255),
    "qID" VARCHAR(255) NOT NULL,
    FOREIGN KEY ("qID") REFERENCES questions("qID")
);

CREATE TABLE IF NOT EXISTS sessions (
    session VARCHAR(255) PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS answers (
    session VARCHAR(255) NOT NULL,
    ans VARCHAR(255) NOT NULL,
    PRIMARY KEY (session, ans),
    FOREIGN KEY (session) REFERENCES sessions(session),
    FOREIGN KEY (ans) REFERENCES options("optID")
);

-- Insert sample data
INSERT INTO questionnaires ("questionnaireID", "questionnaireTitle") VALUES
('QQ000', 'My first research questionnaire'),
('QQ001', 'Best Vacation Destination'),
('QQ002', 'Favorite Subject');

INSERT INTO keywords (keyword, "questionnaireID") VALUES
('footbal', 'QQ000'),
('islands', 'QQ000'),
('timezone', 'QQ000'),
('holiday', 'QQ001'),
('relax', 'QQ001'),
('travel', 'QQ001'),
('vacation', 'QQ001'),
('education', 'QQ002'),
('lessons', 'QQ002'),
('school', 'QQ002'),
('student', 'QQ002'),
('subject', 'QQ002'),
('teachers', 'QQ002');

-- Insert questions data
INSERT INTO questions ("qID", qtext, required, type, "questionnaireID") VALUES
('P00', 'Ποιο είναι το mail σας;', 'FALSE', 'profile', 'QQ000'),
('P01', 'Ποια είναι η ηλικία σας;', 'TRUE', 'profile', 'QQ000'),
('Q01', 'Ποιο είναι το αγαπημένο σας χρώμα;', 'TRUE', 'question', 'QQ000'),
('Q02', 'Ασχολείστε με το ποδόσφαιρο;', 'TRUE', 'question', 'QQ000'),
('Q03', ' Τι ομάδα είστε;', 'TRUE', 'question', 'QQ000'),
('Q04', 'Έχετε ζήσει σε νησί', 'TRUE', 'question', 'QQ000'),
('Q05', 'Με δεδομένο ότι απαντήσατε "Ναι" στην ερώτηση "Έχετε ζήσει σε νησί": Ποια η σχέση σας με το θαλάσσιο σκι;', 'TRUE', 'question', 'QQ000'),
('Q06', 'Είστε χειμερινός κολυμβητής', 'TRUE', 'question', 'QQ000'),
('Q07', 'Κάνετε χειμερινό σκι;', 'TRUE', 'question', 'QQ000'),
('Q08', 'Συμφωνείτε να αλλάζει η ώρα κάθε χρόνο;', 'TRUE', 'question', 'QQ000'),
('Q09', 'Με δεδομένο ότι απαντήσατε "Οχι" στην ερώτηση "Συμφωνείτε να αλλάζει η ώρα κάθε χρόνο;": Προτιμάτε τη θερινή ή την χειμερινή ώρα;', 'TRUE', 'question', 'QQ000');

-- Insert options data
INSERT INTO options ("optID", opttxt, "nextqID", "qID") VALUES
('P00TXT', '<open string>', 'P01', 'P00'),
('P01A1', '<30', 'Q01', 'P01'),
('P01A2', '30-50', 'Q01', 'P01'),
('P01A3', '50-70', 'Q01', 'P01'),
('P01A4', '>70', 'Q01', 'P01'),
('Q01A1', 'Πράσινο', 'Q02', 'Q01'),
('Q01A2', 'Κόκκινο', 'Q02', 'Q01'),
('Q01A3', 'Κίτρινο', 'Q02', 'Q01'),
('Q02A1', 'Ναι', 'Q03', 'Q02'),
('Q02A2', 'Οχι', 'Q04', 'Q02'),
('Q03A1', 'Παναθηναϊκός', 'Q04', 'Q03'),
('Q03A2', 'Ολυμπιακός', 'Q04', 'Q03'),
('Q03A3', 'ΑΕΚ', 'Q04', 'Q03'),
('Q04A1', 'Ναι', 'Q05', 'Q04'),
('Q04A2', 'Οχι', 'Q06', 'Q04'),
('Q05A1', 'Καμία', 'Q07', 'Q05'),
('Q05A2', 'Μικρή', 'Q07', 'Q05'),
('Q05A3', 'Μεγάλη', 'Q07', 'Q05'),
('Q06A1', 'Ναι', 'Q07', 'Q06'),
('Q06A2', 'Οχι', 'Q07', 'Q06'),
('Q07A1', 'Σπάνια - καθόλου', 'Q08', 'Q07'),
('Q07A2', 'Περιστασιακά', 'Q08', 'Q06'),
('Q07A3', 'Τακτικά', 'Q08', 'Q07'),
('Q08A1', 'Ναι', NULL, 'Q08'),
('Q08A2', 'Οχι', 'Q09', 'Q08'),
('Q09A1', 'Θερινή', NULL, 'Q09'),
('Q09A2', 'Χειμερινή', NULL, 'Q09');

-- Insert sample sessions
INSERT INTO sessions (session) VALUES
('8a3w'),
('AAAA'),
('ATBP'),
('BNMr'),
('Fij2'),
('iJUI'),
('qDAa'),
('rkA8'),
('sjud'),
('W1KC'),
('Zt7s');

-- Insert sample answers
INSERT INTO answers (session, ans) VALUES
('AAAA', 'Q01A1'),
('ATBP', 'P00TXT'),
('ATBP', 'P01A2'),
('ATBP', 'Q01A2'),
('ATBP', 'Q02A2'),
('ATBP', 'Q03A3'),
('ATBP', 'Q04A1'),
('ATBP', 'Q05A2'),
('ATBP', 'Q06A2'),
('ATBP', 'Q07A3'),
('ATBP', 'Q08A1'),
('ATBP', 'Q09A2');
