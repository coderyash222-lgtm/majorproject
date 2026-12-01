import { LANGUAGE_IDS, STARTER_CODE, } from "./types.js";
// Judge0 language IDs
export { LANGUAGE_IDS, STARTER_CODE };
export async function testRunnerConnection(targetUrl, apiKey) {
    try {
        let cleanUrl = targetUrl.trim();
        if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
            cleanUrl = `http://${cleanUrl}`;
        }
        cleanUrl = cleanUrl.replace(/\/$/, "");
        const headers = {};
        if (apiKey?.trim()) {
            headers["x-rapidapi-key"] = apiKey.trim();
            headers["X-Auth-Token"] = apiKey.trim();
        }
        const testEndpoint = `${cleanUrl}/about`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        const res = await fetch(testEndpoint, { headers, signal: controller.signal });
        clearTimeout(timeout);
        if (res.ok) {
            const data = (await res.json());
            return {
                ok: true,
                version: data.version || "Connected",
                message: `Successfully connected to Judge0 ${data.version ? `(v${data.version})` : ""} on your VM!`,
            };
        }
        // Try fallback check to /languages
        const langRes = await fetch(`${cleanUrl}/languages`, { headers });
        if (langRes.ok) {
            return {
                ok: true,
                version: "Detected",
                message: "Successfully connected to Judge0 execution engine on your VM!",
            };
        }
        return {
            ok: false,
            message: `VM responded with HTTP ${res.status}. Ensure Judge0 server is running on port 2358.`,
        };
    }
    catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return {
            ok: false,
            message: `Failed to reach VM endpoint: ${errorMsg}. Check that your VM's firewall permits inbound traffic on port 2358.`,
        };
    }
}
export async function executeCode(sourceCode, language, stdin, customRunnerUrl, customApiKey) {
    if (!sourceCode || sourceCode.trim() === "") {
        return {
            success: false,
            status: { id: 0, description: "Empty Code" },
            error: "Cannot execute empty source code. Please write some code first.",
        };
    }
    if (sourceCode.length > 64 * 1024) {
        return {
            success: false,
            status: { id: 0, description: "Payload Too Large" },
            error: "Source code exceeds maximum limit of 64KB.",
        };
    }
    const languageId = LANGUAGE_IDS[language] || 102;
    const isCustomVm = Boolean(customRunnerUrl?.trim());
    let baseUrl = customRunnerUrl?.trim() || process.env.JUDGE0_API_URL?.trim();
    const apiKey = customApiKey?.trim() || process.env.JUDGE0_API_KEY?.trim() || "";
    const apiHost = process.env.JUDGE0_API_HOST?.trim() || (apiKey && !isCustomVm
        ? "judge0-ce.p.rapidapi.com"
        : "");
    if (!baseUrl) {
        baseUrl = apiKey ? "https://judge0-ce.p.rapidapi.com" : "https://ce.judge0.com";
    }
    if (!baseUrl.startsWith("http://") && !baseUrl.startsWith("https://")) {
        baseUrl = `http://${baseUrl}`;
    }
    baseUrl = baseUrl.replace(/\/$/, "");
    const runnerInfo = {
        name: isCustomVm
            ? "Custom VM (Self-Hosted Judge0)"
            : baseUrl.includes("rapidapi")
                ? "RapidAPI Judge0"
                : "Public Judge0 CE",
        url: baseUrl,
        isCustomVm,
    };
    const headers = { "Content-Type": "application/json" };
    if (apiKey) {
        headers["x-rapidapi-key"] = apiKey;
        headers["X-Auth-Token"] = apiKey;
        if (apiHost) {
            headers["x-rapidapi-host"] = apiHost;
        }
    }
    try {
        const submitUrl = `${baseUrl}/submissions?base64_encoded=false`;
        const submissionBody = {
            source_code: sourceCode,
            language_id: languageId,
            stdin: stdin || "",
        };
        const submitRes = await fetch(submitUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(submissionBody),
        });
        if (!submitRes.ok) {
            const errText = await submitRes.text();
            let parsedMsg = errText;
            try {
                const jsonErr = JSON.parse(errText);
                parsedMsg = jsonErr.message || jsonErr.error || errText;
            }
            catch {
                // use raw text
            }
            return {
                success: false,
                status: { id: submitRes.status, description: `Judge0 HTTP Error ${submitRes.status}` },
                error: `Submission failed: ${parsedMsg}`,
                details: isCustomVm
                    ? "Check that Judge0 server and workers are running on your VM."
                    : apiKey
                        ? "Check your Judge0 / RapidAPI credentials."
                        : "The public Judge0 CE server is busy or rate limited. Connect your own VM in Runner Settings for instant execution.",
                runnerInfo,
            };
        }
        const submitData = (await submitRes.json());
        const token = submitData.token;
        if (!token) {
            return {
                success: false,
                status: { id: 0, description: "No Token" },
                error: "Judge0 did not return a submission token.",
                runnerInfo,
            };
        }
        const maxAttempts = isCustomVm ? 25 : 50;
        const intervalMs = isCustomVm ? 400 : 800;
        const pollUrl = `${baseUrl}/submissions/${token}?base64_encoded=false`;
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, intervalMs));
            const pollRes = await fetch(pollUrl, { headers });
            if (!pollRes.ok) {
                continue;
            }
            const pollData = (await pollRes.json());
            const statusId = pollData.status?.id || 1;
            if (statusId > 2) {
                const isAccepted = statusId === 3;
                return {
                    success: isAccepted,
                    stdout: pollData.stdout || null,
                    stderr: pollData.stderr || null,
                    compile_output: pollData.compile_output || null,
                    message: pollData.message || null,
                    time: pollData.time || null,
                    memory: pollData.memory || null,
                    status: {
                        id: statusId,
                        description: pollData.status?.description || "Executed",
                    },
                    runnerInfo,
                };
            }
        }
        return {
            success: false,
            status: { id: 1, description: "Queued (Timeout)" },
            error: isCustomVm
                ? "Execution timed out on your VM. Check that Judge0 worker docker container is active."
                : "Execution timed out in the public Judge0 queue.",
            details: isCustomVm
                ? "Ensure `docker-compose up -d server workers` are healthy on your VM."
                : "The public Judge0 server (ce.judge0.com) has a congested queue. Connect your own VM via Runner Settings for zero-wait execution.",
            runnerInfo,
        };
    }
    catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return {
            success: false,
            status: { id: -1, description: "Network/Service Error" },
            error: `Failed to communicate with Judge0 at ${baseUrl}: ${errorMsg}`,
            details: isCustomVm
                ? "Ensure your VM is online and port 2358 is open in your cloud firewall/security group."
                : "Check your internet connection or configure a custom VM runner.",
            runnerInfo,
        };
    }
}
//# sourceMappingURL=judge0.js.map