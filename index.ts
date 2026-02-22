import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

const keypairBytes = new Uint8Array()
const keypair = Keypair.fromSecretKey(keypairBytes);

const secretKeyBytes = keypair.secretKey; 

const base58PrivateKey = bs58.encode(secretKeyBytes);
const publicKeyBs58 = keypair.publicKey.toBase58();

console.log("Public Key (base58):", publicKeyBs58);
console.log(`Private key (base58): ${base58PrivateKey}`);

