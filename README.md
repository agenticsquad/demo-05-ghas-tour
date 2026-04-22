# Demo 05 — GitHub Advanced Security (GHAS) Tour

> ⚠️ **Repositorio de demostración.** Contiene **vulnerabilidades intencionadas** (SQL injection, command injection, dependencias vulnerables, secrets de prueba) usadas en el workshop de GitHub Admin para demostrar las funcionalidades de GHAS. **NO usar en producción.**

## Contenido

| Archivo | Vulnerabilidad | Detector |
|---------|----------------|----------|
| `src/app.js` | SQL Injection | CodeQL |
| `src/cmd.py` | Command Injection | CodeQL |
| `package.json` | Dependencias vulnerables (lodash 4.17.4, express 4.16.0) | Dependabot |
| `requirements.txt` | Dependencias vulnerables (flask 0.12.2, requests 2.19.0) | Dependabot |
| `.github/workflows/codeql.yml` | Análisis CodeQL automático | Code Scanning |

## Demo

Sigue [`workshop/demos/demo-05-ghas-tour.md`](https://github.com/agenticsquad/demo-05-ghas-tour) en el repo del workshop.

### Pasos resumidos

1. **Code Scanning** → `Settings` → `Code security and analysis` → habilitar CodeQL (Default)
2. **Triaje** → `Security` → `Code scanning` → revisar alerta de SQLi y mostrar Copilot Autofix
3. **Secret Scanning** → habilitar `Push protection`, intentar push con un token falso → bloqueado
4. **Security Overview** (org) → `agenticsquad` → `Security` tab
5. **Dependabot** → `Security` → `Dependabot` → ver alertas y PRs automáticos
