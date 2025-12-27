# 📸 Servidor de Fotos

Servidor para capturar fotos desde cualquier dispositivo.

## 🚀 Uso Rápido

### 🏠 Solo en tu WiFi
```bash
npm start
```
Abre: https://192.168.1.138:3001

---

### 🌍 Desde Cualquier Lugar

**Opción 1: Simple (URL aleatoria)**

Terminal 1: `npm start`  
Terminal 2: `npx ngrok http 3000`

URL: `https://abc-xyz-random.ngrok-free.dev`

---

**Opción 2: URL Personalizada (recomendado para bodas)**

1. Ve a: https://dash.cloudflare.com/
2. Crea cuenta gratis
3. Ve a Zero Trust > Access > Tunnels > Create a tunnel
4. Nombra tu túnel: `bodarebecayjuan`
5. Copia el token que te dan
6. Ejecuta:

Terminal 1: `npm start`  
Terminal 2: `cloudflared tunnel --url http://localhost:3000`

Te dará una URL como: `https://bodarebecayjuan.trycloudflare.com`

✅ **SIN páginas de confirmación**  
✅ **URL personalizada**  
✅ **Gratis para siempre**

---

## 📁 Las fotos se guardan en

```
servidor-fotos/fotos_subidas/
```

---

## ⏹️ Detener el servidor

Presiona `Ctrl + C` en la terminal.
