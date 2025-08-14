from pymongo import MongoClient
from pymongo.server_api import ServerApi
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL:str = os.getenv("MONGO_URL") 
DATABASE:str = os.getenv("DATABASE")
if not MONGO_URL or not DATABASE:
    print("Hasnt found env vars")

client = MongoClient(MONGO_URL, server_api=ServerApi('1'))
db = client[DATABASE]  # Replace with actual DB name

# Send a ping to confirm a successful connection
try:
    client.admin.command('ping')
    print("Pinged your deployment. You successfully connected to MongoDB!")
except Exception as e:
    print(e)