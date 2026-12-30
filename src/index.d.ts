export interface IFSCParseResult {
  valid: boolean;
  ifsc: string;
  bankCode: string | null;
  bankName: string | null;
  branchCode: string | null;
  isKnownBank: boolean;
  reason?: string;
}

export interface IFSCValidationOptions {
  /** Also check that the bank code is in BANK_CODES. Default: true. */
  strict?: boolean;
}

/** @deprecated Use IFSCValidationOptions. */
export interface IFSCDownloadOptions extends IFSCValidationOptions {}

export declare const BANK_CODES: Record<string, string>;

export declare function normalizeIFSC(ifsc: string): string;

export declare function isValidIFSC(ifsc: string, options?: IFSCValidationOptions | null): boolean;

export declare function parseIFSC(ifsc: string): IFSCParseResult;

export declare function getBankName(ifscOrPrefix: string): string | null;

export default isValidIFSC;
