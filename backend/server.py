from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import random


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class DashboardMetrics(BaseModel):
    active_alerts: int
    avg_risk_score: int
    blocked_ips: int
    ai_accuracy: float

class ThreatEvent(BaseModel):
    id: str
    timestamp: str
    threat_type: str
    source_ip: str
    risk_score: int
    action_taken: str
    rule_triggered: str

class TrendDataPoint(BaseModel):
    timestamp: str
    external_threats: int
    insider_threats: int

class RiskDistribution(BaseModel):
    risk_level: str
    percentage: int
    count: int

class UserRiskScore(BaseModel):
    user_id: str
    username: str
    department: str
    current_risk_score: int
    last_activity: str
    status: str

class AutomatedAction(BaseModel):
    id: str
    timestamp: str
    trigger: str
    action_taken: str
    target: str
    result: str

class PerformanceMetric(BaseModel):
    detection_method: str
    detection_rate: float
    false_positives: int
    response_time: float


# Mock data generation functions
def generate_threat_events(count: int = 50) -> List[Dict[str, Any]]:
    """Generate mock threat events for the timeline"""
    threat_types = ["External", "Insider", "Malware", "Phishing", "DDoS"]
    actions = ["Blocked", "Flagged", "Quarantined", "Monitored"]
    rules = ["Rule Rate Triggered", "Behavioral Analysis", "Signature Match", "Anomaly Detection"]
    
    events = []
    base_time = datetime.now(timezone.utc)
    
    for i in range(count):
        time_offset = timedelta(minutes=random.randint(1, 1440))
        event_time = base_time - time_offset
        
        event = {
            "id": str(uuid.uuid4()),
            "timestamp": event_time.strftime("%Y-%m-%d %H:%M:%S"),
            "threat_type": random.choice(threat_types),
            "source_ip": f"{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}",
            "risk_score": random.randint(20, 99),
            "action_taken": random.choice(actions),
            "rule_triggered": random.choice(rules)
        }
        events.append(event)
    
    return sorted(events, key=lambda x: x['timestamp'], reverse=True)


def generate_trend_data() -> List[Dict[str, Any]]:
    """Generate trend data for the last 12 hours"""
    data = []
    base_time = datetime.now(timezone.utc)
    
    for i in range(12, 0, -1):
        time_point = base_time - timedelta(hours=i)
        data.append({
            "timestamp": time_point.strftime("%I %p"),
            "external_threats": random.randint(40, 100),
            "insider_threats": random.randint(20, 60)
        })
    
    return data


def generate_risk_distribution() -> List[Dict[str, Any]]:
    """Generate risk distribution data"""
    return [
        {"risk_level": "High", "percentage": 25, "count": 262},
        {"risk_level": "Medium", "percentage": 35, "count": 367},
        {"risk_level": "Low", "percentage": 40, "count": 413}
    ]


def generate_user_risk_scores() -> List[Dict[str, Any]]:
    """Generate risk scores per user"""
    departments = ["Engineering", "Finance", "HR", "Sales", "IT", "Operations"]
    statuses = ["Active", "Flagged", "Blocked", "Monitoring"]
    users = []
    
    for i in range(1, 21):
        risk_score = random.randint(0, 100)
        status = "Active" if risk_score < 40 else "Flagged" if risk_score < 70 else "Blocked"
        
        users.append({
            "user_id": f"USR{1000 + i}",
            "username": f"user{i}@company.com",
            "department": random.choice(departments),
            "current_risk_score": risk_score,
            "last_activity": (datetime.now(timezone.utc) - timedelta(minutes=random.randint(1, 120))).strftime("%Y-%m-%d %H:%M:%S"),
            "status": status
        })
    
    return sorted(users, key=lambda x: x['current_risk_score'], reverse=True)


def generate_automated_actions() -> List[Dict[str, Any]]:
    """Generate automated response actions log"""
    triggers = ["High Risk Score Detected", "Brute Force Attempt", "Unusual Access Pattern", "Policy Violation", "Insider Threat Alert"]
    actions = ["Session Terminated", "IP Blocked", "Account Locked", "Alert Sent to Admin", "Access Restricted"]
    targets = ["User Account", "IP Address", "Network Segment", "Application Access", "File System"]
    results = ["Success", "Success", "Success", "Partial", "Failed"]
    
    actions_log = []
    base_time = datetime.now(timezone.utc)
    
    for i in range(15):
        time_offset = timedelta(minutes=random.randint(5, 180))
        action_time = base_time - time_offset
        
        actions_log.append({
            "id": str(uuid.uuid4()),
            "timestamp": action_time.strftime("%Y-%m-%d %H:%M:%S"),
            "trigger": random.choice(triggers),
            "action_taken": random.choice(actions),
            "target": random.choice(targets),
            "result": random.choice(results)
        })
    
    return sorted(actions_log, key=lambda x: x['timestamp'], reverse=True)


def generate_performance_comparison() -> List[Dict[str, Any]]:
    """Generate AI vs Traditional detection comparison"""
    return [
        {
            "detection_method": "AI-Based Detection",
            "detection_rate": 94.2,
            "false_positives": 12,
            "response_time": 0.45
        },
        {
            "detection_method": "Traditional Rule-Based",
            "detection_rate": 76.8,
            "false_positives": 89,
            "response_time": 2.34
        }
    ]


# API Routes
@api_router.get("/")
async def root():
    return {"message": "Enterprise AI Security Dashboard API"}


@api_router.get("/dashboard/metrics", response_model=DashboardMetrics)
async def get_dashboard_metrics():
    """Get main KPI metrics for the dashboard"""
    return DashboardMetrics(
        active_alerts=random.randint(10, 20),
        avg_risk_score=random.randint(58, 68),
        blocked_ips=random.randint(1000, 1100),
        ai_accuracy=round(random.uniform(93.5, 95.5), 1)
    )


@api_router.get("/dashboard/threats", response_model=List[ThreatEvent])
async def get_threat_events():
    """Get recent threat events for the timeline"""
    events = generate_threat_events(50)
    return [ThreatEvent(**event) for event in events]


@api_router.get("/dashboard/trend", response_model=List[TrendDataPoint])
async def get_threat_trend():
    """Get threat trend data over time"""
    trend_data = generate_trend_data()
    return [TrendDataPoint(**point) for point in trend_data]


@api_router.get("/dashboard/risk-distribution", response_model=List[RiskDistribution])
async def get_risk_distribution():
    """Get risk distribution breakdown"""
    distribution = generate_risk_distribution()
    return [RiskDistribution(**item) for item in distribution]


@api_router.get("/dashboard/user-risks", response_model=List[UserRiskScore])
async def get_user_risk_scores():
    """Get risk scores per user"""
    users = generate_user_risk_scores()
    return [UserRiskScore(**user) for user in users]


@api_router.get("/dashboard/automated-actions", response_model=List[AutomatedAction])
async def get_automated_actions():
    """Get automated response actions log"""
    actions = generate_automated_actions()
    return [AutomatedAction(**action) for action in actions]


@api_router.get("/dashboard/performance", response_model=List[PerformanceMetric])
async def get_performance_comparison():
    """Get AI vs Traditional detection performance comparison"""
    metrics = generate_performance_comparison()
    return [PerformanceMetric(**metric) for metric in metrics]


# Original status check routes
@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
