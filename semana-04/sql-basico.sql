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

-- ============================================================
-- (11-12 dic): UPDATE, DELETE, LIMIT y GROUP BY
-- ============================================================

-- UPDATE: cambiar datos que ya existen (como PATCH). ¡Sin WHERE se cambian TODAS las filas!
-- Truco: antes de cambiar o borrar, hacer un SELECT con el mismo WHERE.
SELECT * FROM restaurantes WHERE id = 7;

-- Alam Pizza (id 7) sube su precio medio a 35. Respuesta: UPDATE 1 = 1 fila cambiada.
UPDATE restaurantes SET precio_medio = 35 WHERE id = 7;

-- Taco Loco (id 4): dos columnas a la vez, separadas por coma.
UPDATE restaurantes SET valoracion = 4.2, precio_medio = 11 WHERE id = 4;

-- DELETE: borrar filas enteras (no lleva * ni columnas). ¡Sin WHERE se borra TODA la tabla!
-- Primero un restaurante de prueba (el id lo pone SERIAL: le tocó el 8).
INSERT INTO restaurantes (nombre, ciudad, valoracion, precio_medio) VALUES ('Bar Cerrado', 'Sevilla', 3.0, 8);
SELECT * FROM restaurantes WHERE id = 8;
DELETE FROM restaurantes WHERE id = 8;
-- SERIAL no reutiliza el 8: el siguiente INSERT tendrá el id 9.

-- Sin ORDER BY no hay orden garantizado: para ordenar, ORDER BY siempre.
SELECT * FROM restaurantes ORDER BY id;

-- LIMIT: solo X filas, siempre al final. Los 3 mejor valorados.
SELECT nombre, valoracion FROM restaurantes ORDER BY valoracion DESC LIMIT 3;

-- GROUP BY: un montón por ciudad. COUNT(*) cuenta filas (COUNT(columna) no cuenta las NULL).
SELECT ciudad, COUNT(*) FROM restaurantes GROUP BY ciudad;

-- Valoración media por ciudad. Toda columna del SELECT fuera de una función tiene que ir en el GROUP BY.
SELECT ciudad, AVG(valoracion) FROM restaurantes GROUP BY ciudad;

-- Lo mismo redondeado a 2 decimales.
SELECT ciudad, ROUND(AVG(valoracion), 2) FROM restaurantes GROUP BY ciudad;
