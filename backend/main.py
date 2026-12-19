from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
from pathlib import Path
app = FastAPI(title="TerraSpectra Heatmap API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
DATA_FILE = Path(__file__).parent / "heatmap.json"
@app.get("/")
def home():
    return {"message": "TerraSpectra API is running"}
@app.get("/heatmap")
def get_heatmap():
    with open(DATA_FILE, "r") as file:
        return json.load(file)