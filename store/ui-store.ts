"use client";

type Listener = () => void;

const state = {
  mobileMenuOpen: false
};

const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

export const uiStore = {
  getSnapshot: () => state,
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setMobileMenuOpen(open: boolean) {
    state.mobileMenuOpen = open;
    emit();
  }
};
