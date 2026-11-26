import { useState, useEffect, useRef, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { API_URL } from "../config";

const SAVE_DELAY_MS = 500;

const readLegacy = (legacyKey) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(legacyKey) || "null");
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

// 🗂️ A list saved for the whole company on the server (instead of this browser's
// localStorage). Works like useState; changes are saved shortly after they happen.
// The first time, whatever this browser had under `legacyKey` is moved to the server.
export function useWorkspaceList(key, { legacyKey, defaultValue = [] } = {}) {
  const { authHeaders } = useContext(AuthContext);
  const [value, setValue] = useState(defaultValue);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const lastSaved = useRef(null);
  // Only the first defaultValue matters (callers may pass a new array each render)
  const initialValue = useRef(defaultValue);
  // Change waiting for its delayed save, sent right away if the page closes first
  const pending = useRef(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/admin/workspace/${key}`, authHeaders())
      .then((res) => {
        if (res.data.exists) {
          lastSaved.current = JSON.stringify(res.data.value);
          setValue(res.data.value);
        } else {
          // Nothing on the server yet: start from this browser's old data (saved below)
          setValue((legacyKey && readLegacy(legacyKey)) || initialValue.current);
        }
        setLoaded(true);
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to load saved data"));
  }, [key, legacyKey, authHeaders]);

  // Save changes once the server copy has loaded, so an empty start never overwrites it
  useEffect(() => {
    if (!loaded) return;
    const serialized = JSON.stringify(value);
    if (serialized === lastSaved.current) return;

    const save = () => {
      pending.current = null;
      return axios.put(`${API_URL}/admin/workspace/${key}`, { value }, authHeaders()).then(() => {
        lastSaved.current = serialized;
      });
    };

    pending.current = save;
    const timer = setTimeout(() => {
      save()
        .then(() => setError(""))
        .catch((err) => setError(err.response?.data?.message || "Failed to save changes"));
    }, SAVE_DELAY_MS);

    return () => clearTimeout(timer);
  }, [value, loaded, key, authHeaders]);

  // Leaving the page before the delayed save fired: save now
  useEffect(
    () => () => {
      if (pending.current) pending.current().catch(() => {});
    },
    []
  );

  return [value, setValue, { loaded, error }];
}
