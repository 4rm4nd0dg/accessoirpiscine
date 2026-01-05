<?php
// Inclure le fichier de configuration
require_once 'config.php';

// Fonction pour obtenir l'extension d'un fichier
function getFileExtension($filename) {
    return strtolower(pathinfo($filename, PATHINFO_EXTENSION));
}

// Fonction pour déterminer le type de média
function getMediaType($filename) {
    $extension = getFileExtension($filename);
    $imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    $videoExtensions = ['mp4', 'webm', 'ogg'];
    
    if (in_array($extension, $imageExtensions)) {
        return 'image';
    } elseif (in_array($extension, $videoExtensions)) {
        return 'video';
    }
    return null;
}

// Fonction pour obtenir les dimensions d'une image
function getImageDimensions($filepath) {
    $dimensions = getimagesize($filepath);
    if ($dimensions) {
        return $dimensions[0] . 'x' . $dimensions[1];
    }
    return null;
}

// Fonction pour nettoyer le nom du fichier
function cleanFilename($filename) {
    // Supprimer l'extension
    $name = pathinfo($filename, PATHINFO_FILENAME);
    // Remplacer les tirets et underscores par des espaces
    $name = str_replace(['-', '_'], ' ', $name);
    // Mettre en majuscule la première lettre de chaque mot
    return ucwords($name);
}

try {
    // Dossier contenant les médias
    $mediaDir = __DIR__ . '/images/';
    $files = scandir($mediaDir);
    
    // Catégorie par défaut
    $defaultCategoryId = 1; // ID de la catégorie "Général"
    
    // Compteurs pour les statistiques
    $imported = 0;
    $skipped = 0;
    $errors = [];
    
    // Parcourir tous les fichiers du dossier
    foreach ($files as $file) {
        // Ignorer les fichiers . et ..
        if ($file === '.' || $file === '..') {
            continue;
        }
        
        $filepath = $mediaDir . $file;
        
        // Vérifier si le fichier est un fichier régulier
        if (!is_file($filepath)) {
            $skipped++;
            $errors[] = "$file n'est pas un fichier valide";
            continue;
        }
        
        // Déterminer le type de média
        $mediaType = getMediaType($file);
        if (!$mediaType) {
            $skipped++;
            $errors[] = "Type de fichier non pris en charge : $file";
            continue;
        }
        
        // Vérifier si le média existe déjà dans la base de données
        $stmt = $pdo->prepare("SELECT id FROM medias WHERE chemin = ?");
        $stmt->execute([$file]);
        
        if ($stmt->rowCount() > 0) {
            $skipped++;
            continue; // Le média existe déjà, on passe au suivant
        }
        
        // Préparer les données pour l'insertion
        $name = cleanFilename($file);
        $size = filesize($filepath);
        $dimensions = null;
        
        if ($mediaType === 'image') {
            $dimensions = getImageDimensions($filepath);
        }
        
        // Insérer le média dans la base de données
        $stmt = $pdo->prepare("
            INSERT INTO medias (nom, chemin, type_media, categorie_id, taille, dimensions, description)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        
        $description = "Média importé automatiquement le " . date('Y-m-d H:i:s');
        $categoryId = ($mediaType === 'image') ? 3 : 2; // 3 pour Images, 2 pour Vidéos
        
        $stmt->execute([
            $name,
            $file,
            $mediaType,
            $categoryId,
            $size,
            $dimensions,
            $description
        ]);
        
        $imported++;
    }
    
    // Afficher le rapport d'importation
    echo "<h2>Rapport d'importation</h2>";
    echo "<p>Médias importés avec succès : $imported</p>";
    echo "<p>Médias ignorés : $skipped</p>";
    
    if (!empty($errors)) {
        echo "<h3>Erreurs rencontrées :</h3>";
        echo "<ul>";
        foreach ($errors as $error) {
            echo "<li>$error</li>";
        }
        echo "</ul>";
    }
    
} catch (PDOException $e) {
    die("Erreur lors de l'importation des médias : " . $e->getMessage());
}
?>
