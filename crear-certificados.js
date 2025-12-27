// crear-certificados.js
const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔐 Creando certificados SSL...\n');

try {
    // Intentar usar OpenSSL si está disponible
    try {
        execSync('openssl version', { stdio: 'ignore' });
        
        // Si OpenSSL está disponible, crear certificados
        execSync(
            'openssl req -nodes -new -x509 -keyout server.key -out server.cert -days 365 -subj "/C=ES/ST=Madrid/L=Madrid/O=Local/OU=Dev/CN=localhost"',
            { stdio: 'inherit' }
        );
        
        console.log('✅ Certificados SSL creados exitosamente con OpenSSL!');
        console.log('\n🚀 Ahora ejecuta: npm start');
        return;
    } catch (e) {
        console.log('⚠️  OpenSSL no está disponible. Usando certificados autofirmados básicos...\n');
    }
    
    // Crear certificados usando el módulo crypto de Node.js
    const { generateKeyPairSync } = require('crypto');
    const forge = require('node-forge');
    
    // Generar par de claves RSA
    const keys = generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    });
    
    // Crear certificado usando node-forge
    const pki = forge.pki;
    const cert = pki.createCertificate();
    
    cert.publicKey = pki.publicKeyFromPem(keys.publicKey);
    cert.serialNumber = '01';
    cert.validity.notBefore = new Date();
    cert.validity.notAfter = new Date();
    cert.validity.notAfter.setFullYear(cert.validity.notBefore.getFullYear() + 1);
    
    const attrs = [{
        name: 'commonName',
        value: 'localhost'
    }, {
        name: 'countryName',
        value: 'ES'
    }, {
        shortName: 'ST',
        value: 'Madrid'
    }, {
        name: 'localityName',
        value: 'Madrid'
    }, {
        name: 'organizationName',
        value: 'Local Dev'
    }, {
        shortName: 'OU',
        value: 'Development'
    }];
    
    cert.setSubject(attrs);
    cert.setIssuer(attrs);
    cert.sign(pki.privateKeyFromPem(keys.privateKey));
    
    // Guardar archivos
    fs.writeFileSync('server.key', keys.privateKey);
    fs.writeFileSync('server.cert', pki.certificateToPem(cert));
    
    console.log('✅ Certificados SSL creados exitosamente!');
    console.log('\n🚀 Ahora ejecuta: npm start');
    
} catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n💡 Instalando dependencia necesaria...');
    try {
        execSync('npm install node-forge', { stdio: 'inherit' });
        console.log('\n✅ Dependencia instalada. Ejecuta este script nuevamente: node crear-certificados.js');
    } catch (installError) {
        console.error('❌ Error al instalar dependencia:', installError.message);
    }
}