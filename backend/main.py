import os
import sqlite3 # <--- Esto es para el SQL
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import boto3

load_dotenv()

app = FastAPI(title="FastRetail AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuración de AWS
rekognition_client = boto3.client(
    'rekognition',
    aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'),
    aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'),
    region_name=os.getenv('AWS_REGION')
)

# --- FUNCIÓN PARA GUARDAR EN SQL ---
def guardar_en_bd(nombre_archivo, etiquetas):
    # Se conecta (o crea) el archivo fastretail.db
    conexion = sqlite3.connect('fastretail.db')
    cursor = conexion.cursor()
    
    # Creamos la tabla si es la primera vez
    cursor.execute('''CREATE TABLE IF NOT EXISTS productos 
                     (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                      nombre_imagen TEXT, 
                      categorias TEXT)''')
    
    # Guardamos los datos (las etiquetas las guardamos como un texto separado por comas)
    etiquetas_str = ", ".join(etiquetas)
    cursor.execute("INSERT INTO productos (nombre_imagen, categorias) VALUES (?, ?)", 
                   (nombre_archivo, etiquetas_str))
    
    conexion.commit()
    conexion.close()
    print(f"✅ Guardado en BD: {nombre_archivo}")

@app.get("/")
def inicio():
    return {"mensaje": "Servidor FastRetail con SQL listo"}

@app.post("/clasificar")
async def clasificar_imagen(file: UploadFile = File(...)):
    image_bytes = await file.read()
    
    respuesta = rekognition_client.detect_labels(
        Image={'Bytes': image_bytes},
        MaxLabels=10,
        MinConfidence=80
    )
    
    etiquetas = [label['Name'] for label in respuesta['Labels']]
    
    # --- LLAMAMOS A LA BASE DE DATOS ---
    guardar_en_bd(file.filename, etiquetas)
    
    return {
        "archivo": file.filename,
        "categorias_detectadas": etiquetas
    }