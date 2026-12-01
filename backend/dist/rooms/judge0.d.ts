import { SupportedLanguage, RunCodeResponse, LANGUAGE_IDS, STARTER_CODE } from "./types.js";
export { LANGUAGE_IDS, STARTER_CODE };
export declare function testRunnerConnection(targetUrl: string, apiKey?: string): Promise<{
    ok: boolean;
    version?: string;
    message: string;
}>;
export declare function executeCode(sourceCode: string, language: SupportedLanguage, stdin?: string, customRunnerUrl?: string, customApiKey?: string): Promise<RunCodeResponse>;
