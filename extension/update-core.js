/* Shared verification code. No network or Chrome privileges. */
(() => {
  const decode = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
  const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
  async function metadata(envelope, publicKey) {
    if (typeof envelope?.payload !== "string" || envelope.payload.length > 16384 || typeof envelope.signature !== "string") throw new Error("Invalid release metadata");
    const key = await crypto.subtle.importKey("jwk", publicKey, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    if (!await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, decode(envelope.signature), new TextEncoder().encode(envelope.payload))) throw new Error("Release signature rejected");
    const meta = JSON.parse(envelope.payload);
    if (!Number.isSafeInteger(meta.build) || meta.build < 1 || !Number.isSafeInteger(meta.minShell) || meta.minShell < 1 ||
        typeof meta.version !== "string" || !/^\d+\.\d+\.\d+$/.test(meta.version) ||
        !/^releases\/tizbin-\d+\.js$/.test(meta.file) || !/^[a-f0-9]{64}$/.test(meta.sha256)) throw new Error("Invalid signed release fields");
    return meta;
  }
  async function bundle(record, publicKey) {
    const meta = await metadata(record?.envelope, publicKey);
    if (typeof record.code !== "string" || new TextEncoder().encode(record.code).length > 2_000_000) throw new Error("Invalid application bundle");
    if (hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(record.code))) !== meta.sha256) throw new Error("Application hash mismatch");
    return meta;
  }
  self.TizbinUpdate = { metadata, bundle };
})();
