export function logInfo(message) {
    console.log(`[INFO] ${new Date().toLocaleTimeString()} - ${message}`);
}

export function logError(message) {
    console.error(`[ERROR] ${new Date().toLocaleTimeString()} - ${message}`);
}

export function logStep(message) {
    console.log(`[STEP] ${message}`);
}