import os
import chardet
from fastapi import FastAPI, Request, Form
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from jinja2 import FileSystemLoader
from fastapi.responses import HTMLResponse, JSONResponse
import aiosmtplib
from email.message import EmailMessage

# Middleware imports
from starlette.middleware.httpsredirect import HTTPSRedirectMiddleware
from starlette.middleware.proxy_headers import ProxyHeadersMiddleware

# === Base directories ===
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
templates_dir = os.path.join(BASE_DIR, "..", "templates")
static_dir = os.path.join(BASE_DIR, "..", "static")

# === Custom Loader with Encoding Auto-Detection ===
class AutoDetectLoader(FileSystemLoader):
    def get_source(self, environment, template):
        filepath = os.path.join(self.searchpath[0], template)
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Template file not found: {filepath}")

        with open(filepath, "rb") as f:
            raw_data = f.read()

        detected = chardet.detect(raw_data)
        encoding = detected.get("encoding") or "utf-8"
        if detected.get("confidence", 0) < 0.7:
            encoding = "utf-8"

        text = raw_data.decode(encoding, errors="ignore")
        mtime = os.path.getmtime(filepath)
        return text, filepath, lambda: mtime == os.path.getmtime(filepath)

# === Setup Jinja2 Templates with AutoDetectLoader ===
templates = Jinja2Templates(directory=templates_dir)
templates.env.loader = AutoDetectLoader([templates_dir])

# ✅ Force url_for to always use HTTPS
from fastapi.requests import Request
def https_url_for(request: Request, name: str, **path_params):
    url = request.url_for(name, **path_params)
    return url.replace("http://", "https://")

templates.env.globals["url_for"] = https_url_for

# === FastAPI app ===
app = FastAPI()

# 🔹 Fix HTTPS + proxy handling for Cloud Run
app.add_middleware(ProxyHeadersMiddleware, trusted_hosts="*")
app.add_middleware(HTTPSRedirectMiddleware)

# Mount static folder
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

# === Email Config ===
SMTP_HOST = "smtp.gmail.com"
SMTP_PORT = 587
SMTP_USER = os.getenv("SMTP_USER", "dummy-user@gmail.com")
TO_EMAIL = os.getenv("TO_EMAIL", "dummy-to@gmail.com")
SMTP_PASS = os.getenv("SMTP_PASS", "dummy-local-pass")  # from Cloud Run env var

# === Routes ===
@app.get("/", response_class=HTMLResponse)
async def root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/about", response_class=HTMLResponse)
async def about(request: Request):
    return templates.TemplateResponse("about.html", {"request": request})

@app.get("/reel", response_class=HTMLResponse)
async def reel(request: Request):
    return templates.TemplateResponse("reel.html", {"request": request})

@app.get("/peoplesay", response_class=HTMLResponse)
async def peoplesay(request: Request):
    return templates.TemplateResponse("peoplesay.html", {"request": request})

@app.get("/service", response_class=HTMLResponse)
async def service(request: Request):
    return templates.TemplateResponse("service.html", {"request": request})

@app.get("/class", response_class=HTMLResponse)
async def class_page(request: Request):
    return templates.TemplateResponse("class.html", {"request": request})

@app.get("/book", response_class=HTMLResponse)
async def book(request: Request):
    return templates.TemplateResponse("book.html", {"request": request})

# === Email Sending Route ===
@app.post("/send-mail")
async def send_mail(
    name: str = Form(...),
    email: str = Form(...),
    message: str = Form(...)
):
    try:
        msg = EmailMessage()
        msg["From"] = SMTP_USER
        msg["To"] = TO_EMAIL
        msg["Subject"] = f"New Contact Form Submission from {name}"

        msg.set_content(f"""
        You have a new contact request:

        Name: {name}
        Email: {email}
        Message:
        {message}
        """)

        await aiosmtplib.send(
            msg,
            hostname=SMTP_HOST,
            port=SMTP_PORT,
            username=SMTP_USER,
            password=SMTP_PASS,
            start_tls=True,
        )

        return JSONResponse({"status": "success", "message": "Email sent successfully!"})

    except Exception as e:
        return JSONResponse({"status": "error", "message": str(e)})

# Note: no if __name__ == "__main__" since gunicorn starts app
