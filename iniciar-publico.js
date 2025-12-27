// iniciar-publico.js
const { spawn } = require('child_process');
const localtunnel = require('localtunnel');

console.log('🌐 Configurando acceso desde CUALQUIER LUGAR...\n');
console.log('🚀 Iniciando servidor...\n');

// Iniciar el servidor Node.js
const servidor = spawn('node', ['server.js'], {
    stdio: 'inherit'
});

// Esperar 4 segundos para que el servidor inicie
setTimeout(async () => {
    console.log('\n🌍 Creando túnel público...');
    
    try {
        const tunnel = await localtunnel({ port: 3001 });
        
        console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('✅ ¡SERVIDOR ACCESIBLE DESDE CUALQUIER LUGAR!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n📱 Comparte esta URL pública:');
        console.log('   ' + tunnel.url);
        console.log('\n💡 Funciona desde cualquier WiFi o datos móviles');
        console.log('   (puede tardar unos segundos en cargar)');
        console.log('\n⏹️  Para detener: Ctrl + C\n');
        
        tunnel.on('close', () => {
            console.log('\n🔴 Túnel cerrado');
        });
        
    } catch (error) {
        console.error('\n❌ Error al crear túnel:', error.message);
        console.log('\n💡 El servidor local sigue funcionando en:');
        console.log('   https://192.168.1.138:3001 (solo en tu WiFi)');
    }
    
}, 4000);

// Manejar cierre
process.on('SIGINT', () => {
    console.log('\n\n⏹️  Deteniendo servidor...');
    servidor.kill();
    process.exit(0);
});

