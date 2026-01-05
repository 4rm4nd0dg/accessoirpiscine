<?php
require_once 'config.php';

// Récupérer les médias depuis la base de données
$query = "SELECT * FROM medias ORDER BY date_ajout DESC";
$stmt = $pdo->query($query);
$medias = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Galerie Médias - Accessoires Piscine</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        h1 {
            color: #2c3e50;
            text-align: center;
            margin-bottom: 30px;
        }
        .gallery {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
            padding: 20px 0;
        }
        .media-item {
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
        }
        .media-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .media-container {
            width: 100%;
            height: 200px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #000;
        }
        .media-container img, .media-container video {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
        .media-info {
            padding: 15px;
        }
        .media-title {
            font-weight: bold;
            margin: 0 0 5px 0;
            color: #2c3e50;
        }
        .media-meta {
            font-size: 0.8em;
            color: #7f8c8d;
            margin: 5px 0;
        }
        .media-type {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 0.7em;
            font-weight: bold;
            text-transform: uppercase;
            margin-right: 5px;
        }
        .type-image {
            background-color: #3498db;
            color: white;
        }
        .type-video {
            background-color: #e74c3c;
            color: white;
        }
        .stats {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        .stats p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Galerie Médias</h1>
        
        <?php
        // Afficher les statistiques
        $imageCount = 0;
        $videoCount = 0;
        $totalSize = 0;
        
        foreach ($medias as $media) {
            if ($media['type_media'] === 'image') {
                $imageCount++;
            } else {
                $videoCount++;
            }
            $totalSize += $media['taille'];
        }
        
        // Convertir la taille en format lisible
        function formatSizeUnits($bytes) {
            if ($bytes >= 1073741824) {
                return number_format($bytes / 1073741824, 2) . ' GB';
            } elseif ($bytes >= 1048576) {
                return number_format($bytes / 1048576, 2) . ' MB';
            } elseif ($bytes >= 1024) {
                return number_format($bytes / 1024, 2) . ' KB';
            } elseif ($bytes > 1) {
                return $bytes . ' octets';
            } elseif ($bytes == 1) {
                return '1 octet';
            } else {
                return '0 octet';
            }
        }
        ?>
        
        <div class="stats">
            <h3>Statistiques de la médiathèque</h3>
            <p>Total des médias : <?php echo count($medias); ?></p>
            <p>Images : <?php echo $imageCount; ?></p>
            <p>Vidéos : <?php echo $videoCount; ?></p>
            <p>Espace utilisé : <?php echo formatSizeUnits($totalSize); ?></p>
        </div>
        
        <div class="gallery">
            <?php foreach ($medias as $media): ?>
                <div class="media-item">
                    <div class="media-container">
                        <?php if ($media['type_media'] === 'image'): ?>
                            <img src="images/<?php echo htmlspecialchars($media['chemin']); ?>" alt="<?php echo htmlspecialchars($media['nom']); ?>">
                        <?php else: ?>
                            <video controls>
                                <source src="images/<?php echo htmlspecialchars($media['chemin']); ?>" type="video/mp4">
                                Votre navigateur ne supporte pas la lecture de vidéos.
                            </video>
                        <?php endif; ?>
                    </div>
                    <div class="media-info">
                        <h3 class="media-title"><?php echo htmlspecialchars($media['nom']); ?></h3>
                        <div class="media-meta">
                            <span class="media-type type-<?php echo $media['type_media']; ?>">
                                <?php echo $media['type_media'] === 'image' ? 'Image' : 'Vidéo'; ?>
                            </span>
                            <?php if ($media['dimensions']): ?>
                                <span>• <?php echo $media['dimensions']; ?></span>
                            <?php endif; ?>
                            <div><?php echo formatSizeUnits($media['taille']); ?></div>
                            <div>Ajouté le <?php echo date('d/m/Y', strtotime($media['date_ajout'])); ?></div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</body>
</html>
