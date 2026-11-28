export const ALLOWED_IMAGE_MIME_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "image/svg+xml",
    "image/gif",
];

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export interface StorageConfigStatus {
    configured: boolean;
    provider: "database";
    missingEnvVars: string[];
}

export function getStorageConfigStatus(): StorageConfigStatus {
    return {
        configured: true,
        provider: "database",
        missingEnvVars: [],
    };
}
