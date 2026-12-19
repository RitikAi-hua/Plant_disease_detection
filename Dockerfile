FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=7860

RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Non-root user compatible with Hugging Face Spaces
RUN useradd -m -u 1000 user
WORKDIR /app

COPY --chown=user:user requirements.txt .

# Install CPU-only PyTorch first to keep the image smaller (and skip upgrading torch from PyPI)
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu && \
    tr -d '\r' < requirements.txt | grep -vx 'torch' > /tmp/req.txt && \
    pip install --no-cache-dir -r /tmp/req.txt && \
    rm /tmp/req.txt

COPY --chown=user:user main.py database.py download.py class.json ./
COPY --chown=user:user ["models/mobilenetv2_best (2)_ver.keras", "./models/mobilenetv2_best (2)_ver.keras"]

# Pre-download CLIP weights at build time so runtime works fully offline
RUN python download.py && chown -R user:user /app

ENV HF_HUB_OFFLINE=1 \
    TRANSFORMERS_OFFLINE=1

USER user
EXPOSE 7860

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-7860}"]
