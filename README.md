# ifsc-code-validator

> Fast, zero-dependency validator, parser, and bank lookup for Indian IFSC (Indian Financial System Code) numbers in Node.js, browsers, and edge workers.

[![npm version](https://img.shields.io/npm/v/ifsc-code-validator.svg)](https://www.npmjs.com/package/ifsc-code-validator)
[![npm downloads](https://img.shields.io/npm/dm/ifsc-code-validator.svg)](https://www.npmjs.com/package/ifsc-code-validator)
[![CI](https://github.com/vjymisal0/ifsc-code-validator/actions/workflows/ci.yml/badge.svg)](https://github.com/vjymisal0/ifsc-code-validator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Features

- ⚡ **Zero dependencies**: Weighs under 5 KB gzipped.
- 🏛️ **Bank Code Lookup**: Names 246 bank codes, from public sector banks to co-operative and rural banks. See [Bank data](#bank-data) for the source and gaps.
- 🔍 **Strict & Lenient Modes**: Validate format alone, or also check that the bank code is in the package's list.
- 📦 **Isomorphic**: Works seamlessly in Node.js, Bun, Cloudflare Workers, Next.js, and browser environments.
- 📝 **Full TypeScript Support**: Shipped with complete type declarations.

## Installation

```bash
npm install ifsc-code-validator
# or
yarn add ifsc-code-validator
# or
pnpm add ifsc-code-validator
```

## Quick Start

### 1. Validate IFSC Code

```javascript
import { isValidIFSC } from 'ifsc-code-validator';

// Strict validation (format + checks that the bank code is in the package's list)
isValidIFSC('SBIN0000001'); // true
isValidIFSC('HDFC0000001'); // true
isValidIFSC('INVALID123');  // false
isValidIFSC('ZZZZ0000001'); // false (Format valid, but unknown bank code)

// Lenient validation (checks 11-char IFSC format only: ^[A-Z]{4}0[A-Z0-9]{6}$)
isValidIFSC('ZZZZ0000001', { strict: false }); // true
```

### 2. Parse Details

```javascript
import { parseIFSC } from 'ifsc-code-validator';

const info = parseIFSC('HDFC0000001');
console.log(info);
/* Output:
{
  valid: true,
  ifsc: 'HDFC0000001',
  bankCode: 'HDFC',
  bankName: 'HDFC Bank',
  branchCode: '000001',
  isKnownBank: true
}
*/
```

`valid` is about the format only, so it is `true` for a bank code the package does not know. Check `isKnownBank` as well if you need the bank.

### 3. Get Bank Name from Prefix or IFSC

```javascript
import { getBankName } from 'ifsc-code-validator';

getBankName('SBIN');        // 'State Bank of India'
getBankName('ICIC0000104'); // 'ICICI Bank'
getBankName('UNKNOWN');     // null
```

## IFSC Format Specification

According to the Reserve Bank of India (RBI):
1. **Length**: Exactly 11 alphanumeric characters.
2. **First 4 characters**: Alphabetic bank identifier (e.g. `SBIN`, `HDFC`).
3. **5th character**: Always `0` (reserved for future use).
4. **Last 6 characters**: Alphanumeric branch code.

The package checks how a code is written. It cannot tell whether a branch exists.

## Bank data

The bank codes come from release v2.0.62 (1 September 2026) of [razorpay/ifsc](https://github.com/razorpay/ifsc), read on 30 December 2026. Its data is in the public domain and is built from the RBI's NEFT and RTGS lists. This package is not affiliated with the RBI, Razorpay or any bank.

The list has every code with a branch and a bank name in that release, plus `ESAF`, `PMCB`, `SBLS` and `USFB`, which it names but lists no branch for. It has branches but no bank name for 18 other codes, so strict mode refuses them: `AANB`, `ADBK`, `BCHN`, `CCIL`, `GABK`, `GSSB`, `HITP`, `INPA`, `KNBL`, `LUCB`, `NDVS`, `NHBA`, `PHNP`, `PPNT`, `TNGB`, `UCLB`, `VSBA` and `VTBJ`. Use `{ strict: false }` if you must accept every correctly written code.

## License

MIT

## Support

[Sponsor this project on GitHub](https://github.com/sponsors/vjymisal0) or [buy me a coffee](https://buymeacoffee.com/vjymisal0).
