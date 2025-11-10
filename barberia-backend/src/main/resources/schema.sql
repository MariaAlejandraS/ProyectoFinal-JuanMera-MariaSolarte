CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombreCategoria VARCHAR(255) NOT NULL
);

CREATE TABLE servicios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion VARCHAR(500),
    precio DECIMAL(10,2) NOT NULL,
    duracionMinutos INT,
    estado BOOLEAN DEFAULT true,
    createAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    idCategoria INT,
    imagenUrl VARCHAR(500),
    FOREIGN KEY (idCategoria) REFERENCES categorias(id)
);