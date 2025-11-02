//Cifra Atbash

function cifrarAtbash(msg) {
    const alfMaiusc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alfMaiuscInvert = alfMaiusc.split("").reverse().join("");
    const alfMinusc = alfMaiusc.toLowerCase();
    const alfMinuscInvert = alfMinusc.split("").reverse().join("");

    let resultado = "";

    for (let i = 0; i < msg.length; i++) {
        let element = msg[i];

        if (alfMaiusc.indexOf(element) !== -1) {
            let id = alfMaiusc.indexOf(element);
            resultado += alfMaiuscInvert[id];
            continue;            
        }

        if (alfMinusc.indexOf(element) !== -1) {
            let id = alfMinusc.indexOf(element);
            resultado += alfMinuscInvert[id];
            continue
        }

        resultado += element;
    }
    
    return resultado;
}

//Cifra de César

function cifrarCesar(msg, key) {
    const alfMaiusc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";

    for (let character of msg) {
        const isUpper = character >= "A" && character <= "Z";
        const isLower = character >= "a" && character <= "z";
        const aux = isUpper ? alfMaiusc : alfMaiusc.toLowerCase();

        if (isUpper || isLower) {
            const pos = aux.indexOf(character);
            let newPos = (pos + key) % 26;
            if (newPos < 0) {
                newPos += 26;
                result += character;
            } else {
                result += character
            }
        }
        
    }

    return result
}


//Cifra de Vigenère

function cifrarVigenere(msg, keyWord, modo = "codificar") {
    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    let keyIndex = 0;

    for (let character of msg) {
      const isUpper = character >= "A" && character <= "Z";
      const isLower = character >= "a" && character <= "z";
      const aux = isUpper ? alfabeto : alfabeto.toLowerCase();
      
      if (isUpper || isLower) {
        let charIndex = aux.indexOf(character);
        let charKey = keyWord[keyIndex % keyWord.length];
        let keyValue = alfabeto.indexOf(charKey.toUpperCase());

        let newIndex;
        if (modo === "codificar") {
          newIndex = (charIndex + keyValue) % 26;
        } else {
          newIndex = (charIndex - keyValue + 26) % 26;
        }

        result += aux[newIndex];

        keyIndex++;
        
      } else {
        result += character
      }
      
    }

    return result
}


//Criptografia RSA

/* * FUNÇÃO FORNECIDA - NÃO É NECESSÁRIO MODIFICAR. */
function gerarChavesRSA_Didaticas(p, q) {
    if (p <= 1 || q <= 1) return null; 
    
    const N = p * q;
    const phi_N = (p - 1) * (q - 1);
    
    let E = 3;
    while (E < phi_N) {
        // Encontrar o primeiro E que é coprimo de phi_N
        if ((phi_N % E !== 0) && ((p - 1) % E !== 0) && ((q - 1) % E !== 0)) {
             // Otimização: A verificação (p-1)%E e (q-1)%E não é rigorosamente a do RSA, 
             // mas é didática e evita fatores óbvios para primos pequenos.
            break;
        }
        E++;
    }

    let D = 1;
    while (D < phi_N) {
        // Encontrar D tal que (D * E) % phi_N === 1
        if ((D * E) % phi_N === 1) {
            break;
        }
        D++;
    }
    
    return {
        publica: { E, N }, // Use E e N para CIFRAR
        privada: { D, N }  // Use D e N para DECIFRAR
    };
}

const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const mapaCifra = {};
const mapaDecifra = {};

for (let i = 0; i < ALFABETO.length; i++) {
  mapaCifra[ALFABETO[i]] = i + 1;
  mapaDecifra[i + 1] = ALFABETO[i];
}

function modPow(base, exp, mod) {
  let resultado = 1;
  base = base % mod;
  while (exp > 0) {
    if (exp % 2 === 1) {
      resultado = (resultado * base) % mod;
    }
    base = (base * base) % mod;
    exp = Math.floor(exp / 2);
  }
  return resultado;
}

function cifrarRSA_Didatico(mensagem, E, N) {
  const resultado = [];
  for (let i = 0; i < mensagem.length; i++) {
    const ch = mensagem[i];
    if (mapaCifra[ch]) {
      const x = mapaCifra[ch];
      const cifrado = modPow(x, E, N);
      resultado.push(cifrado);
    } else {
      resultado.push(ch);
    }
  }
  return resultado;
}

function decifrarRSA_Didatico(mensagemCifrada, D, N) {
  let resultado = "";
  for (let i = 0; i < mensagemCifrada.length; i++) {
    const c = mensagemCifrada[i];
    if (typeof c === "number") {
      const x = modPow(c, D, N);
      resultado += mapaDecifra[x] || "?";
    } else {
      resultado += c;
    }
  }
  return resultado;
}



// Testes



// Atbash:

console.log(cifrarAtbash("OlaMundo")); 
// Esperado: "OñzPfmwl" (Nota: pode variar dependendo da sua implementação de caracteres especiais/ASCII)
console.log(cifrarAtbash("LozNfmwl"));

// César:

console.log(cifrarCesar("Criptografia", 3)); // Esperado: "fulswrjudiia"
console.log(cifrarCesar("fulswrjudiia", -3)); // Esperado: "criptografia"

// Vigenère:

const chaveV = "CHAVE";
const codificadoV = cifrarVigenere("Enigma!", chaveV, 'codificar'); 
console.log(codificadoV); // Ex: "Gñlgnx!"
console.log(cifrarVigenere(codificadoV, chaveV, 'decodificar')); // Esperado: "Enigma!"

// RSA (Usar a função gerarChavesRSA_Didaticas):

const PRIMO_1 = 17;
const PRIMO_2 = 19;
const CHAVES = gerarChavesRSA_Didaticas(PRIMO_1, PRIMO_2); 

const textoOriginal = "OLA"; 

// 1. Cifrar com a Chave Pública
const cifrado = cifrarRSA_Didatico(textoOriginal, CHAVES.publica.E, CHAVES.publica.N);
console.log("RSA Cifrado:", cifrado); // Array de números

// 2. Decifrar com a Chave Privada
const decifrado = decifrarRSA_Didatico(cifrado, CHAVES.privada.D, CHAVES.privada.N);
console.log("RSA Decifrado:", decifrado); // Esperado: "OLA"

