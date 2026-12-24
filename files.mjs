// app, login 폴더의 파일을 바꾼 뒤 실행합니다: npm run files
import fs from "node:fs";
import crypto from "node:crypto";
const list = ["app", "login"].flatMap(d => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => `${e.parentPath}/${e.name}`)).filter(f => f !== "app/files.json").sort();
fs.writeFileSync("app/files.json", JSON.stringify(Object.fromEntries(list.map(f => [f, crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex").slice(0, 20)])), null, 0).replaceAll(',"', ',\n"') + "\n");
console.log(`${list.length}개 파일`);
