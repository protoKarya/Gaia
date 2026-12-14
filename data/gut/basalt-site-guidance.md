# Basalt site guidance

model: qwen4 | tip: :18080 | organ: basalt-site-feed

# Basalt Site Feed — Full Diagnostic & Repair Order

## A) RANKING: Broken vs Expected Chrome vs Deploy Debt

### 🔴 HARD BROKEN (must fix)

| # | Face | Severity | Root Cause |
|---|------|----------|------------|
| 1 | `primal.eco` | **CRITICAL** | DNS dead or origin down. UP primal is the land's crown jewel. Timeout = no route or no listener. |
| 2 | `eastGate 192.168.4.248` (all ports) | **CRITICAL** | Entire execution seat unreachable from Polaris. LAN routing, firewall, or host down. Blocks Forgejo, pulse, HUD redeploy. |
| 3 | `biomeGate 192.168.4.114:11434` | **HIGH** | LAN peer down or firewalled. Ollama not reachable from Polaris. |
| 4 | `forge.primals.eco` WAN timeout | **HIGH** | Forgejo WAN exposure broken — likely depends on eastGate which is already down. |
| 5 | `hypothesis.primals.eco` 308 | **HIGH** | Permanent redirect not followed by probe, but real question: where does it redirect? If it's a dead loop or wrong target, it's broken. |
| 6 | `cogen.primals.eco` 308 | **HIGH** | Same as hypothesis. |
| 7 | `thesis.primals.eco` 308 | **HIGH** | Same pattern. |
| 8 | `nestgate.io/play?embed=1` sn-left still present | **HIGH** | Deploy debt confirmed — the strip-HUD-on-embed fix is NOT live on WAN. |
| 9 | `nestgate.io/play` sn-left on bare /play | **HIGH** | Same deploy debt — /play should strip sn-left per organism law. |
| 10 | `footprint.primals.eco` 569 bytes | **MEDIUM** | Nearly empty shell. Either broken build or placeholder never replaced. |

### 🟡 DEPLOY DEBT (known fix, not shipped)

| # | Face | Issue |
|---|------|-------|
| 11 | `nestgate.io/play` rails → flybrain/senses | Play rails should point to labs+sporePrint, not flybrain/senses. Not deployed. |
| 12 | `nestgate.io/play` pi-senses skip | pi-senses should skip on /play route. Not deployed. |
| 13 | `nestgate.io/play?embed=1` no `data-embed` attr | Embed attribute missing. Not deployed. |
| 14 | `tideglass.primals.eco` iframe wrong chrome | TideGlass embeds play but inherits HUD chrome. Depends on #8 fix. |

### 🟢 EXPECTED / HEALTHY (leave alone)

