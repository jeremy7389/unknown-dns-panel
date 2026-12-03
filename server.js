import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3000;
const KEY = process.env.SHARED_KEY;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/validate-key", (req, res) => {
  if (!KEY) {
    return res.status(503).json({
      ok: false,
      message: "Servidor sin configurar."
    });
  }

  if (req.body?.key !== KEY) {
    return res.status(401).json({
      ok: false,
      message: "KEY incorrecta."
    });
  }

  res.json({ ok: true, message: "Acceso autorizado." });
});

app.get("/api/status", (req, res) => {
  res.json({
    service: "UNKNOWN DNS PANEL",
    dnsConfigured: false,
    message: "Servidor DNS pendiente de configuración."
  });
});

app.listen(PORT, () => {
  console.log("UNKNOWN DNS PANEL iniciado en puerto " + PORT);
});
