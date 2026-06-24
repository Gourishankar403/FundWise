/**
 * Network Manager — Bridges device connectivity with React Query.
 *
 * Features:
 * - Detects online/offline using @react-native-community/netinfo
 * - Pauses React Query fetches when offline, resumes when online
 * - Integrates AppState (foreground/background) with React Query focus manager
 * - Provides a useNetworkStatus() hook for components
 * - Triggers offline mutation queue processing on reconnect
 */
import { useEffect, useState, useCallback, useRef } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { onlineManager, focusManager } from '@tanstack/react-query';
import { AppState, AppStateStatus, Platform } from 'react-native';

// ────────────────────────────────────────────────────────────────────────────
// SETUP — Call once at app startup (before any component renders)
// ────────────────────────────────────────────────────────────────────────────
let _initialized = false;

export function setupNetworkManager() {
  if (_initialized) return;
  _initialized = true;

  // ── React Query ↔ NetInfo ─────────────────────────────────────────────
  // Tell React Query whenever we go online/offline so it can pause/resume
  onlineManager.setEventListener((setOnline) => {
    return NetInfo.addEventListener((state) => {
      const isOnline = !!state.isConnected && state.isInternetReachable !== false;
      setOnline(isOnline);
    });
  });

  // ── React Query ↔ AppState ────────────────────────────────────────────
  // Refetch stale queries when the app comes back to the foreground
  focusManager.setEventListener((setFocused) => {
    const subscription = AppState.addEventListener('change', (status: AppStateStatus) => {
      if (Platform.OS !== 'web') {
        setFocused(status === 'active');
      }
    });
    return () => subscription.remove();
  });
}

// ────────────────────────────────────────────────────────────────────────────
// HOOK — useNetworkStatus()
// ────────────────────────────────────────────────────────────────────────────
interface NetworkStatus {
  isConnected: boolean;
  isInternetReachable: boolean;
  connectionType: string | null;
}

export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    isConnected: true,
    isInternetReachable: true,
    connectionType: null,
  });

  useEffect(() => {
    // Get initial state
    NetInfo.fetch().then((state) => {
      setStatus({
        isConnected: !!state.isConnected,
        isInternetReachable: state.isInternetReachable !== false,
        connectionType: state.type,
      });
    });

    // Subscribe to changes
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setStatus({
        isConnected: !!state.isConnected,
        isInternetReachable: state.isInternetReachable !== false,
        connectionType: state.type,
      });
    });

    return () => unsubscribe();
  }, []);

  return status;
}

// ────────────────────────────────────────────────────────────────────────────
// HOOK — useOnlineCallback()
// Runs a callback once when the device transitions from offline → online
// ────────────────────────────────────────────────────────────────────────────
export function useOnlineCallback(callback: () => void) {
  const wasOffline = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      const isOnline = !!state.isConnected && state.isInternetReachable !== false;

      if (!isOnline) {
        wasOffline.current = true;
      } else if (wasOffline.current) {
        wasOffline.current = false;
        callback();
      }
    });

    return () => unsubscribe();
  }, [callback]);
}
