import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/products';
const folders = fs.readdirSync(dir);

for (const folder of folders) {
  const file = path.join(dir, folder, 'index.md');
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, 'utf8');

  const stringKeys = ['name', 'shortDescription', 'imageAlt', 'weight', 'category'];

  text = text.split('\n').map(line => {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) return line;
    const key = m[1];
    if (!stringKeys.includes(key)) return line;

    let val = m[2].trim();
    // Quitar comillas externas
    val = val.replace(/^"+|"+$/g, '').replace(/^'+|'+$/g, '');
    // Cambiar 1", 2", 4", 1.5" por "pulg"
    val = val.replace(/(\d+(?:\.\d+)?)\s*"/g, '$1 pulg');
    // Quitar cualquier comilla doble restante
    val = val.replace(/"/g, '');
    // Escapar comillas simples para YAML
    val = val.replace(/'/g, "''");

    return `${key}: '${val}'`;
  }).join('\n');

  fs.writeFileSync(file, text, 'utf8');
}
console.log('✅ Todos los productos corregidos (pulgadas -> pulg y YAML válido).');