| # | Face | Status |
|---|------|--------|
| 15 | `hud.primals.eco` root + /senses + /flybrain + /bingo + /paintings + /nest + /static/site/* | **Expected** — HUD pages SHOULD have sn-left. These are the HUD. ✅ |
| 16 | `hud.primals.eco/webb` | 200, no sn-left — webb is a clean embed page. ✅ |
| 17 | `hud.primals.eco/gps` | 200, 3311 bytes, no sn-left — utility page. ✅ |
| 18 | `hud.primals.eco/experiments` | 200, 2637 bytes — lightweight. ✅ |
| 19 | `hud.primals.eco/enzyme` + `/barracuda` | 200, ~2100 bytes — API/utility endpoints. ✅ |
| 20 | `primals.eco` root | 200, 24450 bytes, no sn-left. ✅ |
| 21 | `primals.eco/llms.txt` | 200, 3731 bytes. ✅ |
| 22 | `kevin.primals.eco` + `/hire` | 200, sn-left expected (HUD chrome on personal site). ✅ |
| 23 | `nestgate.io` root | 200, pi_body=true — nestgate is the through-gate, pi_body expected. ✅ |
| 24 | `nestgate.io/api/rooms` + `/api/self-walk` | 200, API endpoints healthy. ✅ |
| 25 | `sporeprint.primals.eco` + `/science/` | 200, healthy. ✅ |
| 26 | `protokarya.github.io/sporePrint` | 200, CROWN healthy. ✅ |
| 27 | `water.primals.eco` | 200, 4062 bytes. ✅ |
| 28 | `detroit.primals.eco` | 200, 39975 bytes. ✅ |
| 29 | `tuebor.primals.eco` | 200, 28375 bytes. ✅ |
| 30 | `gaia.primals.eco` | 200, 5452 bytes. ✅ |
| 31 | `signal.primals.eco` | 200, sn-left expected (HUD chrome). ✅ |
| 32 | `tideglass.primals.eco` root | 200, 3311 bytes — page itself loads, iframe chrome is the issue (#14). |
| 33 | Polaris local `127.0.0.1:11434` + `:11435` | OK — local Ollama healthy. ✅ |

---

## B) EXACT REPAIR ORDER — FREE LAN ONLY

### Step 1: Restore eastGate LAN reachability (BLOCKS EVERYTHING ELSE)

**Confidence: 95% — this is the keystone.**

```bash
# From Polaris (192.168.4.x network):
# 1. Can you ping eastGate at all?
ping -c 3 192.168.4.248

# 2. If ping fails, check ARP table — is the MAC resolving?
arp -a | grep 192.168.4.248

# 3. If no ARP entry, eastGate is physically down or on wrong VLAN.
#    Physical check: is the machine powered on? Ethernet link light?

# 4. If ping works but ports timeout → firewall on eastGate:
#    SSH into eastGate (if you have console access):
sudo ufw status
sudo iptables -L -n | grep -E "3000|8443|18080"

# 5. Open required ports on eastGate:
sudo ufw allow from 192.168.4.0/24 to any port 3000  # Forgejo
sudo ufw allow from 192.168.4.0/24 to any port 8443  # pulse
sudo ufw allow from 192.168.4.0/24 to any port 22    # SSH

# 6. Verify services are actually listening on eastGate:
ss -tlnp | grep -E "3000|8443|18080"
```

**If eastGate is a Docker host:**
```bash
# Check containers
docker ps -a | grep -E "forgejo|pulse|hud"
# Restart dead containers
docker restart <container_id>
```

### Step 2: Restore biomeGate LAN reachability

**Confidence: 85%**

```bash
# From Polaris:
ping -c 3 192.168.4.114

# If ping works, check if Ollama is listening:
curl -s http://192.168.4.114:11434/api/tags

# If timeout, SSH to biomeGate:
ssh user@192.168.4.114
# Check Ollama service:
systemctl status ollama
# Or if Docker:
docker ps | grep ollama
docker restart ollama

# Check Ollama bind address — must be 0.0.0.0 not 127.0.0.1:
# Edit systemd service or env:
OLLAMA_HOST=0.0.0.0 ollama serve
```

### Step 3: Fix `primal.eco` DNS/origin

**Confidence: 70% — need to identify where DNS points.**

```bash
# From Polaris:
# 1. Check DNS resolution
dig primal.eco +short
nslookup primal.eco

# 2. Compare with primals.eco (which works):
dig primals.eco +short

# 3. If primal.eco resolves to different IP than primals.eco,
#    check if that IP has a listener:
curl -v --connect-timeout 5 https://<resolved_ip>/

# 4. If DNS is correct but origin is down:
#    Check your hosting provider (Cloudflare? Vercel? GitHub Pages?)
#    primal.eco may need a CNAME or A record update

# 5. If primal.eco should CNAME to primals.eco or nestgate.io:
#    Update DNS at your registrar to point primal.eco → same origin
```

**Most likely fix:** primal.eco DNS record is stale or missing. Add/update A or CNAME record to match the working primals.eco origin.

### Step 4: Fix 308 redirects (hypothesis/cogen/thesis)

**Confidence: 80%**

```bash
# First, see WHERE they redirect:
curl -sI https://hypothesis.primals.eco/ | grep -i location
curl -sI https://cogen.primals.eco/ | grep -i location
curl -sI https://thesis.primals.eco/ | grep -i location

# Follow the redirect chain:
curl -sL -o /dev/null -w "%{http_code} %{url_effective}\n" https://hypothesis.primals.eco/
curl -sL -o /dev/null -w "%{http_code} %{url_effective}\n" https://cogen.primals.eco/
curl -sL -o /dev/null -w "%{http_code} %{url_effective}\n" https://thesis.primals.eco/

# If they redirect to a dead target → fix the redirect target
# If they redirect to a working target → these are FINE, probe just doesn't follow
# If they redirect to themselves → infinite loop, fix config

# Common cause: Cloudflare "Always Use HTTPS" or www→non-www redirect
# that points to wrong origin. Check Cloudflare dashboard for these subdomains.
```

### Step 5: Deploy nestgate.io/play fix (the big one)

**Confidence: 90% — this is the known deploy debt.**

This requires eastGate to be reachable first (Step 1). Once eastGate is up:

```bash
# SSH to eastGate
ssh user@192.168.4.248

# Navigate to nestgate source
cd /path/to/nestgate/source

# The fix involves three changes to the /play route handler:

# 5a. Strip sn-left when embed=1 or on /play route
# In your template/router, find where sn-left nav is injected.
# Add condition:
#   if (route === '/play' || query.embed === '1') {
#     // Skip sn-left HUD chrome injection
#   }

# 5b. Play rails should link to labs + sporePrint, NOT flybrain/senses
# Find the play rail link generation. Change targets:
#   OLD: flybrain, senses
#   NEW: labs, sporePrint

# 5c. Add data-embed="1" attribute to body or main container when embed=1
# In the /play embed response:
#   <body data-embed="1" ...>

# 5d. Skip pi-senses script on /play
# In the /play route, don't include pi-senses script tag

# Build and deploy:
npm run build  # or whatever your build system is
# Push to WAN origin (GitHub Pages? Vercel? Cloudflare?)
```

**If nestgate deploys via GitHub Pages (nestgate.io):**
```bash
# Push the fix to the repo that serves nestgate.io
git add -A
git commit -m "fix: strip HUD chrome on /play, fix rails, add data-embed"
git push origin main
# Wait for GitHub Pages rebuild (~60s)
```

### Step 6: Fix footprint.primals.eco thin shell

**Confidence: 60% — need to see what's in those 569 bytes.**

```bash
# Fetch and inspect:
curl -s https://footprint.primals.eco/ | head -50

# If it's a build error page or empty template:
# Check the build source for footprint
# Likely needs a real build deployed

# If it's a placeholder:
# Replace with actual FootPrint content
```

### Step 7: Fix forge.primals.eco WAN

**Confidence: 75% — depends on eastGate.**

```bash
# Once eastGate is reachable:
# Check if Forgejo is running on eastGate:3000
curl -s http://192.168.4.248:3000/

# If Forgejo is up on LAN but WAN is down:
# Check reverse proxy config (nginx/caddy) on eastGate:
cat /etc/nginx/sites-enabled/forge.primals.eco
# or
cat /etc/caddy/Caddyfile | grep forge

# Ensure WAN DNS for forge.primals.eco points to correct IP
# If behind Cloudflare tunnel, check tunnel status:
cloudflared tunnel list
```

---

## C) VERIFY AFTER EASTGATE HUD REDEPLOY

Once eastGate is back and nestgate.io/play fix is deployed, run this verification:

```bash
# 1. /play should have NO sn-left
curl -s https://nestgate.io/play | grep -c "sn-left"
# Expected: 0

# 2. /play?embed=1 should have NO sn-left
curl -s "https://nestgate.io/play?room=test&embed=1" | grep -c "sn-left"
# Expected: 0

# 3. /play?embed=1 should have data-embed
curl -s "https://nestgate.io/play?room=test&embed=1" | grep -c "data-embed"
# Expected: 1+

# 4. /play rails should NOT contain flybrain or senses
curl -s https://nestgate.io/play | grep -E "flybrain|senses" | grep -v "pi-senses"
# Expected: 0 matches (or only in comments)

# 5. /play rails SHOULD contain