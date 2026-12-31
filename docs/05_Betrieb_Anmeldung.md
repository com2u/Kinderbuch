# 05 · Anmeldung mit Authelia und Nginx Proxy Manager

> WP-24 · Entscheidung: `docs/03_Offene_Fragen.md` Nr. 146. **Stand: nicht gegen eine echte Authelia-Installation getestet**, die Backend-Seite ist per Test abgedeckt. Die Proxy-Einträge unten sind Vorlagen nach den Authelia-Unterlagen („Trusted Header SSO“ und nginx); Endpunkt und Header-Namen je nach Authelia-Version prüfen.

## So arbeitet es zusammen
1. Der Browser ruft die App über den **Nginx Proxy Manager (NPM)** auf.
2. NPM fragt vor jeder Anfrage bei **Authelia** nach (`auth_request`). Ohne Anmeldung leitet es zur Authelia-Anmeldeseite.
3. Authelia meldet zurück, wer es ist: `Remote-User`, `Remote-Groups`, `Remote-Name`, `Remote-Email`.
4. NPM reicht diese Header an die App weiter und fügt das **gemeinsame Geheimnis** `X-Proxy-Secret` hinzu.
5. Das Backend (`AUTH_MODUS=header`) vertraut den Headern **nur mit dem richtigen Geheimnis**. Der Benutzer wird beim ersten Besuch angelegt (Rolle aus der Authelia-Gruppe, Startguthaben 25 Credits).

Wichtig: Das Backend und das Frontend dürfen **nicht direkt** aus dem Internet erreichbar sein, sondern nur über NPM (im Docker-Netz, keine veröffentlichten Ports). Das Geheimnis schützt zusätzlich gegen gefälschte Header.

## Gruppen in Authelia
| Gruppe | Rolle in der App |
|---|---|
| `rpf-admin` | Admin (gilt immer, auch nach späteren Änderungen) |
| `rpf-eltern` | Eltern |
| `rpf-benutzer` | Benutzer (einfacher Editor, später) |
| keine dieser | `AUTH_STANDARD_ROLLE` (Standard: Eltern) |

Nach dem ersten Login verwaltet der Admin Rollen, Sperren und Credits in der App (Seite „Benutzer“). Ausnahme: Wer in der Admin-Gruppe ist, bleibt Admin.

## Einstellungen (`.env`)
```
AUTH_MODUS=header
AUTH_PROXY_SECRET=<langes Zufallsgeheimnis, z. B. mit: openssl rand -hex 32>
AUTH_KONTO_URL=https://auth.example.org
```

## Vorlage für den NPM-Eintrag (Reiter „Advanced“)
Im NPM hat der Proxy-Host oben vier Reiter: *Details*, *Custom locations*, *SSL*, *Advanced*. Der Block unten gehört in den **Reiter „Advanced“** (Feld „Custom Nginx Configuration“), nicht in die Einstellungen unter „SSL“ (dort ist der Schalter „Trust upstream forwarded proto headers“ nicht nötig und bleibt aus). Im Reiter *Details* steht als Ziel die Webseite (`http://<Controller>:4627`); Authelia schützt diesen Eintrag. Der Proxy-Host zeigt auf die Webseite (Port 4627, `FRONTEND_PORT`). Die API (`/api`) liegt unter derselben Adresse. Beispiel nach dem Muster der Authelia-nginx-Unterlagen:

```nginx
location /internal/authelia/authz {
    internal;
    proxy_pass http://authelia:9091/api/authz/auth-request;   # ältere Versionen: /api/verify
    proxy_set_header X-Original-Method $request_method;
    proxy_set_header X-Original-URL $scheme://$http_host$request_uri;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header Content-Length "";
    proxy_pass_request_body off;
}

location / {
    auth_request /internal/authelia/authz;
    auth_request_set $user   $upstream_http_remote_user;
    auth_request_set $groups $upstream_http_remote_groups;
    auth_request_set $name   $upstream_http_remote_name;
    auth_request_set $email  $upstream_http_remote_email;
    error_page 401 =302 https://auth.example.org/?rd=$scheme://$http_host$request_uri;

    proxy_set_header Remote-User   $user;
    proxy_set_header Remote-Groups $groups;
    proxy_set_header Remote-Name   $name;
    proxy_set_header Remote-Email  $email;
    proxy_set_header X-Proxy-Secret "<dasselbe Geheimnis wie AUTH_PROXY_SECRET>";
    proxy_pass http://<Controller>:4627;
}
```
Hinweis: In NPM kann der Block `location /` je nach Version auch über „Custom Locations“ angelegt werden; die Header müssen in jedem Fall auch **bereits mitgeschickte** Remote-*-Header des Browsers überschreiben (das tun `proxy_set_header`-Zeilen).

