FastRetail AI Vision

## 1. Contenidos y Análisis del Problema

### 1.1. Introducción y Análisis
El sector retail se enfrenta a un volumen masivo de nuevos productos diarios. En el caso de **FastRetail**, la catalogación manual de prendas generaba cuellos de botella y errores humanos. Este proyecto implementa una solución de **Visión Artificial** para automatizar la clasificación de productos.

### 1.2. Solución Propuesta
Se ha desarrollado una arquitectura *Full Stack* compuesta por:
* **Backend:** API robusta desarrollada en **Python** con **FastAPI**.
* **Inteligencia Artificial:** Integración con **Amazon Rekognition** para la detección de etiquetas con un umbral de confianza del 80%.
* **Frontend:** Interfaz de usuario moderna en **React** que permite la carga de imágenes y visualización de resultados en tiempo real.
* **Persistencia:** Almacenamiento en base de datos **SQL (SQLite)** para el histórico de productos y **Amazon S3** para los archivos físicos.

### 1.3. Enlace al Repositorio
**GitHub:** `[PEGA AQUÍ TU ENLACE DE GITHUB]`

---

## 2. Implementación Técnica

### 2.1. Backend (Python & AWS)
El servidor gestiona la lógica de negocio, la comunicación con los servicios en la nube de Amazon y la persistencia de datos.

```python
# Fragmento principal del Backend (main.py)
@app.post("/clasificar")
async def clasificar_imagen(file: UploadFile = File(...)):
    image_bytes = await file.read()
    
    # Llamada a Amazon Rekognition
    respuesta = rekognition_client.detect_labels(
        Image={'Bytes': image_bytes},
        MaxLabels=10,
        MinConfidence=80
    )
    
    etiquetas = [label['Name'] for label in respuesta['Labels']]
    
    # Persistencia en SQL
    guardar_en_bd(file.filename, etiquetas)
    
    return {"archivo": file.filename, "categorias": etiquetas}
```

### 2.2. Frontend (React)
La interfaz se ha diseñado enfocándose en la experiencia de usuario (UX), incluyendo previsualización de imagen y estados de carga.

```javascript
// Lógica de conexión en React (App.js)
const enviarAFastRetail = async () => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post('http://127.0.0.1:8000/clasificar', formData);
    setResultado(res.data);
};
```

---

## 3. Problemas Encontrados y Soluciones

Durante el desarrollo del proyecto se presentaron los siguientes desafíos técnicos:

1.  **Gestión de Entornos Virtuales:** Se detectaron errores de comandos no encontrados (`uvicorn`) al intentar ejecutar el servidor. **Solución:** Se configuró y activó correctamente un entorno virtual (`venv`) para aislar las dependencias de Python.
2.  **Seguridad de Credenciales:** La exposición de llaves de AWS es un riesgo crítico. **Solución:** Se implementó el uso de variables de entorno mediante un archivo `.env`, asegurando que las credenciales no se suban al repositorio público.
3.  **Política de CORS:** El navegador bloqueaba las peticiones del Frontend al Backend por seguridad. **Solución:** Se configuró el middleware `CORSMiddleware` en FastAPI para permitir el intercambio de recursos entre orígenes.
4.  **Renderizado de Interfaz:** Se experimentaron errores de pantalla en blanco durante la integración de librerías de iconos. **Solución:** Se realizó una limpieza del `package.json` y una reinstalación limpia de dependencias mediante `npm install`.

---

## 4. Bibliografía

* **Amazon Web Services (2026).** *Amazon Rekognition Developer Guide.* Recuperado de [https://docs.aws.amazon.com/rekognition/](https://docs.aws.amazon.com/rekognition/)
* **FastAPI Framework (2026).** *FastAPI Documentation.* Recuperado de [https://fastapi.tiangolo.com/](https://fastapi.tiangolo.com/)
* **React (2026).** *React Documentation and Tutorial.* Recuperado de [https://react.dev/](https://react.dev/)
* **SQLite (2026).** *SQL Database Engine Documentation.* Recuperado de [https://www.sqlite.org/docs.html](https://www.sqlite.org/docs.html)

***