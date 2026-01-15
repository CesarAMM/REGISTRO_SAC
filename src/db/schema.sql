CREATE TABLE IF NOT EXISTS personas (
    codigo          INTEGER     PRIMARY KEY AUTOINCREMENT,
    nombre          TEXT        NOT NULL,
    apellido        TEXT        NOT NULL,
    email           TEXT        UNIQUE NOT NULL,
    estado          TEXT        NOT NULL,
    fecha_creado    TEXT        DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usuario (
  id            INTEGER     PRIMARY KEY AUTOINCREMENT,
  user_name     TEXT        NOT NULL,
  user_pass     TEXT        NOT NULL,
  user_rol      INTEGER     NOT NULL
);