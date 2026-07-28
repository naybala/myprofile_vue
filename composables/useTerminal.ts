export const useTerminal = () => {
  const isOpen = useState('terminalOpen', () => false)
  const toggleTerminal = () => { isOpen.value = !isOpen.value }
  const closeTerminal = () => { isOpen.value = false }
  
  return { isOpen, toggleTerminal, closeTerminal }
}
