-- Création de la base de données
CREATE DATABASE IF NOT EXISTS catalogue_media;
USE catalogue_media;

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des médias
CREATE TABLE IF NOT EXISTS medias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    chemin VARCHAR(255) NOT NULL,
    type_media ENUM('image', 'video') NOT NULL,
    categorie_id INT,
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    taille INT COMMENT 'Taille du fichier en octets',
    dimensions VARCHAR(50) COMMENT 'Dimensions (pour les images) ou durée (pour les vidéos)',
    FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Table des tags
CREATE TABLE IF NOT EXISTS tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL UNIQUE
);

-- Table de liaison entre les médias et les tags
CREATE TABLE IF NOT EXISTS media_tags (
    media_id INT,
    tag_id INT,
    PRIMARY KEY (media_id, tag_id),
    FOREIGN KEY (media_id) REFERENCES medias(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- Insertion de quelques catégories par défaut
INSERT INTO categories (nom, description) VALUES 
('Général', 'Catégorie par défaut pour les médias non classés'),
('Vidéos', 'Toutes les vidéos du catalogue'),
('Images', 'Toutes les images du catalogue');
