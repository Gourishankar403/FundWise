/**
 * Offline Mutation Queue — Persists pending writes across app restarts.
 *
 * When the device is offline, mutations are queued in AsyncStorage.
 * When connectivity returns, the queue is processed in FIFO order.
 *
 * Usage:
 *   // Queue a mutation
 *   await offlineQueue.enqueue('updateXP', { userId: '123', xp: 50 });
 *
 *   // Process the queue (call on reconnect)
 *   await offlineQueue.process(mutationHandlers);
 *
 * The queue is automatically processed when the network comes back
 * if you use the OfflineQueueProcessor component in your app.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

// ────────────────────────────────────────────────────────────────────────────
// TYPES
// ────────────────────────────────────────────────────────────────────────────
const QUEUE_KEY = 'FUNDWISE_OFFLINE_QUEUE';
const MAX_RETRIES = 5;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface QueuedMutation {
  id: string;
  type: string;
  payload: any;
  timestamp: number;
  retries: number;
}

export type MutationHandler = (payload: any) => Promise<void>;
export type MutationHandlerMap = Record<string, MutationHandler>;

// ────────────────────────────────────────────────────────────────────────────
// QUEUE CLASS
// ────────────────────────────────────────────────────────────────────────────
class OfflineMutationQueue {
  private _processing = false;
  private _handlers: MutationHandlerMap = {};

  /** Register mutation handlers (call at app startup) */
  registerHandlers(handlers: MutationHandlerMap) {
    this._handlers = { ...this._handlers, ...handlers };
  }

  /** Add a mutation to the queue */
  async enqueue(type: string, payload: any): Promise<void> {
    const queue = await this._read();
    queue.push({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      type,
      payload,
      timestamp: Date.now(),
      retries: 0,
    });
    await this._write(queue);
  }

  /** Process all queued mutations (FIFO) */
  async process(handlers?: MutationHandlerMap): Promise<{ processed: number; failed: number }> {
    if (this._processing) return { processed: 0, failed: 0 };

    // Check connectivity first
    const netState = await NetInfo.fetch();
    if (!netState.isConnected) return { processed: 0, failed: 0 };

    this._processing = true;
    const allHandlers = { ...this._handlers, ...handlers };
    let processed = 0;
    let failed = 0;

    try {
      const queue = await this._read();
      if (queue.length === 0) return { processed: 0, failed: 0 };

      const remaining: QueuedMutation[] = [];

      for (const mutation of queue) {
        // Skip expired mutations
        if (Date.now() - mutation.timestamp > MAX_AGE_MS) continue;

        const handler = allHandlers[mutation.type];
        if (!handler) {
          console.warn(`[OfflineQueue] No handler for type: ${mutation.type}`);
          remaining.push(mutation); // Keep it in case handler registers later
          continue;
        }

        try {
          await handler(mutation.payload);
          processed++;
        } catch (error) {
          failed++;
          if (mutation.retries < MAX_RETRIES) {
            remaining.push({ ...mutation, retries: mutation.retries + 1 });
          }
          // Drop after MAX_RETRIES
        }
      }

      await this._write(remaining);
    } finally {
      this._processing = false;
    }

    return { processed, failed };
  }

  /** Get current queue size */
  async size(): Promise<number> {
    return (await this._read()).length;
  }

  /** Clear the entire queue */
  async clear(): Promise<void> {
    await AsyncStorage.removeItem(QUEUE_KEY);
  }

  /** Peek at the queue (for debugging) */
  async peek(): Promise<QueuedMutation[]> {
    return this._read();
  }

  // ── Internal ────────────────────────────────────────────────────────────

  private async _read(): Promise<QueuedMutation[]> {
    try {
      const raw = await AsyncStorage.getItem(QUEUE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private async _write(queue: QueuedMutation[]): Promise<void> {
    try {
      await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    } catch {
      // Best effort
    }
  }
}

// ────────────────────────────────────────────────────────────────────────────
// SINGLETON
// ────────────────────────────────────────────────────────────────────────────
export const offlineQueue = new OfflineMutationQueue();
