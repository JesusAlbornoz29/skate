from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timezone, timedelta
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

SECRET_KEY = os.environ.get('SECRET_KEY', 'skate-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7

# Models
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    email: str
    name: str
    created_at: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class Trick(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    description: str
    difficulty: str
    styles: List[str]
    steps: List[str]
    video_url: str
    image_url: str

class TrickCreate(BaseModel):
    name: str
    description: str
    difficulty: str
    styles: List[str]
    steps: List[str]
    video_url: str
    image_url: str

class UserProgressUpdate(BaseModel):
    trick_id: str
    status: str

class UserProgress(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    user_id: str
    trick_id: str
    status: str
    updated_at: str

class UserStats(BaseModel):
    total_tricks: int
    completed: int
    in_progress: int
    not_started: int
    by_difficulty: dict

# Auth functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    
    user = await db.users.find_one({"id": user_id}, {"_id": 0})
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return User(**user)

# Routes
@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserRegister):
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    hashed_password = get_password_hash(user_data.password)
    
    user_doc = {
        "id": user_id,
        "email": user_data.email,
        "password_hash": hashed_password,
        "name": user_data.name,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_one(user_doc)
    
    access_token = create_access_token(data={"sub": user_id})
    user = User(id=user_id, email=user_data.email, name=user_data.name, created_at=user_doc["created_at"])
    
    return Token(access_token=access_token, token_type="bearer", user=user)

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(data={"sub": user["id"]})
    user_obj = User(id=user["id"], email=user["email"], name=user["name"], created_at=user["created_at"])
    
    return Token(access_token=access_token, token_type="bearer", user=user_obj)

@api_router.get("/tricks", response_model=List[Trick])
async def get_tricks(style: Optional[str] = None, difficulty: Optional[str] = None):
    query = {}
    if style:
        query["styles"] = style
    if difficulty:
        query["difficulty"] = difficulty
    
    tricks = await db.tricks.find(query, {"_id": 0}).to_list(1000)
    return tricks

@api_router.get("/tricks/{trick_id}", response_model=Trick)
async def get_trick(trick_id: str):
    trick = await db.tricks.find_one({"id": trick_id}, {"_id": 0})
    if not trick:
        raise HTTPException(status_code=404, detail="Trick not found")
    return trick

@api_router.post("/tricks", response_model=Trick)
async def create_trick(trick_data: TrickCreate):
    trick_id = str(uuid.uuid4())
    trick_doc = {
        "id": trick_id,
        **trick_data.model_dump()
    }
    await db.tricks.insert_one(trick_doc)
    return Trick(**trick_doc)

@api_router.get("/user/progress", response_model=List[UserProgress])
async def get_user_progress(current_user: User = Depends(get_current_user)):
    progress = await db.user_progress.find({"user_id": current_user.id}, {"_id": 0}).to_list(1000)
    return progress

@api_router.post("/user/progress", response_model=UserProgress)
async def update_user_progress(progress_data: UserProgressUpdate, current_user: User = Depends(get_current_user)):
    existing = await db.user_progress.find_one({"user_id": current_user.id, "trick_id": progress_data.trick_id})
    
    progress_doc = {
        "id": existing["id"] if existing else str(uuid.uuid4()),
        "user_id": current_user.id,
        "trick_id": progress_data.trick_id,
        "status": progress_data.status,
        "updated_at": datetime.now(timezone.utc).isoformat()
    }
    
    if existing:
        await db.user_progress.update_one(
            {"user_id": current_user.id, "trick_id": progress_data.trick_id},
            {"$set": progress_doc}
        )
    else:
        await db.user_progress.insert_one(progress_doc)
    
    return UserProgress(**progress_doc)

@api_router.get("/user/stats", response_model=UserStats)
async def get_user_stats(current_user: User = Depends(get_current_user)):
    total_tricks = await db.tricks.count_documents({})
    user_progress = await db.user_progress.find({"user_id": current_user.id}, {"_id": 0}).to_list(1000)
    
    completed = sum(1 for p in user_progress if p["status"] == "completed")
    in_progress = sum(1 for p in user_progress if p["status"] == "in_progress")
    not_started = total_tricks - len(user_progress)
    
    by_difficulty = {"Principiante": 0, "Intermedio": 0, "Avanzado": 0, "Experto": 0}
    for p in user_progress:
        if p["status"] == "completed":
            trick = await db.tricks.find_one({"id": p["trick_id"]}, {"_id": 0})
            if trick:
                by_difficulty[trick["difficulty"]] += 1
    
    return UserStats(
        total_tricks=total_tricks,
        completed=completed,
        in_progress=in_progress,
        not_started=not_started,
        by_difficulty=by_difficulty
    )

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()