## Authelia einrichten (Kurzfassung)
1. **Authelia-Konfiguration:** Der Name der Webseite muss unter einer Cookie-Domain von Authelia liegen (`session.cookies[].domain`, z. B. `com2u.selfhost.eu` mit `authelia_url: https://auth.com2u.selfhost.eu`; für `rainbowpopcornfactory.com` ein zweiter Eintrag mit eigenem Portal) und in `access_control` erlaubt sein:
   ```yaml
   access_control:
     rules:
       - domain: ["kinderbuch.com2u.selfhost.eu", "kinderbuchapi.com2u.selfhost.eu", "app.rainbowpopcornfactory.com", "api.rainbowpopcornfactory.com"]
         policy: one_factor      # oder two_factor
   ```
2. **Gruppen:** in den Benutzern von Authelia `rpf-admin`, `rpf-eltern` oder `rpf-benutzer` eintragen (siehe oben).
3. **NPM, Reiter „Advanced“** des Eintrags der Webseite: der Block aus dem vorigen Abschnitt, mit der Adresse des Authelia-Containers (`http://authelia:9091`, falls NPM im selben Docker-Netz hängt, sonst `http://<Controller>:<Port>`) und dem Portal in `error_page`. Am einfachsten den Block eines schon geschützten Eintrags kopieren und nur diese drei Zeilen ergänzen bzw. ändern: `proxy_set_header X-Proxy-Secret "<AUTH_PROXY_SECRET>"` und `proxy_pass http://<Controller>:4627;`.

## Vorläufig ohne Authelia (zum Ausprobieren)
Solange Authelia noch nicht eingerichtet ist, liefert jede Anfrage 401, denn im Betrieb (`AUTH_MODUS=header`) vertraut das Backend nur den Kopfzeilen von NPM mit dem richtigen Geheimnis. Zum Ausprobieren kann der NPM-Eintrag der **Webseite** feste Kopfzeilen setzen (Reiter „Advanced“); den Zugang dann **unbedingt** mit einer NPM-„Access List“ (Benutzername und Passwort) schützen, sonst ist jeder Besucher Admin:
```nginx
location / {
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header Remote-User   "admin";
    proxy_set_header Remote-Name   "Admin";
    proxy_set_header Remote-Groups "rpf-admin";
    proxy_set_header X-Proxy-Secret "<AUTH_PROXY_SECRET aus /root/KinderBuch/.env>";
    proxy_pass http://<Controller>:4627;
}
```
Den Geheimniswert zeigt auf dem Server `grep AUTH_PROXY_SECRET /root/KinderBuch/.env`. Mit Authelia wird dieser Block durch die Vorlage oben ersetzt.

## Prüfen
- `/api/health` antwortet ohne Anmeldung immer (Kette Browser → NPM → Webseite → Backend steht); ohne Anmeldung liefert `/api/me` den Status 401; mit Anmeldung den Benutzer samt Rolle und Credits.
- Ein Aufruf direkt am Backend mit selbstgebauten Remote-*-Headern, aber ohne Geheimnis, liefert 401.

## Betrieb: alles auf dem Controller (29.12.2026)

Webseite, Backend, Worker, Datenbank und Redis laufen als Docker-Container auf dem Server „Controller“ (`/root/KinderBuch`, `docker-compose.prod.yml`). Der Nginx Proxy Manager (NPM) hat **zwei Einträge**:

| Name | Ziel im NPM | Dienst |
|---|---|---|
| `app.rainbowpopcornfactory.com` | `http://<Controller>:4627` (`FRONTEND_PORT`) | Container `web`: Webseite, leitet `/api` an das Backend weiter |
| `kinderbuchapi.com2u.selfhost.eu` (später zusätzlich `api.rainbowpopcornfactory.com`) | `http://<Controller>:8334` (`BACKEND_PORT`) | Container `backend`: die API direkt (Gesundheitsprüfung, `/api/docs`) |

