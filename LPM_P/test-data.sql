-- Tabloları varsa sil (Sıralama önemli!)
DROP TABLE IF EXISTS reservation;
DROP TABLE IF EXISTS student;
DROP TABLE IF EXISTS place;
-- Place (Yer) Tablosu
CREATE TABLE place
(
    id       SERIAL PRIMARY KEY,
    building VARCHAR(100) NOT NULL,
    floor    VARCHAR(10)  NOT NULL,
    room     VARCHAR(20)  NOT NULL,
    seat     INT          NOT NULL
);

-- Student (Öğrenci) Tablosu
CREATE TABLE student
(
    id         SERIAL PRIMARY KEY,
    NAME       VARCHAR(150) NOT NULL,
    department VARCHAR(150) NOT NULL
);

-- Reservation (Rezervasyon) Tablosu
CREATE TABLE reservation
(
    id          SERIAL PRIMARY KEY,
    date        TIMESTAMP        NOT NULL,
    duration    DOUBLE PRECISION NOT NULL, -- Süre saat cinsinden (Örn: 1.5)
    is_reserved BOOLEAN          NOT NULL DEFAULT FALSE,
    student_id  INT              NOT NULL REFERENCES student (id),
    place_id    INT              NOT NULL REFERENCES place (id)
);
-- Place Verisi
INSERT INTO place (building, floor, room, seat)
VALUES ('A Blok', '1', '101', 30),
       ('A Blok', '1', '102', 25),
       ('B Blok', '2', '201', 35),
       ('C Blok', '3', '301', 20);

-- Student Verisi
INSERT INTO student (NAME, department)
VALUES ('Ahmet Yılmaz', 'Bilgisayar Mühendisliği'),
       ('Fatih Demir', 'İnşaat Mühendisliği'),
       ('Zeynep Kaya', 'Elektrik Mühendisliği'),
       ('Ayşe Öz', 'Bilgisayar Mühendisliği');

-- Reservation Verisi (Süreler DOUBLE olarak eklendi)
INSERT INTO reservation (date, duration, is_reserved, student_id, place_id)
VALUES ('2026-03-10 10:00:00', 1.0, TRUE, 1, 1), -- 1 saatlik rezervasyon
       ('2026-03-10 14:00:00', 2.5, TRUE, 2, 2), -- 2.5 saatlik rezervasyon
       ('2026-03-11 09:00:00', 0.5, FALSE, 3, 3); -- 30 dakikalık (0.5 saat) deneme/iptal
