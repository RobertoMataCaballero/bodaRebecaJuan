// iniciar-publico-simple.js
const { spawn } = require('child_process');

console.log('🌐 Configurando acceso público...\n');
console.log('🚀 Iniciando servidor...\n');

// Iniciar el servidor Node.js
const servidor = spawn('node', ['server.js'], {
    stdio: 'inherit'
});

// Esperar 3 segundos para que el servidor inicie
setTimeout(() => {
    console.log('\n🌍 Creando túnel público con ngrok...\n');
    
    // Iniciar ngrok usando npx
    const ngrok = spawn('npx', ['ngrok', 'http', '3000'], {
        stdio: 'pipe',
        shell: true
    });
    
    let urlEncontrada = false;
    
    ngrok.stdout.on('data', (data) => {
        const output = data.toString();
        // Buscar la URL en la salida
        const match = output.match(/https:\/\/[a-z0-9-]+\.ngrok-free\.app/);
        if (match && !urlEncontrada) {
            urlEncontrada = true;
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('✅ ¡SERVIDOR ACCESIBLE DESDE CUALQUIER LUGAR!');
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('\n📱 Comparte esta URL pública:');
            console.log('   ' + match[0]);
            console.log('\n💡 Funciona desde cualquier WiFi o datos móviles');
            console.log('💡 SIN páginas de confirmación - Acceso DIRECTO');
            console.log('\n⏹️  Para detener: Ctrl + C\n');
        }
    });
    
    ngrok.stderr.on('data', (data) => {
        const output = data.toString();
        // También buscar en stderr donde ngrok suele escribir
        const match = output.match(/https:\/\/[a-z0-9-]+\.ngrok-free\.app/);
        if (match && !urlEncontrada) {
            urlEncontrada = true;
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('✅ ¡SERVIDOR ACCESIBLE DESDE CUALQUIER LUGAR!');
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('\n📱 Comparte esta URL pública:');
            console.log('   ' + match[0]);
            console.log('\n💡 Funciona desde cualquier WiFi o datos móviles');
            console.log('💡 SIN páginas de confirmación - Acceso DIRECTO');
            console.log('\n⏹️  Para detener: Ctrl + C\n');
        }
    });
    
    // Manejar cierre
    process.on('SIGINT', () => {
        console.log('\n\n⏹️  Deteniendo servidor...');
        servidor.kill();
        ngrok.kill();
        process.exit(0);
    });
    
}, 3000);