Die Webseite ruft die API unter **derselben Adresse** auf (`app…/api/…`). Dadurch gibt es kein CORS und keine fremden Cookies; für die normale Nutzung genügt der Eintrag `app…`. Der Eintrag `api…` ist für die direkte Erreichbarkeit der API gedacht. Falls die Webseite doch einmal an einer anderen Adresse als die API liegt, steht die API-Adresse in `config.js` (`window.RPF_API`) und das Backend erlaubt die Herkunft über `CORS_ORIGINS`.

**Einrichtung einmalig**
1. **DNS:** `kinderbuchapi.com2u.selfhost.eu` gibt es schon (selfhost.eu). Später bei Ionos `app.rainbowpopcornfactory.com` und `api.rainbowpopcornfactory.com` als CNAME auf `kinderbuch.com2u.selfhost.eu` bzw. `kinderbuchapi.com2u.selfhost.eu`; im NPM dem jeweiligen Eintrag den Namen und das Zertifikat hinzufügen.
2. **NPM:** zwei Proxy-Hosts wie in der Tabelle, jeweils mit Let's-Encrypt-Zertifikat, „Websockets“ und „Block Common Exploits“ nach Wunsch. Authelia und `X-Proxy-Secret` wie oben („Reiter Advanced“); den Wert von `AUTH_PROXY_SECRET` liefert die `.env` auf dem Server. Beim Eintrag `api…` darf die Anmeldung `OPTIONS`-Anfragen nicht blockieren.
3. **Erster Lauf:** `bash upload_backend.sh`. Es legt auf dem Server die `.env` aus `deploy/server.env.example` an (Zufallspasswörter). Danach dort `AI_CLOUD_API_KEY` eintragen und die Authelia-Gruppen prüfen.

**Namen auf dem Server:** Projekt `kinderbuch`; Container `kinderbuch-web`, `kinderbuch-backend`, `kinderbuch-worker`, `kinderbuch-db`, `kinderbuch-redis`; Images `kinderbuch-<dienst>:prod`; Netz `kinderbuch_default`; Volumes `kinderbuch_pgdata`, `kinderbuch_redisdata`. Frühere Namen (`rpf-prod-…`) übernimmt `deploy/remote_start.sh` beim ersten Lauf: Es stoppt das alte Projekt und sichert die Datenbank und spielt sie im neuen Projekt ein; das alte Volume `rpf-prod_pgdata` bleibt danach erhalten, bis du es mit `docker volume rm rpf-prod_pgdata` entfernst. Das Skript sichert dafür zuerst die alte Datenbank per `pg_dump` nach `persistent-backups/rpf-prod-vor-umbenennung-….dump`, startet das neue Projekt und spielt sie mit `pg_restore` ein (lokal mit einem Test-Stack geprüft: ein angelegtes Bild blieb erhalten). Die Entwicklung heißt `kinderbuch-dev`.

**Rolle und „Ansicht als …“:** Die Rolle kommt immer aus der Authelia-Gruppe. Oben rechts zeigt die App für Admin die Ansichten Admin/Eltern/Benutzer, für Eltern Eltern/Benutzer, dazu den Kindermodus; das schränkt nur ein (der Server akzeptiert `X-Rolle` nur für eine niedrigere Rolle). In der Ansicht „Eltern“ gelten Eltern-Rechte, aber Inhalte gehören weiter dem Konto des Admins.

**Auslieferung:** `bash upload_backend.sh` (mit `--trocken` nur prüfen). Es lädt `backend/`, `frontend/`, `data/`, `deploy/` und `docker-compose.prod.yml` per rsync hoch und startet auf dem Server `deploy/remote_start.sh`: Images bauen (Backend, Worker, Webseite wird im Container gebaut), laufende Container **stoppen und entfernen**, neu starten, auf `/api/health` warten, neue Start-Inhalte laden. Gebaut wird zuerst, damit die Ausfallzeit kurz bleibt. Nie überschrieben oder gelöscht werden die Server-`.env`, `data/`, `storage/` und die Datenbank (Volume `pgdata`).

