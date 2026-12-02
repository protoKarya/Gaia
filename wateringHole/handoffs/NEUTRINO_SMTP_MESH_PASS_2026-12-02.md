# Neutrino + SMTP · gate / agent / mesh message pass

**Date:** 2026-12-02  

```
WATER DOWN
   ↕
neutrino (/api/neutron)  ←→  SMTP (gaia-neutrino-smtp)
   ↕                              ↕
pony + mail prism          pony-express + Maildir
   ↕                              ↕
mesh crosstalk (/api/mesh/crosstalk)
   ↕
gate · agent · all LAN gates · POLARIS
```

## Organs

| Door | Job |
|------|-----|
| `/api/neutron` | neutrino trefoil · water/gate/agent/mesh aliases |
| `/api/pony` | LAN watering bus · dual mesh |
| `/api/mail` | SMTP reading room · dual mesh |
| `/api/mesh/crosstalk` | gate↔agent bus · dual neutron |
| `/api/outer/pass` | OUTER heart pours into all four |
| `gaia-neutrino-smtp` | :25/:587/:2525 → Maildir + pony + mesh |

## HUD

- `static/js/redox/neutrino-mesh-pass.js` · `#ν-pass`
- `static/cf-neutrino-mesh.json`
- hibiscus systems include **mesh**

## Law

`1 > .000 < 0` · sealed SMTP bag stays sealed on WAN · metadata + pony + mesh only
