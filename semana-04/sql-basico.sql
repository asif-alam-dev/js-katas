-- Semana 4: SQL básico en PostgreSQL (10-dic-2026)
-- Se ejecuta en psql:  psql  ->  CREATE DATABASE practica;  ->  \c practica

-- Crear la tabla (la "hoja") con sus columnas.
-- id SERIAL PRIMARY KEY: número único que PostgreSQL pone solo.
-- NOT NULL: columna obligatoria. NUMERIC(2,1): 2 cifras en total, 1 decimal (máx. 9.9).
CREATE TABLE restaurantes (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  ciudad TEXT,
  valoracion NUMERIC(2,1),
  precio_medio INTEGER
);

-- Añadir 6 restaurantes de una vez (el "POST" de SQL). El id no se pone.
INSERT INTO restaurantes (nombre, ciudad, valoracion, precio_medio) VALUES
  ('Burger Bros', 'Madrid', 4.5, 12),
  ('Sushi Zen', 'Barcelona', 4.8, 25),
  ('Pizza Nonna', 'Madrid', 4.1, 15),
  ('Taco Loco', 'Valencia', 3.9, 10),
  ('Curry House', 'Madrid', 4.7, 18),
  ('Paella Mar', 'Valencia', 4.3, 22);

-- Añadir mi restaurante (una sola fila).
INSERT INTO restaurantes (nombre, ciudad, valoracion, precio_medio) VALUES ('Alam Pizza', 'Madrid', 4.9, 30);

-- Ver todas las columnas de todos los restaurantes (el "GET" de SQL).
SELECT * FROM restaurantes;

-- Ejercicio 1: solo el nombre y la valoración de todos.
SELECT nombre, valoracion FROM restaurantes;

-- Ejercicio 2: los restaurantes de Madrid (en SQL se compara con un solo =).
SELECT nombre, ciudad FROM restaurantes WHERE ciudad = 'Madrid';

-- Ejercicio 3: valoración mayor que 4.5 (con >= saldría también Burger Bros, que tiene 4.5).
SELECT nombre, valoracion FROM restaurantes WHERE valoracion > 4.5;

-- Ejercicio 4: ordenados por precio medio, del más caro al más barato (DESC).
SELECT nombre, precio_medio FROM restaurantes ORDER BY precio_medio DESC;
