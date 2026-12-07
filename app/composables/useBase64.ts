// composables/useBase64.ts
export const useBase64 = () => {
  const encode = (str: string): string => {
    if (import.meta.server) {
      return Buffer.from(str, 'utf-8').toString('base64')
    }
    // Client-side UTF-8 safe encoding
    const bytes = new TextEncoder().encode(str)
    const binString = Array.from(bytes, (byte) => String.fromCodePoint(byte)).join('')
    return window.btoa(binString)
  }

  const decode = (base64: string): string => {
    if (import.meta.server) {
      return Buffer.from(base64, 'base64').toString('utf-8')
    }
    const binString = window.atob(base64)
    const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0)!)
    return new TextDecoder().decode(bytes)
  }

  return { encode, decode }
}
