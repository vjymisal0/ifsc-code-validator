# Changelog

## 1.1.0

- Stricter: `RBLN`, `EQTX`, `NSDL` and `MUCB` are no longer known bank codes, so `isValidIFSC` refuses them by default. The source below has no such codes. It lists those banks as `RATN` (RBL Bank), `ESFB` (Equitas Small Finance Bank), `NSPB` (NSDL Payments Bank) and `BOTM` (MUFG Bank), which are now known.
- Fixed five wrong bank names. `UCBA` is UCO Bank, `SRCB` is Saraswat Co-operative Bank, `MSNU` is Mehsana Urban Co-operative Bank, `SBLS` is Samarth Sahakari Bank and `USFB` is Ujjivan Small Finance Bank.
- Added 176 bank codes that `isValidIFSC` refused by default, such as `ESMF`, `UJVN`, `UNBA` and `SURY`. There are now 246.
- Bank codes and names come from release v2.0.62 (1 September 2026) of [razorpay/ifsc](https://github.com/razorpay/ifsc), read on 30 December 2026. Its public domain data is built from the RBI's NEFT and RTGS lists. It has no bank name for 18 codes, which the README lists. They are still refused by default.
- Fixed `isValidIFSC(code, null)` throwing a `TypeError`. It now uses the default options.
- Renamed the options type to `IFSCValidationOptions`. The old name, `IFSCDownloadOptions`, still works.
- The README no longer says that codes are checked against an RBI registry, and explains that `valid` from `parseIFSC` is about the format only.

## 1.0.5

- LICENSE and README follow the package standard.
- CI tests Node 18, 20, 22 and 24.

## 1.0.4

- Set the npm `author` field to Vijay Misal (https://github.com/vjymisal0).

## 1.0.1

- Fixed `require()` failing with `ERR_PACKAGE_PATH_NOT_EXPORTED`: the exports map only had an `import` condition. It now uses `default`, so CommonJS callers on Node 20.19+ / 22.12+ can `require()` the package. ESM imports are unchanged.
- Exposed `./package.json` in the exports map.

## 1.0.0

- Initial release.
