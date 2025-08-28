import { redisClient } from './redis.connector';

/**
 * Set a value in Redis.
 * @param key The key name.
 * @param value The value (will be stored as a string).
 * @param ttl Optional time-to-live in seconds.
 */
export const redisSet = async (key: string, value: any, ttl?: number): Promise<void> => {
    try {
        const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
        if (ttl) {
            await redisClient.set(key, stringValue, { EX: ttl });
        } else {
            await redisClient.set(key, stringValue);
        }
    } catch (error) {
        console.error(`Error setting Redis key "${key}":`, error);
    }
};

/**
 * Get a value from Redis.
 * @param key The key name.
 * @returns The parsed value or null if not found.
 */
export const redisGet = async <T>(key: string): Promise<string | null> => {
    try {
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error(`Error getting Redis key "${key}":`, error);
        return null;
    }
};

/**
 * Delete a key from Redis.
 * @param key The key name.
 * @returns Number of keys removed.
 */
export const redisDel = async (key: string): Promise<number> => {
    try {
        return await redisClient.del(key);
    } catch (error) {
        console.error(`Error deleting Redis key "${key}":`, error);
        return 0;
    }
};

/**
 * Check if a key exists in Redis.
 * @param key The key name.
 * @returns true if exists, false otherwise.
 */
export const redisExists = async (key: string): Promise<boolean> => {
    try {
        const exists = await redisClient.exists(key);
        return exists === 1;
    } catch (error) {
        console.error(`Error checking existence of Redis key "${key}":`, error);
        return false;
    }
};

/**
 * Increment a numeric key by a given amount.
 * @param key The key name.
 * @param amount Amount to increment by (default 1).
 */
export const redisIncrement = async (key: string, amount: number = 1): Promise<number> => {
    try {
        return await redisClient.incrBy(key, amount);
    } catch (error) {
        console.error(`Error incrementing Redis key "${key}":`, error);
        return 0;
    }
};
