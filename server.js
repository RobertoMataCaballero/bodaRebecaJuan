const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const os = require('os');
const https = require('https');
const http = require('http');

const app = express();
const HTTP_PORT = 3000;
const HTTPS_PORT = 3001;

// Crear carpeta para guardar fotos si no existe
const PHOTOS_DIR = path.join(__dirname, 'fotos_subidas');
if (!fs.existsSync(PHOTOS_DIR)) {
    fs.mkdirSync(PHOTOS_DIR);
}

// Configurar multer para guardar las imágenes y videos
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, PHOTOS_DIR);
    },
    filename: function (req, file, cb) {
        const timestamp = new Date().toISOString().replace(/:/g, '-');
        const ext = file.originalname.endsWith('.webm') ? '.webm' : '.jpg';
        const type = ext === '.webm' ? 'video' : 'foto';
        const uniqueName = `${type}_${timestamp}_${Math.random().toString(36).substr(2, 9)}${ext}`;
        cb(null, uniqueName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 100 * 1024 * 1024 } // 100MB máximo
});

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static('public'));

// Servir las fotos guardadas
app.use('/fotos', express.static(PHOTOS_DIR));

// Endpoint para subir fotos y videos
app.post('/upload', upload.single('media'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No se recibió ningún archivo' });
    }
    
    const tipo = req.file.filename.startsWith('video') ? 'Video' : 'Foto';
    console.log(`✅ ${tipo} guardad${tipo === 'Video' ? 'o' : 'a'}: ${req.file.filename}`);
    res.json({ 
        success: true, 
        message: `¡${tipo} subid${tipo === 'Video' ? 'o' : 'a'} correctamente!`,
        filename: req.file.filename 
    });
});

// Galería: ver todas las fotos y videos
app.get('/galeria', (req, res) => {
    const archivos = fs.readdirSync(PHOTOS_DIR)
        .filter(file => file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png') || file.endsWith('.webm'))
        .map(file => ({
            nombre: file,
            url: `/fotos/${file}`,
            fecha: fs.statSync(path.join(PHOTOS_DIR, file)).mtime,
            tipo: file.endsWith('.webm') ? 'video' : 'foto'
        }))
        .sort((a, b) => b.fecha - a.fecha);
    
    res.json({ archivos, total: archivos.length });
});

// Obtener IP local
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (let interfaceName in interfaces) {
        for (let iface of interfaces[interfaceName]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

// Certificado autofirmado simple para HTTPS
const httpsOptions = {
    key: fs.readFileSync(path.join(__dirname, 'server.key'), 'utf8').toString(),
    cert: fs.readFileSync(path.join(__dirname, 'server.cert'), 'utf8').toString()
};

// Iniciar servidor HTTP
http.createServer(app).listen(HTTP_PORT, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log('\n🚀 ¡SERVIDORES INICIADOS!');
    console.log('=====================================');
    console.log('📱 Para ORDENADORES (Windows/Mac/Linux):');
    console.log(`   http://${localIP}:${HTTP_PORT}`);
    console.log('');
    console.log('📱 Para iPHONE/iPAD (Safari):');
    console.log(`   https://${localIP}:${HTTPS_PORT}`);
    console.log('   ⚠️  Ignora el aviso de seguridad y acepta');
    console.log('=====================================');
    console.log(`📁 Las fotos se guardarán en: ${PHOTOS_DIR}`);
    console.log('\n⏹️  Para detener: Ctrl + C\n');
});

// Iniciar servidor HTTPS
https.createServer(httpsOptions, app).listen(HTTPS_PORT, '0.0.0.0', () => {
    console.log(`✅ Servidor HTTPS listo en puerto ${HTTPS_PORT}`);
});