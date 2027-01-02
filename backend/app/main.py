from fastapi import FastAPI, File, UploadFile, HTTPException, Request
from .import config
import logging
from contextlib import asynccontextmanager


logging.basicConfig(level=logging.INFO) #to log changes

#Only runs once when the application mounts
@asynccontextmanager
async def lifespan(app:FastAPI):
    app.state.model = load_model(config.MODEL_PATH)
    yield

app = FastAPI(title="Ultra Digit Classifier", lifespan=lifespan)

@app.get("/api/health")
def health(request:Request):
    return{"status":"ok", "model_status":getattr(request.app.state, "model", None) is not None}

@app.post("/api/predict")
def predict(request:Request,file:UploadFile=File(...)):
    model = getattr(request.app.state, "model", None)
    if model is None:
        raise HTTPException(status_code=503, detail="The Model is not loaded")
    
    
