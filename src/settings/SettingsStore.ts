export interface Settings {
  musicVolume: number;
  sfxVolume: number;
  tooltipDelay: number;
}

const DEFAULT_SETTINGS: Settings = {
  musicVolume: 0.7,
  sfxVolume: 0.8,
  tooltipDelay: 1.0,
};

class SettingsStore {
  private settings: Settings;

  constructor() {
    this.settings = { ...DEFAULT_SETTINGS };
  }

  get<K extends keyof Settings>(key: K): Settings[K] {
    return this.settings[key];
  }

  set<K extends keyof Settings>(key: K, value: Settings[K]) {
    this.settings[key] = value;
  }

  reset() {
    this.settings = { ...DEFAULT_SETTINGS };
  }
}

export const settingsStore = new SettingsStore();
