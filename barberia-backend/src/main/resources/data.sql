-- Insertar categorías
INSERT INTO categorias (id, nombreCategoria) VALUES (1, 'Cortes de Cabello');
INSERT INTO categorias (id, nombreCategoria) VALUES (2, 'Arreglo de Barba');
INSERT INTO categorias (id, nombreCategoria) VALUES (3, 'Cejas y Facial');
INSERT INTO categorias (id, nombreCategoria) VALUES (4, 'Color y Tratamientos');
INSERT INTO categorias (id, nombreCategoria) VALUES (5, 'otraaaaa');

-- Insertar servicios con imágenes
INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) 
VALUES ('Corte Clasico', 'Corte de cabello tradicional con tijeras y maquina', 25000, 45, true, CURRENT_TIMESTAMP, 1, 'https://ejemplo.com/corte-clasico.jpg');

INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) 
VALUES ('Corte Moderno', 'Corte con tecnicas actuales y diseño', 30000, 60, true, CURRENT_TIMESTAMP, 1, 'https://ejemplo.com/corte-moderno.jpg');

INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) 
VALUES ('Arreglo de Barba Completo', 'Arreglo, perfilado y acabado profesional', 20000, 30, true, CURRENT_TIMESTAMP, 2, 'https://ejemplo.com/arreglo-barba.jpg');

INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) 
VALUES ('Diseño de Cejas', 'Perfilado y diseño de cejas', 15000, 20, true, CURRENT_TIMESTAMP, 3, 'https://ejemplo.com/cejas.jpg');

INSERT INTO servicios (nombre, descripcion, precio, duracionMinutos, estado, createAt, idCategoria, imagenUrl) 
VALUES ('Coloracion Cabello', 'Aplicacion de color profesional', 50000, 90, false, CURRENT_TIMESTAMP, 4, 'https://ejemplo.com/coloracion.jpg');