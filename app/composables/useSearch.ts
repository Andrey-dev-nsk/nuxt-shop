export function useSearch() {
  const isSearchOpen = useState<boolean>('search-overlay-open', () => false)

  return {
    isSearchOpen,
  }
}
