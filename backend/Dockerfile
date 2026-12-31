# Backend und Worker teilen sich ein Image; der Worker bekommt zusätzlich Chromium, resvg und FFmpeg.
FROM python:3.12-slim-trixie AS backend

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PYTHONPATH=/srv/backend

WORKDIR /srv/backend

# Nur die Abhängigkeiten installieren; der Code kommt als Volume (Entwicklung) bzw. per COPY
COPY pyproject.toml ./
RUN python - <<'EOF' > /tmp/reqs.txt
import tomllib
p = tomllib.load(open("pyproject.toml", "rb"))["project"]
print("\n".join(p["dependencies"] + p["optional-dependencies"]["dev"]))
EOF
RUN pip install -r /tmp/reqs.txt

COPY . .

EXPOSE 8000
# Beim Start zuerst die Datenbank auf den neuesten Stand bringen
CMD ["sh", "-c", "alembic upgrade head && exec uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"]


FROM backend AS worker

RUN apt-get update \
    && apt-get install -y --no-install-recommends chromium ffmpeg resvg fonts-dejavu-core fonts-sil-andika \
    && rm -rf /var/lib/apt/lists/*

CMD ["arq", "app.jobs.worker.WorkerSettings", "--watch", "app"]
