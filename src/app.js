// src/app.js
const { iniciarCLI } = require('./modules/cli-tool');
const { registrarAccesos } = require('./modules/registro-sistema');
const { mostrarInformacionSistema } = require('./modules/system-monitor');

console.log("=== Bienvenido a System Analitics ===");
console.log("1. Registrar Accesos");
console.log("2. Mostrar Información del Sistema");
console.log("3. Iniciar CLI");
console.log("4. Salir");

process.stdin.setEncoding('utf-8');
process.stdout.write('Selecciona una opción: ');

process.stdin.on('data', (data) => {
    const opcion = data.trim();
    switch (opcion) {
        case '1':
            registrarAccesos();
            break;
        case '2':
            mostrarInformacionSistema();
            break;
        case '3':
            iniciarCLI();
            break;
        case '4':
            console.log("Saliendo...");
            process.exit(0);
        default:
            console.log("Opción no válida");
    }
    process.stdout.write('Selecciona una opción: ');
});