**Fehler „could not find an available, non-overlapping IPv4 address pool“ / „Pool overlaps“:** Auf Servern mit vielen Docker-Projekten sind Dockers Standard-Adressbereiche aufgebraucht oder überschneiden sich mit Routen des Hosts. Deshalb hat `docker-compose.prod.yml` ein eigenes Netz mit festem Bereich `KINDERBUCH_SUBNET` (Standard `10.189.77.0/24`). Überschneidet er sich mit einem anderen Netz, in der Server-`.env` einen freien Bereich eintragen, z. B. `KINDERBUCH_SUBNET=10.201.77.0/24`. Belegte Bereiche zeigen `docker network inspect $(docker network ls -q) --format '{{.Name}} {{range .IPAM.Config}}{{.Subnet}} {{end}}'` und `ip route`.

**Entwicklungs-Inhalte einmalig auf den Server (`bash upload_daten.sh`):** Galerie-Bilder, Katalog-Objekte (KI/Upload) und eigene Geschichten liegen nur in der Datenbank und in `storage/`, nicht in `data/`, und kommen deshalb mit `upload_backend.sh` nicht mit. `upload_daten.sh` erstellt einen Abzug der lokalen Entwicklungs-Datenbank (die Entwicklung muss laufen), lädt ihn und `storage/` (Katalog, Musik, Vorlesen, Stimmen; nicht `export/`) hoch und spielt ihn auf dem Server ein (`deploy/remote_daten.sh`). **Die Datenbank des Servers wird ersetzt**, vorher gesichert in `persistent-backups/`; nach „JA“-Rückfrage, `--trocken` zeigt nur an. Danach sind Inhalte der Konten `dev-…` „allgemein“ (für alle sichtbar, vom Admin änderbar), die Konten `dev-…` gesperrt; Anmeldungen und Credits des Servers werden beim nächsten Login neu angelegt. Test-Reste aus der Entwicklung (z. B. `e2e_wolke`) kommen mit und lassen sich in `/admin/katalog` sperren. Geprüft: mit einem lokalen Test-Server (Galerie 2 Bilder, Katalog 103 Einträge, Geschichten 5 sichtbar); nicht geprüft: der Upload per `rsync` zum echten Controller.

**Aufräumen auf dem Server:** Zuerst sichern, dann zählen, dann löschen (auf dem Controller im Projektordner):
```
docker compose -f docker-compose.prod.yml exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > persistent-backups/vor-aufraeumen-$(date +%Y%m%d).dump
docker compose -f docker-compose.prod.yml exec -T backend python -m app.cli aufraeumen --projekte-tage 1 --familien-tage 1 --objekt-praefix e2e_
docker compose -f docker-compose.prod.yml exec -T backend python -m app.cli aufraeumen --projekte-tage 1 --familien-tage 1 --objekt-praefix e2e_ --ausfuehren
```
Ohne Parameter gelten 30 Tage. Nach der Umbenennung auf `kinderbuch` bleiben auf dem Server die alten Reste `rpf-prod_pgdata` und `rpf-prod_redisdata` (Volumes): nach der Prüfung `docker volume rm rpf-prod_pgdata rpf-prod_redisdata`.

**Lokale Zugangsdaten** (`.env`, nie in Git): `DEPLOY_BACKEND_HOST/USER/PASS/DIR`.

**Entwicklung auf dem Laptop** bleibt unverändert (`docker compose up`, Vite leitet `/api` an das Backend).

**PDF-Export im Betrieb:** Der Worker öffnet die Druckseite über den **internen** Port 8080 des Containers `web` (kein Port nach außen). Dort reicht nginx `/api` mit der Kennung `pdf-export` (Rolle Eltern, `X-Proxy-Secret`) an das Backend weiter. Dieser Port darf nie veröffentlicht werden.

**Geprüft (29.12.2026):** `--trocken`-Lauf; `deploy/remote_start.sh` lokal mit Testwerten auf anderen Ports: erster Lauf (Bauen, Start, Gesundheitsprüfung, Import) und zweiter Lauf (laufende Container stoppen und neu starten), Webseite und Seitenadressen `200`, Dateien mit Hash lange im Cache, `/api` über die Webseite `401` ohne und `200` mit Anmelde-Kopfzeilen und Geheimnis, interner Port von außen nicht erreichbar, PDF-Export (A4 hoch, 8 Seiten). **Nicht geprüft:** der Upload per `sshpass`/`rsync` auf den echten Controller, DNS, NPM, Zertifikate, Authelia.
