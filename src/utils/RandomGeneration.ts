//import { RandomGeneration } from "./RandomGeneration";
 
export class RandomGeneration {
 
    private static readonly UPPER: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static readonly LOWER: string  = "abcdefghijklmnopqrstuvwxyz";
    private static readonly DIGITS: string  = "0123456789";
    private static readonly SPECIAL: string  = "!@#$%^&*()-_=+[]{}<>?";
    private static readonly ALL: string  =
        RandomGeneration.UPPER +
        RandomGeneration.LOWER +
        RandomGeneration.DIGITS;
 
    // Generate Password
    static generatePassword(length: number): string {
 
        if (length < 8) {
            throw new Error("Password length must be at least 8");
        }
 
        const password: string[] = [];
 
        // Ensure at least one character from each category
        password.push(this.randomChar(this.UPPER));
        password.push(this.randomChar(this.LOWER));
        password.push(this.randomChar(this.DIGITS));
        password.push(this.randomChar(this.SPECIAL));
 
        // Fill remaining characters
        for (let i = password.length; i < length; i++) {
            password.push(this.randomChar(this.ALL));
        }
 
        // Shuffle password characters
        for (let i = password.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [password[i], password[j]] = [password[j], password[i]];
        }
 
        return password.join("");
    }
 
    // Generate AlphaNumeric
    static generateAlphaNumeric(length: number): string {
 
        const chars = this.LOWER + this.DIGITS;
 
        let result = "";
 
        for (let i = 0; i < length; i++) {
            result += this.randomChar(chars);
        }
 
        return result;
    }
 
    // Generate String
    static generateString(length: number): string {
 
        const chars = this.LOWER;
 
        let result = "";
 
        for (let i = 0; i < length; i++) {
            result += this.randomChar(chars);
        }
 
        return result;
    }
 
    // Generate Numeric
    static generateNumeric(length: number): number {
 
        const chars = this.DIGITS;
 
        let result = "";
 
        for (let i = 0; i < length; i++) {
            result += this.randomChar(chars);
        }
 
        return Number(result);
    }
 
    // Get Current Date
    static getCurrentDate(): string {
 
        const today = new Date();
 
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        //return `${year}-${month}-${day}`;
        return `${month}/${day}/${year}`;
    }
 
    // Generate Random Character
    private static randomChar(chars: string): string {
 
        return chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }
}